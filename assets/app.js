// Cloudsheer Assessment Portal — shared exam engine.
// Each test page defines window.TEST_CONFIG = { id, title, minutes, passPercent }
// and provides QUESTIONS / ANSWER_HASHES / HASH_SALT via its questions.js.
// Access requires a signed personal invitation token in the ?inv= URL parameter.
(function () {
  const CFG = window.TEST_CONFIG;
  const DURATION_MS = CFG.minutes * 60 * 1000;
  const PASS_PERCENT = CFG.passPercent;
  const SIGN_SALT = 'cloudsheer-verify-2026';
  const INVITE_SALT = 'cloudsheer-invite-2026';

  const $ = (id) => document.getElementById(id);
  let invite = null; // { n: name, e: email, i: inviteId }
  let KEY = null;
  let state = null;
  let current = 0;
  let timerInterval = null;
  let finishing = false;

  // ---------- helpers ----------
  async function sha256(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  function b64decode(s) { return decodeURIComponent(escape(atob(s))); }
  function b64encode(s) { return btoa(unescape(encodeURIComponent(s))); }

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }
  function marked() { if (!state.marked) state.marked = []; return state.marked; }

  // Monotonic clock guard: candidates cannot gain time by setting the system
  // clock backwards — time never moves back below the highest timestamp seen.
  function now() {
    const t = Date.now();
    if (state) {
      if (!state.maxNow || t > state.maxNow) { state.maxNow = t; }
      return Math.max(t, state.maxNow);
    }
    return t;
  }

  function show(screen) {
    ['screen-noinvite', 'screen-start', 'screen-test', 'screen-result'].forEach(function (s) {
      const el = $(s); if (el) el.classList.add('hidden');
    });
    $(screen).classList.remove('hidden');
  }

  // ---------- invitation gate ----------
  async function parseInvite() {
    let raw = null;
    try { raw = new URLSearchParams(location.search).get('inv'); } catch {}
    if (!raw) return null;
    try {
      const dot = raw.lastIndexOf('.');
      if (dot < 0) return null;
      const payload = b64decode(raw.slice(0, dot));
      const sig = raw.slice(dot + 1);
      const expected = (await sha256(INVITE_SALT + '|' + payload)).slice(0, 16);
      if (expected !== sig) return null;
      const p = JSON.parse(payload);
      if (!p.n || !p.e || !p.i || p.t !== CFG.id) return null;
      return p;
    } catch { return null; }
  }

  // ---------- start ----------
  $('btn-start').addEventListener('click', function () {
    $('btn-start').disabled = true; // guard against double-click falling through
    try { localStorage.setItem('__cs_probe', '1'); localStorage.removeItem('__cs_probe'); }
    catch {
      $('start-error').textContent = 'Your browser is blocking storage (private/incognito mode?). Please open your invitation link in a normal browser window.';
      $('start-error').classList.remove('hidden');
      $('btn-start').disabled = false;
      return;
    }
    if (load()) { goFullscreen(); boot(); return; } // already started with this invitation — resume, don't restart
    const t0 = Date.now();
    state = {
      name: invite.n, email: invite.e, inviteId: invite.i,
      startedAt: t0, endAt: t0 + DURATION_MS, maxNow: t0, current: 0,
      answers: Array(QUESTIONS.length).fill(null),
      marked: [], tabSwitches: 0, strikes: 0, cheatSubmit: false,
      completed: false, result: null, code: null
    };
    save();
    goFullscreen();
    beginTest();
  });

  // ---------- exam ----------
  function beginTest() {
    show('screen-test');
    $('test-cand').textContent = state.name;
    buildPalette();
    if (typeof state.current === 'number' && state.current >= 0 && state.current < QUESTIONS.length) current = state.current;
    render();
    tick();
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(tick, 1000);
  }

  function tick() {
    const left = state.endAt - now();
    save(); // persist maxNow so the clock guard survives refreshes
    if (left <= 0) { finish(true); return; }
    const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
    $('timer-text').textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    if (left < 5 * 60000) $('timer').classList.add('warning');
  }

  function render() {
    if (state.current !== current) { state.current = current; save(); } // resume on same question after refresh
    const q = QUESTIONS[current];
    $('q-num').textContent = 'Question ' + (current + 1) + ' of ' + QUESTIONS.length;
    $('q-text').textContent = q.q;
    const isMarked = marked().indexOf(current) !== -1;
    $('btn-mark').className = 'mark-btn' + (isMarked ? ' on' : '');
    $('mark-label').textContent = isMarked ? 'Marked for review' : 'Mark for review';
    const box = $('q-options');
    box.innerHTML = '';
    q.options.forEach(function (opt, i) {
      const div = document.createElement('div');
      div.className = 'option' + (state.answers[current] === i ? ' selected' : '');
      div.setAttribute('role', 'radio');
      div.setAttribute('aria-checked', state.answers[current] === i ? 'true' : 'false');
      const radio = document.createElement('span');
      radio.className = 'radio';
      const letter = document.createElement('span');
      letter.className = 'opt-letter';
      letter.textContent = String.fromCharCode(65 + i) + '.';
      div.appendChild(radio);
      div.appendChild(letter);
      div.appendChild(document.createTextNode(' ' + opt));
      div.addEventListener('click', function () {
        state.answers[current] = i; save(); render();
      });
      box.appendChild(div);
    });
    $('btn-prev').disabled = current === 0;
    $('btn-next').disabled = current === QUESTIONS.length - 1;
    const answered = state.answers.filter(a => a !== null).length;
    $('progress-text').innerHTML = '<strong>' + answered + '</strong> of ' + QUESTIONS.length + ' answered';
    $('progress-bar').style.width = Math.round((answered / QUESTIONS.length) * 100) + '%';
    updatePalette();
  }

  function buildPalette() {
    const p = $('palette');
    p.innerHTML = '';
    QUESTIONS.forEach(function (_, i) {
      const b = document.createElement('button');
      b.textContent = i + 1;
      b.addEventListener('click', function () { current = i; render(); });
      p.appendChild(b);
    });
  }
  function updatePalette() {
    Array.from($('palette').children).forEach(function (b, i) {
      let cls = '';
      if (state.answers[i] !== null) cls = 'answered';
      if (marked().indexOf(i) !== -1) cls = 'marked';
      if (i === current) cls += ' current';
      b.className = cls;
    });
  }

  $('btn-mark').addEventListener('click', function () {
    const m = marked();
    const idx = m.indexOf(current);
    if (idx === -1) m.push(current); else m.splice(idx, 1);
    save(); render();
  });
  $('btn-prev').addEventListener('click', function () { if (current > 0) { current--; render(); } });
  $('btn-next').addEventListener('click', function () { if (current < QUESTIONS.length - 1) { current++; render(); } });

  // keyboard shortcuts: A–D select, arrow keys navigate
  document.addEventListener('keydown', function (e) {
    if (!state || state.completed) return;
    if ($('screen-test').classList.contains('hidden')) return;
    if (!$('submit-modal').classList.contains('hidden')) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    const k = e.key.toLowerCase();
    if (['a', 'b', 'c', 'd'].indexOf(k) !== -1) { state.answers[current] = k.charCodeAt(0) - 97; save(); render(); }
    else if (e.key === 'ArrowRight' && current < QUESTIONS.length - 1) { current++; render(); }
    else if (e.key === 'ArrowLeft' && current > 0) { current--; render(); }
  });

  // ---------- submit modal ----------
  $('btn-submit').addEventListener('click', function () {
    const answered = state.answers.filter(a => a !== null).length;
    const un = QUESTIONS.length - answered;
    $('m-answered').textContent = answered + ' of ' + QUESTIONS.length;
    $('m-unanswered').textContent = String(un);
    $('m-unanswered-row').style.display = un > 0 ? '' : 'none';
    $('m-marked').textContent = String(marked().length);
    $('m-marked-row').style.display = marked().length > 0 ? '' : 'none';
    $('submit-modal').classList.remove('hidden');
  });
  $('m-cancel').addEventListener('click', function () { $('submit-modal').classList.add('hidden'); });
  $('m-confirm').addEventListener('click', function () {
    $('submit-modal').classList.add('hidden');
    finish(false);
  });

  // ---------- anti-cheating: fullscreen + 3-strike violation system ----------
  const MAX_STRIKES = 3;
  let lastViolationAt = 0;
  let unloading = false;
  window.addEventListener('pagehide', function () { unloading = true; });
  window.addEventListener('beforeunload', function () { unloading = true; });

  function examInProgress() {
    return state && !state.completed && state.endAt && !$('screen-test').classList.contains('hidden');
  }

  function goFullscreen() {
    const el = document.documentElement;
    const fn = el.requestFullscreen || el.webkitRequestFullscreen;
    if (fn) { try { const p = fn.call(el); if (p && p.catch) p.catch(function () {}); } catch {} }
  }

  function violation() {
    if (!examInProgress() || finishing || unloading) return;
    const t = Date.now();
    if (t - lastViolationAt < 2000) return; // one strike per incident, not per event
    lastViolationAt = t;
    state.strikes = (state.strikes || 0) + 1;
    state.tabSwitches = state.strikes;
    save();
    if (state.strikes >= MAX_STRIKES) {
      $('warn-overlay').classList.add('hidden');
      state.cheatSubmit = true;
      save();
      finish(false);
      return;
    }
    $('warn-count').textContent = state.strikes + ' of ' + MAX_STRIKES;
    $('warn-overlay').classList.remove('hidden');
  }

  window.addEventListener('blur', violation);
  document.addEventListener('visibilitychange', function () { if (document.hidden) violation(); });
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement) violation(); });
  $('warn-return').addEventListener('click', function () {
    $('warn-overlay').classList.add('hidden');
    goFullscreen();
  });

  // block copy / right-click / selection / drag of question content during the exam
  ['contextmenu', 'copy', 'cut', 'selectstart', 'dragstart'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (examInProgress()) e.preventDefault(); });
  });
  document.addEventListener('keydown', function (e) {
    if (!examInProgress()) return;
    const k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'p', 's', 'u'].indexOf(k) !== -1) e.preventDefault();
    if (k === 'f12') e.preventDefault();
  });

  // cross-tab lock: the moment this invitation is submitted in any tab,
  // every other open tab locks too — a second tab cannot be used to re-grade.
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY) return;
    const fresh = load();
    if (!fresh || !fresh.completed || (state && state.completed)) return;
    state = fresh;
    if (timerInterval) clearInterval(timerInterval);
    showResult();
  });

  // ---------- scoring (answers are hashed; compare hash of chosen option) ----------
  async function computeScore() {
    let correct = 0;
    for (let i = 0; i < QUESTIONS.length; i++) {
      const a = state.answers[i];
      if (a === null) continue;
      const h = await sha256(HASH_SALT + '|' + i + '|' + a);
      if (h === ANSWER_HASHES[i]) correct++;
    }
    return correct;
  }

  // XOR-scramble the payload so candidates cannot read their score by
  // base64-decoding the Result Code. The verify page reverses this.
  function scramble(str) {
    let out = '';
    for (let i = 0; i < str.length; i++) {
      out += String.fromCharCode(str.charCodeAt(i) ^ SIGN_SALT.charCodeAt(i % SIGN_SALT.length));
    }
    return out;
  }

  async function makeResultCode(r) {
    const payload = JSON.stringify({
      n: state.name, e: state.email, c: r.correct, t: r.total, p: r.percent,
      a: r.answered, m: r.usedMinutes, s: r.usedSeconds, x: r.tabSwitches,
      d: r.finishedAt, o: r.timedOut ? 1 : 0, cs: state.cheatSubmit ? 1 : 0,
      w: CFG.id, ti: CFG.title, i: state.inviteId
    });
    const sig = (await sha256(SIGN_SALT + '|' + payload)).slice(0, 16);
    return 'v2.' + b64encode(scramble(payload)) + '.' + sig;
  }

  async function finish(timedOut) {
    if (finishing) return;
    finishing = true;
    if (timerInterval) clearInterval(timerInterval);
    if (state.completed) { showResult(); finishing = false; return; }
    try {
      const correct = await computeScore();
      const answered = state.answers.filter(a => a !== null).length;
      const usedMs = Math.min(now() - state.startedAt, DURATION_MS);
      const r = {
        correct: correct, total: QUESTIONS.length, answered: answered,
        percent: Math.round((correct / QUESTIONS.length) * 100),
        timedOut: !!timedOut,
        usedMinutes: Math.floor(usedMs / 60000), usedSeconds: Math.floor((usedMs % 60000) / 1000),
        finishedAt: new Date().toLocaleString(), tabSwitches: state.tabSwitches
      };
      state.completed = true;
      state.result = r;
      state.code = await makeResultCode(r);
      save();
      showResult();
    } catch (err) {
      // never fail open: lock the attempt and tell the candidate to contact the recruiter
      state.completed = true;
      state.result = state.result || {
        correct: 0, total: QUESTIONS.length,
        answered: state.answers.filter(a => a !== null).length,
        percent: 0, timedOut: !!timedOut, usedMinutes: 0, usedSeconds: 0,
        finishedAt: new Date().toLocaleString(), tabSwitches: state.tabSwitches, error: true
      };
      save();
      showResult();
      alert('Something went wrong while submitting. Please take a screenshot of this screen and contact the recruiter.');
    }
    finishing = false;
  }

  // ---------- copy with fallback ----------
  function copyFallback(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyCode() {
    const code = state.code || '';
    const done = function (ok) {
      $('btn-copy').textContent = ok ? '✓ Copied!' : 'Copy Result Code';
      $('copy-hint').textContent = ok ? '' : 'Copy did not work — press and hold the code above to select and copy it manually.';
      if (ok) setTimeout(function () { $('btn-copy').textContent = 'Copy Result Code'; }, 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(function () { done(true); }, function () { done(copyFallback(code)); });
    } else {
      done(copyFallback(code));
    }
  }
  $('btn-copy').addEventListener('click', copyCode);

  // The candidate never sees the score — only a submission confirmation.
  // The score travels sealed inside the Result Code; the recruiter decodes
  // it on the verify page.
  function showResult() {
    const r = state.result;
    if (document.fullscreenElement && document.exitFullscreen) { try { document.exitFullscreen().catch(function () {}); } catch {} }
    show('screen-result');
    $('result-table').innerHTML =
      row('Candidate', esc(state.name)) +
      row('Email', esc(state.email)) +
      row('Assessment', esc(CFG.title)) +
      row('Questions answered', r.answered + ' of ' + r.total) +
      row('Completed at', r.finishedAt);
    $('result-code').textContent = state.code || '(code unavailable)';
  }
  function row(k, v) { return '<tr><td>' + k + '</td><td>' + v + '</td></tr>'; }
  function esc(s) { const d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }

  // ---------- boot: invitation gate → resume / lock / start ----------
  function boot() {
    state = load();
    if (state && state.completed) {
      showResult();
    } else if (state && state.endAt) {
      if (Date.now() >= state.endAt) { finish(true); }
      else { beginTest(); }
    } else {
      $('id-name').textContent = invite.n;
      $('id-email').textContent = invite.e;
      show('screen-start');
    }
  }

  (async function init() {
    if (!window.crypto || !window.crypto.subtle || !window.TextEncoder) {
      show('screen-noinvite');
      const h = document.querySelector('#screen-noinvite h1');
      const p = document.querySelector('#screen-noinvite .subtitle');
      if (h) h.textContent = 'Browser not supported';
      if (p) p.innerHTML = 'Please open your invitation link in an up-to-date browser (Chrome, Edge, Firefox or Safari).';
      return;
    }
    invite = await parseInvite();
    if (!invite) { show('screen-noinvite'); return; }
    KEY = 'cs_assess_' + CFG.id + '_' + invite.i;
    boot();
  })();
})();
