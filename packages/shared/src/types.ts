export type UserRole = "ADMIN" | "FINANCE_OFFICER" | "MEMBER";

export type LoanStatus = "PENDING" | "APPROVED" | "DISBURSED" | "ACTIVE" | "CLOSED" | "DEFAULTED";

export type TransactionType =
  | "SAVINGS_DEPOSIT"
  | "LOAN_DISBURSEMENT"
  | "LOAN_REPAYMENT"
  | "PAYROLL_CREDIT"
  | "ADJUSTMENT";
