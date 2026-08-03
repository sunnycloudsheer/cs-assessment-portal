# Salesforce Admin Test — Cloudsheer Consulting

An online Salesforce Administrator assessment: **60 questions, 60 minutes**.

## How it works

- Candidate enters name + email and clicks **Start Test** — the 60-minute timer starts.
- Scenario-based, admin-only questions in simple language (no AI topics).
- The timer survives page refreshes — it cannot be paused or reset.
- When time runs out, the test **auto-submits and locks**.
- One attempt per device (browser). Result shows on screen; the candidate screenshots it and sends it to the recruiter.
- Pass mark: 65% (39/60). No negative marking.
- Correct answers are stored as SHA-256 hashes in `questions.js`, so they cannot be read from the page source.
- The result page also shows how many times the candidate switched tabs during the test.

## Files

- `index.html` — the test app (timer, navigation, scoring, lock)
- `questions.js` — auto-generated question bank with hashed answer key

## Resetting a device for a re-attempt

Open the browser DevTools console on the test page and run:

```js
localStorage.removeItem('cloudsheer_sfadmin_test_v1'); location.reload();
```

© Cloudsheer Consulting
