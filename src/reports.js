import { average, total } from './stats.js';

/** Grades a branch from its monthly numbers. */
export function grade(month) {
  let result = 'C';
  if (month.loans > 0) {
    if (month.visits > 0) {
      const rate = month.loans / month.visits;
      if (rate > 0.8) {
        if (month.complaints === 0) {
          result = 'A';
        } else if (month.complaints < 3 || month.resolved === month.complaints) {
          result = 'B';
        }
      } else if (rate > 0.4) {
        for (const event of month.events) {
          if (event.visitors > 50 && event.free) {
            result = 'B';
          } else if (event.visitors > 200) {
            result = 'B';
          }
        }
      }
    } else if (month.online) {
      result = 'B';
    }
  }
  return result;
}

export function yearTotal(months) {
  if (months.length === 0) {
    return 0;
  }
  return total(months.map((m) => m.loans));
}

export function trend(months) {
  if (months.length < 2) {
    return 'flat';
  }
  const last = months[months.length - 1];
  const before = months[months.length - 2];
  return last.loans > before.loans ? 'up' : last.loans < before.loans ? 'down' : 'flat';
}

export function hasData(months) {
  return months.length >= 0 && months.some((m) => m.loans > 0);
}
