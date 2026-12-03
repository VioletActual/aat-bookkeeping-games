/*
 * DOUBLE ENTRY BLITZ - QUESTION BANK
 * ----------------------------------
 * This is the only file a tutor needs to edit to add or change questions.
 * No programming needed. Just copy a block and change the words and the accounts.
 *
 * Each question has:
 *   text    - the transaction, in plain English
 *   debit   - the account that should be DEBITED (must match a name in ACCOUNTS below)
 *   credit  - the account that should be CREDITED (must match a name in ACCOUNTS below)
 *   explain - a short plain-English reason, shown after the learner answers
 *
 * RULES REMINDER (debits): assets up, expenses up, drawings up.
 *           (credits): liabilities up, capital up, income/sales up.
 */

// The list of accounts the learner can choose from. Add to this if your questions need more.
window.BKGAMES_ACCOUNTS = [
  "Bank", "Capital", "Purchases", "Sales", "Payables (creditors)",
  "Receivables (debtors)", "Drawings", "Insurance", "Advertising",
  "Telephone", "Stationery", "Rent", "Wages", "Machinery",
  "Motor vehicles", "Office equipment"
];

window.BKGAMES_DE_QUESTIONS = [
  {
    text: "The owner pays £5,000 of their own money into the business bank account as capital.",
    debit: "Bank", credit: "Capital",
    explain: "Bank (an asset) goes up, so debit Bank. Capital goes up, so credit Capital."
  },
  {
    text: "Bought goods for resale, £1,000, paying by cheque.",
    debit: "Purchases", credit: "Bank",
    explain: "Purchases (an expense) goes up, so debit Purchases. Bank goes down, so credit Bank."
  },
  {
    text: "Bought goods for resale, £3,000, on credit.",
    debit: "Purchases", credit: "Payables (creditors)",
    explain: "Purchases goes up, so debit Purchases. You now owe a supplier, so credit Payables."
  },
  {
    text: "Paid £200 for insurance by cheque.",
    debit: "Insurance", credit: "Bank",
    explain: "Insurance (an expense) goes up, so debit Insurance. Bank goes down, so credit Bank."
  },
  {
    text: "Bought machinery for £700 on credit.",
    debit: "Machinery", credit: "Payables (creditors)",
    explain: "Machinery (an asset) goes up, so debit Machinery. You owe the supplier, so credit Payables."
  },
  {
    text: "Paid £150 for advertising by cheque.",
    debit: "Advertising", credit: "Bank",
    explain: "Advertising (an expense) goes up, so debit Advertising. Bank goes down, so credit Bank."
  },
  {
    text: "Sold goods for £1,500, the customer paid by cheque.",
    debit: "Bank", credit: "Sales",
    explain: "Bank goes up, so debit Bank. Sales (income) goes up, so credit Sales."
  },
  {
    text: "Paid the telephone bill of £120 by cheque.",
    debit: "Telephone", credit: "Bank",
    explain: "Telephone (an expense) goes up, so debit Telephone. Bank goes down, so credit Bank."
  },
  {
    text: "Paid a credit supplier £1,000 that was owed to them.",
    debit: "Payables (creditors)", credit: "Bank",
    explain: "You owe them less now, so debit Payables. Bank goes down, so credit Bank."
  },
  {
    text: "Sold goods for £4,000 on credit.",
    debit: "Receivables (debtors)", credit: "Sales",
    explain: "A customer now owes you, so debit Receivables. Sales (income) goes up, so credit Sales."
  },
  {
    text: "Bought stationery for £80, paying by cheque.",
    debit: "Stationery", credit: "Bank",
    explain: "Stationery (an expense) goes up, so debit Stationery. Bank goes down, so credit Bank."
  },
  {
    text: "Received £1,000 from a credit customer.",
    debit: "Bank", credit: "Receivables (debtors)",
    explain: "Bank goes up, so debit Bank. The customer owes you less, so credit Receivables."
  },
  {
    text: "The owner withdrew £500 cash from the business for personal use.",
    debit: "Drawings", credit: "Bank",
    explain: "Drawings goes up, so debit Drawings. Bank goes down, so credit Bank."
  },
  {
    text: "Bought office equipment for £2,500 by cheque.",
    debit: "Office equipment", credit: "Bank",
    explain: "Office equipment (an asset) goes up, so debit it. Bank goes down, so credit Bank."
  },
  {
    text: "Paid wages of £900 by cheque.",
    debit: "Wages", credit: "Bank",
    explain: "Wages (an expense) goes up, so debit Wages. Bank goes down, so credit Bank."
  },
  {
    text: "Bought a van for the business for £4,000 by cheque.",
    debit: "Motor vehicles", credit: "Bank",
    explain: "Motor vehicles (an asset) goes up, so debit it. Bank goes down, so credit Bank."
  },
  {
    text: "Paid rent of £250 by cheque.",
    debit: "Rent", credit: "Bank",
    explain: "Rent (an expense) goes up, so debit Rent. Bank goes down, so credit Bank."
  },
  {
    text: "Received a telephone bill for £150 but has not paid it yet.",
    debit: "Telephone", credit: "Payables (creditors)",
    explain: "The expense is incurred, so debit Telephone. You owe the bill, so credit Payables."
  }
];
