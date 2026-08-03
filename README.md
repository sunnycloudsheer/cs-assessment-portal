# CS Assessment Portal

Internal recruitment assessment portal for Cloudsheer Consulting. **Confidential — do not share this repository.**

Current paper: 60 scenario-based questions, 60 minutes, auto-lock on timeout.

## How it works

- Candidate opens the test link, enters name + email, and clicks **Start Test** — the 60-minute timer starts.
- The timer survives page refreshes — it cannot be paused or reset.
- When time runs out, the test **auto-submits and locks**. One attempt per device (browser).
- Pass mark: 65% (39/60). No negative marking.
- Correct answers are stored as SHA-256 hashes in `questions.js`, so they cannot be read from the page source.
- On completion the candidate gets a signed **Result Code** plus an on-screen result (score, time used, tab-switch count) to screenshot.

## Checking a candidate's score (recruiter)

1. Ask the candidate to send you their **Result Code** and screenshot.
2. Open `verify.html` on the live site.
3. Paste the code — you'll see the verified score, time used, and tab switches, plus a **GENUINE / modified** signature check so fake screenshots can't fool you.

## Files

- `index.html` — the test app (timer, navigation, scoring, lock)
- `questions.js` — auto-generated question bank with hashed answer key
- `verify.html` — recruiter-only result verification page

## Resetting a device for a re-attempt

Open the browser DevTools console on the test page and run:

```js
localStorage.removeItem('cloudsheer_sfadmin_test_v1'); location.reload();
```

© Cloudsheer Consulting
