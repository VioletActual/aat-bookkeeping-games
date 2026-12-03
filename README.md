# Bookkeeping Practice Games

A lightweight **Moodle** plugin with two browser-based practice activities for **AAT Level 2 bookkeeping**: **Debit or Credit** and **Balance It**. Built for a second-round technical task.

## The two activities

- **Debit or Credit** — a transaction appears, the learner chooses which account to debit and which to credit. Instant plain-English feedback, points, streaks and a personal best. Fast, active recall for the single most-examined Level 2 skill.
- **Balance It** — unlimited T-account balancing practice, generated in the browser. No download, no Excel, no macros, works on a phone.

## Why I built these

While exploring the three bookkeeping courses I found two things:

1. The "Unlimited Practice" activities are **macro Excel files**. They need a download, Excel, and a hidden manual-calculation step, so a learner on a Mac, a Chromebook or a phone effectively cannot use them. **Balance It** fixes that with a browser version.
2. Double entry is taught well but mostly **passively** (videos, notes, quizzes). **Debit or Credit** adds the active, gamified recall that actually makes it stick.

## Deliberately simple

- No server code, no database, no API keys. Everything runs in the learner's browser.
- No learner data leaves the page. Only a best score / solved count, kept in that one browser.
- Double entry questions live in one plain file a non-technical tutor can edit (see `local_bkgames/TUTOR_GUIDE.md`).
- Accessible: keyboard operable, screen-reader labels, AA contrast, feedback never relies on colour alone, respects reduced-motion.

## Install (local test site)

The plugin is in the `local_bkgames/` folder.

1. Copy `local_bkgames` into your Moodle at `moodle/local/bkgames`.
2. Log in as admin and visit Site administration. Moodle detects the plugin and installs it.
3. Open `/local/bkgames/index.php`, or link to each game from a course with a URL resource.

Tested on a local Docker Moodle 4.5 before anything would go near a live site.

## With more time

- Convert the JavaScript to Moodle AMD modules and add server-side unit tests.
- Make Debit or Credit a proper `qtype_` so scores feed the gradebook.
- A cohort leaderboard. Left out on purpose: storing learner names and scores centrally creates personal data and a GDPR duty, so it would need consent and anonymisation first.
