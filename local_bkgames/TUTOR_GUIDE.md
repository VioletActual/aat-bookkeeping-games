# Tutor guide: adding or changing questions

You do not need to be a developer to change the Double Entry Blitz questions. You edit one file.

## Where

Open `js/questions_doubleentry.js` in any text editor (even Notepad).

## To add a question

Copy one block and change the words. A block looks like this:

```js
{
  text: "Paid £250 of rent by cheque.",
  debit: "Rent",
  credit: "Bank",
  explain: "Rent (an expense) goes up, so debit Rent. Bank goes down, so credit Bank."
},
```

- `text` is the transaction the learner reads.
- `debit` is the account that should be debited.
- `credit` is the account that should be credited.
- `explain` is the reason shown after they answer.

**Important:** the `debit` and `credit` names must exactly match a name in the `BKGAMES_ACCOUNTS` list at the top of the file (for example `"Bank"`, `"Payables (creditors)"`). If you need a new account, add it to that list first.

## To change the wording of a question

Just edit the text between the quote marks. Do not remove the quote marks or the comma at the end of the line.

## The T-account game

That game makes its own questions automatically, so there is nothing to edit for it.

## After editing

Save the file. If learners already had the page open, ask them to refresh. If you edited it directly on the server, purge the Moodle caches (Site administration, Development, Purge caches).
