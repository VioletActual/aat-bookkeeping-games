/*
 * BALANCE THE T-ACCOUNT - unlimited practice, generated in the browser.
 * This is the replacement for the macro Excel file: no download, no macros,
 * works on a phone, and a brand new question every time you click "New question".
 *
 * Draws inside the element with id "bkgames-root". All in the browser, nothing stored
 * about the learner apart from a "solved" count kept in this browser (localStorage).
 */
(function () {
  "use strict";

  var SOLVED_KEY = "bkgames_ta_solved";

  // Each account type has a "natural" side where its closing balance sits.
  var ACCOUNTS = [
    { name: "Bank", side: "debit" },
    { name: "Cash", side: "debit" },
    { name: "Motor vehicles", side: "debit" },
    { name: "Machinery", side: "debit" },
    { name: "Receivables (debtors)", side: "debit" },
    { name: "Purchases", side: "debit" },
    { name: "Rent", side: "debit" },
    { name: "Payables (creditors)", side: "credit" },
    { name: "Sales", side: "credit" },
    { name: "Capital", side: "credit" }
  ];
  var DETAILS = ["Bank", "Cash", "Sales", "Purchases", "Balance b/d", "Receivables", "Payables"];

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.getElementById("bkgames-root");
    if (!root) { return; }
    if (root.dataset.game && root.dataset.game !== "taccount") { return; }
    newQuestion(root);
  });

  function rnd(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function money(n) { return "£" + n.toLocaleString("en-GB"); }
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) { for (var k in attrs) { e.setAttribute(k, attrs[k]); } }
    if (text !== undefined) { e.textContent = text; }
    return e;
  }
  function getSolved() { return parseInt(localStorage.getItem(SOLVED_KEY) || "0", 10); }
  function addSolved() {
    var v = getSolved() + 1;
    try { localStorage.setItem(SOLVED_KEY, String(v)); } catch (e) {}
    return v;
  }

  // Build one valid balancing question.
  function generate() {
    var acc = pick(ACCOUNTS);
    var bigOnDebit = (acc.side === "debit");

    // Entries on each side. The natural side is made larger so the balance sits correctly.
    var bigEntries = [], smallEntries = [];
    var bigCount = rnd(2, 3), smallCount = rnd(1, 2);
    var i;
    for (i = 0; i < bigCount; i++) { bigEntries.push({ detail: pick(DETAILS), amount: rnd(3, 18) * 100 }); }
    for (i = 0; i < smallCount; i++) { smallEntries.push({ detail: pick(DETAILS), amount: rnd(1, 6) * 100 }); }

    var bigSum = bigEntries.reduce(function (s, e) { return s + e.amount; }, 0);
    var smallSum = smallEntries.reduce(function (s, e) { return s + e.amount; }, 0);

    // Guarantee the natural side is strictly larger so there is a balance to find.
    if (bigSum <= smallSum) { bigEntries.push({ detail: pick(DETAILS), amount: (smallSum - bigSum) + rnd(1, 5) * 100 }); }
    bigSum = bigEntries.reduce(function (s, e) { return s + e.amount; }, 0);

    var total = bigSum;                 // both columns total to this
    var balance = bigSum - smallSum;    // the balancing figure (c/d and b/d)

    return {
      accountName: acc.name,
      debitEntries:  bigOnDebit ? bigEntries : smallEntries,
      creditEntries: bigOnDebit ? smallEntries : bigEntries,
      cdSide:  bigOnDebit ? "credit" : "debit",   // c/d goes on the SMALLER side
      bdSide:  bigOnDebit ? "debit" : "credit",   // b/d goes on the LARGER side
      total: total,
      balance: balance
    };
  }

  function sideTable(q, side, cdInput) {
    var entries = side === "debit" ? q.debitEntries : q.creditEntries;
    var tbl = el("table", { "class": "bk-t-side" });
    var head = el("tr");
    head.appendChild(el("th", null, "Details"));
    head.appendChild(el("th", { "class": "bk-num" }, "£"));
    tbl.appendChild(head);
    entries.forEach(function (e) {
      var tr = el("tr");
      tr.appendChild(el("td", null, e.detail));
      tr.appendChild(el("td", { "class": "bk-num" }, e.amount.toLocaleString("en-GB")));
      tbl.appendChild(tr);
    });
    // Balance c/d row on the smaller side, with an input.
    if (q.cdSide === side) {
      var tr = el("tr", { "class": "bk-cd-row" });
      tr.appendChild(el("td", null, "Balance c/d"));
      var td = el("td", { "class": "bk-num" });
      td.appendChild(inputBox("bk-cd", "c/d amount"));
      tr.appendChild(td);
      tbl.appendChild(tr);
    }
    // Total row with an input.
    var totalRow = el("tr", { "class": "bk-total-row" });
    totalRow.appendChild(el("td", null, "Total"));
    var totalTd = el("td", { "class": "bk-num" });
    totalTd.appendChild(inputBox(side === "debit" ? "bk-dtotal" : "bk-ctotal", side + " total"));
    totalRow.appendChild(totalTd);
    tbl.appendChild(totalRow);
    // Balance b/d row on the larger side, below the total.
    if (q.bdSide === side) {
      var trb = el("tr", { "class": "bk-bd-row" });
      trb.appendChild(el("td", null, "Balance b/d"));
      var tdb = el("td", { "class": "bk-num" });
      tdb.appendChild(inputBox("bk-bd", "b/d amount"));
      trb.appendChild(tdb);
      tbl.appendChild(trb);
    }
    return tbl;
  }

  function inputBox(id, label) {
    return el("input", {
      "id": id, "class": "bk-money-input", "type": "number", "inputmode": "numeric",
      "aria-label": label, "placeholder": "0"
    });
  }

  function val(id) {
    var e = document.getElementById(id);
    if (!e || e.value === "") { return null; }
    return parseInt(e.value, 10);
  }

  function newQuestion(root) {
    var q = generate();
    root.innerHTML = "";
    var card = el("div", { "class": "bk-card" });

    var bar = el("div", { "class": "bk-topbar" });
    bar.appendChild(el("span", { "class": "bk-pill" }, "Balance the account"));
    bar.appendChild(el("span", { "class": "bk-pill" }, "Solved: " + getSolved()));
    card.appendChild(bar);

    card.appendChild(el("p", { "class": "bk-transaction" },
      "Balance off the " + q.accountName + " account. Work out the balance carried down (c/d), " +
      "the column totals, and the balance brought down (b/d)."));

    card.appendChild(el("h3", { "class": "bk-acc-title" }, q.accountName + " account"));
    var cols = el("div", { "class": "bk-t-cols" });
    cols.appendChild(sideTable(q, "debit"));
    cols.appendChild(sideTable(q, "credit"));
    card.appendChild(cols);

    var checkBtn = el("button", { "class": "bk-btn bk-btn-primary", "type": "button" }, "Check");
    card.appendChild(checkBtn);
    var newBtn = el("button", { "class": "bk-btn bk-btn-ghost", "type": "button" }, "New question");
    card.appendChild(newBtn);

    var feedback = el("div", { "class": "bk-feedback", "aria-live": "polite", "role": "status" });
    card.appendChild(feedback);

    root.appendChild(card);

    newBtn.addEventListener("click", function () { newQuestion(root); });

    checkBtn.addEventListener("click", function () {
      var cd = val("bk-cd"), bd = val("bk-bd"), dt = val("bk-dtotal"), ct = val("bk-ctotal");
      if (cd === null || bd === null || dt === null || ct === null) {
        feedback.className = "bk-feedback bk-warn";
        feedback.textContent = "Fill in the c/d amount, both totals and the b/d amount first.";
        return;
      }
      var ok = (cd === q.balance && bd === q.balance && dt === q.total && ct === q.total);
      if (ok) {
        var n = addSolved();
        feedback.className = "bk-feedback bk-right";
        feedback.textContent = "Correct. Balance c/d and b/d are " + money(q.balance) +
          ", and each column totals " + money(q.total) + ". That is " + n + " solved.";
        bar.querySelectorAll(".bk-pill")[1].textContent = "Solved: " + n;
      } else {
        feedback.className = "bk-feedback bk-wrong";
        feedback.textContent = "Not balanced yet. Steps: add up each side, write the higher total " +
          "(" + money(q.total) + ") in both total boxes, put the difference (" + money(q.balance) +
          ") as the balance c/d on the smaller side, then bring it down as b/d on the other side.";
      }
    });
  }
})();
