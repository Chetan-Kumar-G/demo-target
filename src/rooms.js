import { randomUUID } from 'node:crypto';
import { isClosed, nextOpenDay } from './calendar.js';

const ROOMS = { reading: 40, study: 6, media: 12 };

export function capacity(room) {
  return ROOMS[room] ?? 0;
}

export function fits(room, people) {
  if (people > 0) {
    if (people <= capacity(room)) {
      return true;
    }
  }
  return false;
}

export function book(room, date, people) {
  if (isClosed(date) || !fits(room, people)) {
    return null;
  }
  return { id: randomUUID(), room, date, people };
}

export function overlaps(a, b) {
  if (a.room !== b.room) {
    return false;
  }
  if (a.from < b.to && b.from < a.to) {
    return true;
  } else {
    return false;
  }
}

export function roomSize(room) {
  const seats = capacity(room);
  return seats > 20 ? 'large' : seats > 8 ? 'medium' : 'small';
}
