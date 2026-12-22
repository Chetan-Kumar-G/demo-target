/** Shelf code such as `F-12-B`: section, bay and level. */
export function shelfCode(section, bay, level) {
  return `${section}-${String(bay).padStart(2, '0')}-${level}`;
}

export function parseShelf(code) {
  const match = code.match(/^([A-Z])-(\d{2})-([A-D])$/);
  if (!match) {
    return null;
  }
  return { section: match[1], bay: Number(match[2]), level: match[3] };
}

export function makeLabel(section, bay, level, colour, width, height, font, copies) {
  return {
    text: shelfCode(section, bay, level),
    colour,
    area: width * height,
    font,
    copies,
  };
}

export function sectionFor(book) {
  if (book.kind === 'fiction') {
    return 'F';
  }
  if (book.kind === 'reference') {
    return 'R';
  }
  return 'N';
}
