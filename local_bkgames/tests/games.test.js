/*
 * Automated tests for the Bookkeeping Practice Games.
 *
 * These load the REAL game code (the same files that run inside Moodle) in a
 * fake browser (jsdom) and check the logic, so they test what actually ships,
 * not a copy.
 *
 * Run:  cd local_bkgames/tests
 *       npm install
 *       node games.test.js
 *
 * It exits with code 0 if everything passes, 1 if anything fails.
 */
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");

const JS_DIR = path.join(__dirname, "..", "js");
let failures = 0;

function assert(condition, message) {
  if (condition) {
    console.log("  PASS: " + message);
  } else {
    console.log("  FAIL: " + message);
    failures++;
  }
}

// Load one or more game scripts into a fresh fake browser and fire page-ready.
function loadGame(files, game) {
  const dom = new JSDOM(
    `<!DOCTYPE html><body><div id="bkgames-root" data-game="${game}"></div></body>`,
    { runScripts: "outside-only", pretendToBeVisual: true, url: "http://localhost/" }
  );
  files.forEach((f) => dom.window.eval(fs.readFileSync(path.join(JS_DIR, f), "utf8")));
  dom.window.document.dispatchEvent(new dom.window.Event("DOMContentLoaded"));
  return dom.window;
}

function button(root, text) {
  return [...root.querySelectorAll("button")].find((b) => b.textContent === text);
}
function toInt(str) {
  const n = parseInt(String(str).replace(/[^0-9]/g, ""), 10);
  return isNaN(n) ? null : n;
}

// ---------------------------------------------------------------------------
console.log("\nDouble Entry: a full correct round scores points and finishes");
(function () {
  const w = loadGame(["questions_doubleentry.js", "doubleentry.js"], "doubleentry");
  const root = w.document.getElementById("bkgames-root");
  button(root, "Start").click();

  const bank = w.BKGAMES_DE_QUESTIONS;
  let rounds = 0;
  for (let i = 0; i < 10; i++) {
    const shown = root.querySelector(".bk-transaction").textContent;
    const q = bank.find((x) => x.text === shown);
    assert(!!q, "transaction matches a known question");
    w.document.getElementById("bk-debit").value = q.debit;
    w.document.getElementById("bk-credit").value = q.credit;
    button(root, "Check").click();
    assert(!!root.querySelector(".bk-right"), "correct answer is accepted (q" + (i + 1) + ")");
    const next = [...root.querySelectorAll("button")].find((b) => /Next question|See results/.test(b.textContent));
    next.click();
    rounds++;
    if (root.querySelector(".bk-bigscore")) break;
  }
  const scoreEl = root.querySelector(".bk-bigscore");
  assert(!!scoreEl, "results screen appears at the end of the round");
  assert(toInt(scoreEl.textContent) > 0, "final score is greater than zero");
})();

// ---------------------------------------------------------------------------
console.log("\nDouble Entry: a wrong answer is rejected and the streak resets");
(function () {
  const w = loadGame(["questions_doubleentry.js", "doubleentry.js"], "doubleentry");
  const root = w.document.getElementById("bkgames-root");
  button(root, "Start").click();

  const shown = root.querySelector(".bk-transaction").textContent;
  const q = w.BKGAMES_DE_QUESTIONS.find((x) => x.text === shown);
  const wrongCredit = w.BKGAMES_ACCOUNTS.find((a) => a !== q.credit);
  w.document.getElementById("bk-debit").value = q.debit;
  w.document.getElementById("bk-credit").value = wrongCredit;
  button(root, "Check").click();
  assert(!!root.querySelector(".bk-wrong"), "wrong answer shows the 'not quite' feedback");
  const streakPill = [...root.querySelectorAll(".bk-pill")].find((p) => /Streak/.test(p.textContent));
  assert(/Streak 0/.test(streakPill.textContent), "streak is reset to 0 after a wrong answer");
})();

// ---------------------------------------------------------------------------
console.log("\nT-Account: generated questions always balance and the checker accepts the right answer");
(function () {
  const CASES = 30;
  let allBalanced = true;
  for (let c = 0; c < CASES; c++) {
    const w = loadGame(["taccount.js"], "taccount");
    const root = w.document.getElementById("bkgames-root");

    // Work out the two sides from the entry rows (cells that hold a number, not an input).
    const sides = root.querySelectorAll(".bk-t-side");
    function sumSide(table) {
      let total = 0;
      table.querySelectorAll("td.bk-num").forEach((td) => {
        if (td.querySelector("input")) return; // skip the c/d, total and b/d input cells
        const n = toInt(td.textContent);
        if (n !== null) total += n;
      });
      return total;
    }
    const debitSum = sumSide(sides[0]);
    const creditSum = sumSide(sides[1]);
    const expectedTotal = Math.max(debitSum, creditSum);
    const expectedBalance = Math.abs(debitSum - creditSum);

    // Fill in the correct answer and check it.
    w.document.getElementById("bk-cd").value = expectedBalance;
    w.document.getElementById("bk-bd").value = expectedBalance;
    w.document.getElementById("bk-dtotal").value = expectedTotal;
    w.document.getElementById("bk-ctotal").value = expectedTotal;
    button(root, "Check").click();
    if (!root.querySelector(".bk-right")) { allBalanced = false; break; }
    if (expectedBalance <= 0) { allBalanced = false; break; } // there must be a balance to find
  }
  assert(allBalanced, "all " + CASES + " random T-accounts balance and the correct answer is accepted");
})();

// ---------------------------------------------------------------------------
console.log("");
if (failures === 0) {
  console.log("All tests passed.");
  process.exit(0);
} else {
  console.log(failures + " test(s) failed.");
  process.exit(1);
}
