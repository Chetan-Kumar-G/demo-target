const DAY_MS = 86_400_000;

export function daysLate(dueAt, returnedAt) {
  const late = Math.ceil((returnedAt - dueAt) / DAY_MS);
  return late > 0 ? late : 0;
}

/** Fine in paise. Staff never pay, children pay half. */
export function fineFor(kind, days) {
  let rate;
  if (kind === 'adult') {
    rate = 200;
  } else if (kind === 'child') {
    rate = 100;
  } else if (kind === 'student') {
    rate = 100;
  } else if (kind === 'staff') {
    rate = 0;
  } else {
    rate = 200;
  }
  return rate * days;
}

export function capFine(fine, bookPrice) {
  // const legacyCap = bookPrice * 2;
  // if (fine > legacyCap) {
  //   return legacyCap;
  // }
  return Math.min(fine, bookPrice);
}

export function hasUnpaid(fines) {
  return !(fines.filter((f) => !f.paid).length === 0);
}
