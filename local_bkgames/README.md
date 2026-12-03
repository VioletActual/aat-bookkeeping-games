# Bookkeeping Games (local_bkgames)

A lightweight Moodle plugin with two browser-based practice activities for AAT Level 2 bookkeeping.

- **Double Entry Blitz** — a transaction appears, the learner chooses which account to debit and which to credit, with instant plain-English feedback, points, streaks and a personal best. Fast, recall-based practice for the single most-examined Level 2 skill.
- **Balance the T-Account** — unlimited balancing practice generated in the browser. It replaces the existing macro Excel file, which needs a download, Excel, and manual calculation. This runs anywhere, including on a phone, with no download and no macros.

## Why this was built

While exploring the three bookkeeping courses, two things stood out:

1. The "Unlimited Practice" activities are macro spreadsheets. They require downloading Excel and a hidden refresh step, so a learner on a Mac, a Chromebook or a phone effectively cannot use them. **Balance the T-Account** fixes that with a browser version.
2. The courses teach double entry well but mostly passively (videos, notes, quizzes). **Double Entry Blitz** adds active, gamified recall practice, which is how the skill actually sticks.

## What is deliberately simple

- No server code, no database, no API keys. Everything runs in the learner's browser.
- No learner data leaves the page. The only thing stored is a best score / solved count, kept in that one browser (localStorage).
- Questions for the double entry game live in one plain file (`js/questions_doubleentry.js`) that a non-technical tutor can edit. See `TUTOR_GUIDE.md`.
- Accessible: keyboard operable, screen-reader labels, AA colour contrast, feedback never relies on colour alone, respects reduced-motion.

## Install (local test site)

1. Copy the `local_bkgames` folder into your Moodle at `moodle/local/bkgames`.
2. Log in as an admin and visit **Site administration**. Moodle detects the new plugin and runs the install.
3. Open `/local/bkgames/index.php` to see both games. Link to them from any course with a URL resource.

Always install on a test site first. This one was built and tested on a local Docker Moodle before anything would go near a live site.

## Repository layout

```
local_bkgames/
  version.php                  plugin metadata
  index.php                    landing page linking to both games
  play.php                     renders one game full-screen
  lang/en/local_bkgames.php    all on-screen text (easy to reword)
  js/questions_doubleentry.js  the editable question bank (tutor edits this)
  js/doubleentry.js            double entry game logic
  js/taccount.js               T-account generator and checker
  styles/game.css              styling, scoped so it cannot affect the rest of Moodle
  standalone/                  open these HTML files to play without Moodle
  README.md, TUTOR_GUIDE.md
```

## With more time

- Convert the JavaScript to Moodle AMD modules and add server-side unit tests.
- A cohort leaderboard. Not in v1 on purpose: storing learner names and scores centrally creates personal data and a GDPR duty, so it would need consent and anonymisation first.
- Make the double entry game a proper `qtype_` so scores feed the Moodle gradebook.
