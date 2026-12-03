/*
 * DOUBLE ENTRY BLITZ - game logic (plain JavaScript, no libraries).
 * Reads the questions from questions_doubleentry.js and draws everything
 * inside the element with id "bkgames-root".
 *
 * Everything happens in the browser. Nothing about the learner is sent anywhere.
 * The only thing saved is their best score, kept in this browser (localStorage).
 */
(function () {
  "use strict";

  var ROUND_LENGTH = 10;     // questions per round
  var QUESTION_TIME = 25;    // seconds per question for the speed bonus
  var BEST_KEY = "bkgames_de_best";

  // Wait until the page is ready, then start.
  document.addEventListener("DOMContentLoaded", function () {
    var root = document.getElementById("bkgames-root");
    if (!root) { return; }
    // Only run on the double entry page. (data-game is set by Moodle; absent when standalone.)
    if (root.dataset.game && root.dataset.game !== "doubleentry") { return; }
    new Game(root).showStart();
  });

  // ---- small helpers -------------------------------------------------------
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) { for (var k in attrs) { e.setAttribute(k, attrs[k]); } }
    if (text !== undefined) { e.textContent = text; }
    return e;
  }
  function getBest() { return parseInt(localStorage.getItem(BEST_KEY) || "0", 10); }
  function setBest(v) { try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) {} }

  // ---- the game ------------------------------------------------------------
  function Game(root) {
    this.root = root;
    this.accounts = window.BKGAMES_ACCOUNTS || [];
    this.allQuestions = window.BKGAMES_DE_QUESTIONS || [];
    this.easy = false;
  }

  Game.prototype.showStart = function () {
    var self = this;
    this.root.innerHTML = "";
    var card = el("div", { "class": "bk-card bk-center" });
    card.appendChild(el("h2", null, "Double Entry Blitz"));
    card.appendChild(el("p", null,
      "A transaction appears. Choose the account to debit and the account to credit. " +
      "Answer fast for bonus points and build a streak."));

    card.appendChild(el("p", { "class": "bk-best" }, "Your best score: " + getBest()));

    // Difficulty choice.
    var diffWrap = el("div", { "class": "bk-diff" });
    var easyBtn = el("button", { "class": "bk-btn bk-btn-ghost", "type": "button" }, "Easy (4 choices)");
    var stdBtn  = el("button", { "class": "bk-btn bk-btn-ghost bk-selected", "type": "button" }, "Standard (all accounts)");
    easyBtn.addEventListener("click", function () {
      self.easy = true; easyBtn.classList.add("bk-selected"); stdBtn.classList.remove("bk-selected");
    });
    stdBtn.addEventListener("click", function () {
      self.easy = false; stdBtn.classList.add("bk-selected"); easyBtn.classList.remove("bk-selected");
    });
    diffWrap.appendChild(stdBtn);
    diffWrap.appendChild(easyBtn);
    card.appendChild(diffWrap);

    var startBtn = el("button", { "class": "bk-btn bk-btn-primary", "type": "button" }, "Start");
    startBtn.addEventListener("click", function () { self.startRound(); });
    card.appendChild(startBtn);

    this.root.appendChild(card);
  };

  Game.prototype.startRound = function () {
    this.questions = shuffle(this.allQuestions).slice(0, Math.min(ROUND_LENGTH, this.allQuestions.length));
    this.index = 0;
    this.score = 0;
    this.streak = 0;
    this.correctCount = 0;
    this.showQuestion();
  };

  // Build a dropdown of account options. In easy mode, only a few options incl. the right one.
  Game.prototype.optionsFor = function (correct) {
    if (!this.easy) { return shuffle(this.accounts); }
    var pool = this.accounts.filter(function (a) { return a !== correct; });
    var picks = shuffle(pool).slice(0, 3);
    picks.push(correct);
    return shuffle(picks);
  };

  Game.prototype.buildSelect = function (id, correct) {
    var sel = el("select", { "id": id, "class": "bk-select" });
    sel.appendChild(el("option", { "value": "" }, "- choose -"));
    this.optionsFor(correct).forEach(function (name) {
      sel.appendChild(el("option", { "value": name }, name));
    });
    return sel;
  };

  Game.prototype.showQuestion = function () {
    var self = this;
    var q = this.questions[this.index];
    this.root.innerHTML = "";

    var card = el("div", { "class": "bk-card" });

    // Top bar: progress, score, streak.
    var bar = el("div", { "class": "bk-topbar" });
    bar.appendChild(el("span", { "class": "bk-pill" }, "Question " + (this.index + 1) + " of " + this.questions.length));
    bar.appendChild(el("span", { "class": "bk-pill" }, "Score " + this.score));
    bar.appendChild(el("span", { "class": "bk-pill bk-streak" }, "Streak " + this.streak));
    card.appendChild(bar);

    // Timer bar (visual only, gives a speed bonus).
    var timerWrap = el("div", { "class": "bk-timer" });
    var timerFill = el("div", { "class": "bk-timer-fill" });
    timerWrap.appendChild(timerFill);
    card.appendChild(timerWrap);

    // The transaction.
    card.appendChild(el("p", { "class": "bk-transaction" }, q.text));

    // Two dropdowns with labels (labels matter for screen readers).
    var grid = el("div", { "class": "bk-grid" });
    var dWrap = el("div", null);
    dWrap.appendChild(el("label", { "for": "bk-debit" }, "Debit (DR)"));
    var dSel = this.buildSelect("bk-debit", q.debit);
    dWrap.appendChild(dSel);
    var cWrap = el("div", null);
    cWrap.appendChild(el("label", { "for": "bk-credit" }, "Credit (CR)"));
    var cSel = this.buildSelect("bk-credit", q.credit);
    cWrap.appendChild(cSel);
    grid.appendChild(dWrap);
    grid.appendChild(cWrap);
    card.appendChild(grid);

    var checkBtn = el("button", { "class": "bk-btn bk-btn-primary", "type": "button" }, "Check");
    card.appendChild(checkBtn);

    // Feedback area. aria-live means a screen reader reads it when it changes.
    var feedback = el("div", { "class": "bk-feedback", "aria-live": "polite", "role": "status" });
    card.appendChild(feedback);

    this.root.appendChild(card);

    // Run the timer.
    var timeLeft = QUESTION_TIME;
    timerFill.style.width = "100%";
    var tick = setInterval(function () {
      timeLeft -= 0.1;
      if (timeLeft <= 0) { timeLeft = 0; clearInterval(tick); }
      timerFill.style.width = (timeLeft / QUESTION_TIME * 100) + "%";
    }, 100);

    var answered = false;
    checkBtn.addEventListener("click", function () {
      if (answered) { self.index++; self.nextOrEnd(); return; }
      if (!dSel.value || !cSel.value) {
        feedback.className = "bk-feedback bk-warn";
        feedback.textContent = "Pick an account for both debit and credit first.";
        return;
      }
      answered = true;
      clearInterval(tick);
      dSel.disabled = true; cSel.disabled = true;

      var right = (dSel.value === q.debit && cSel.value === q.credit);
      if (right) {
        var speedBonus = Math.round(timeLeft);          // faster = more
        var streakBonus = self.streak * 2;              // longer streak = more
        var gained = 10 + speedBonus + streakBonus;
        self.score += gained;
        self.streak += 1;
        self.correctCount += 1;
        feedback.className = "bk-feedback bk-right";
        feedback.textContent = "Correct. +" + gained + " points. " + q.explain;
      } else {
        self.streak = 0;
        feedback.className = "bk-feedback bk-wrong";
        feedback.textContent = "Not quite. Correct answer: debit " + q.debit +
          ", credit " + q.credit + ". " + q.explain;
      }
      checkBtn.textContent = (self.index + 1 < self.questions.length) ? "Next question" : "See results";
    });
  };

  Game.prototype.nextOrEnd = function () {
    if (this.index < this.questions.length) { this.showQuestion(); }
    else { this.showResults(); }
  };

  Game.prototype.showResults = function () {
    var self = this;
    var isBest = this.score > getBest();
    if (isBest) { setBest(this.score); }

    this.root.innerHTML = "";
    var card = el("div", { "class": "bk-card bk-center" });
    card.appendChild(el("h2", null, "Round complete"));
    card.appendChild(el("p", { "class": "bk-bigscore" }, this.score + " points"));
    card.appendChild(el("p", null, "You got " + this.correctCount + " of " + this.questions.length + " correct."));
    if (isBest) { card.appendChild(el("p", { "class": "bk-newbest" }, "New personal best!")); }
    else { card.appendChild(el("p", { "class": "bk-best" }, "Your best score: " + getBest())); }

    var again = el("button", { "class": "bk-btn bk-btn-primary", "type": "button" }, "Play again");
    again.addEventListener("click", function () { self.showStart(); });
    card.appendChild(again);

    this.root.appendChild(card);
  };
})();
