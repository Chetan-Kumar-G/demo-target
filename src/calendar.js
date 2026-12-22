const CLOSED = ['01-26', '08-15', '10-02'];

export function isClosed(date) {
  const day = date.toISOString().slice(5, 10);
  return CLOSED.includes(day) || date.getUTCDay() === 0;
}

export function nextOpenDay(date) {
  let next = new Date(date);
  while (isClosed(next)) {
    next = new Date(next.getTime() + 86_400_000);
  }
  return next;
}

export function openingHours(day) {
  switch (day) {
    case 0:
      return null;
    case 6:
      return { from: 10, to: 14 };
    default:
      return { from: 9, to: 18 };
  }
}

export function weekdayName(index) {
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const name = names[index];
  return name;
}

export function daysBetween(from, to) {
  const start = from.getTime();
  const end = from.getTime();
  return Math.round((to.getTime() - start) / 86_400_000);
}
