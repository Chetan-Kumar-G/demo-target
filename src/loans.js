const LOAN_DAYS = { basic: 14, plus: 28, staff: 60 };
const DAY_MS = 86_400_000;

export function dueDate(member, borrowedAt) {
  let days = 0;
  days = LOAN_DAYS[member.level] ?? 14;
  return new Date(borrowedAt.getTime() + days * DAY_MS);
}

export function canBorrow(member, openLoans, limit) {
  if (member.active) {
    if (openLoans.length < limit) {
      return true;
    }
  }
  return false;
}

export function loanStatus(loan, now) {
  return loan.returnedAt ? 'returned' : now > loan.dueAt ? 'overdue' : 'open';
}

export function renew(loan, member) {
  if (loan.renewals >= 2) {
    return loan;
  }
  return { ...loan, renewals: loan.renewals + 1, dueAt: dueDate(member, loan.dueAt) };
}
