# CS Assessment Portal

Internal recruitment assessment portal for Cloudsheer Consulting. **Confidential — do not share this repository.**

Multi-test portal with per-candidate invitation links, 60-minute auto-locking papers, signed result codes, and recruiter tools.

## Structure

```
index.html            Landing page — "access by invitation only"
invite.html           RECRUITER: generate personal candidate links (single or bulk), email/WhatsApp buttons
verify.html           RECRUITER: paste a Result Code to see the verified score
assets/app.css        Shared design (Inter font, exam layout)
assets/app.js         Shared exam engine (invite gate, timer, lock, scoring, result codes)
assets/tests.js       Registry of assessments (id, title, minutes, questions)
t/<test-id>/          One folder per assessment: index.html (config + markup) + questions.js
```

## How it works

- The recruiter opens `invite.html`, selects the assessment, and enters candidates (one or many, `Name, email` per line). Each candidate gets a **unique signed link**; their name/email/invite-ID are locked inside it.
- A test page opened **without a valid invitation link** shows "Personal invitation required" — the plain URL cannot start a test.
- The 60-minute timer starts at Start, survives refreshes, **auto-submits and locks** at zero. One attempt per invite per device.
- Pass mark: 65%. No negative marking. Tab switches are counted and reported.
- Correct answers exist only as SHA-256 hashes in `questions.js` — not readable from source.
- On completion the candidate gets a signed **Result Code**; the recruiter verifies it on `verify.html` (shows GENUINE/modified, score, time, tab switches, assessment name, invite ID).

## Adding a new test series

1. Copy `t/sf-admin-1/` to `t/<new-id>/`, edit `TEST_CONFIG` in its `index.html` (id, title, minutes, passPercent).
2. Generate its `questions.js` with the generator script (question data + hashed answers, option order shuffled).
3. Add the paper to `assets/tests.js` so it appears in the invite generator dropdown.

## Known limitations (static hosting, no server)

- Results are not stored centrally; candidates must send their Result Code/screenshot.
- A candidate could forward their personal link to someone on another device — but the result would carry the invited candidate's name, making that pointless.
- A technically skilled person could bypass client-side protections; acceptable for recruitment screening.

## Resetting a candidate's attempt (same device)

Browser DevTools console on the test page:

```js
Object.keys(localStorage).filter(k => k.startsWith('cs_assess_')).forEach(k => localStorage.removeItem(k)); location.reload();
```

© Cloudsheer Consulting
