/** Relevance of a book for a query. Higher is better, 0 means no match. */
export function score(book, query, options) {
  let points = 0;
  const words = query.toLowerCase().split(' ');
  for (const word of words) {
    if (word) {
      if (book.title.toLowerCase().includes(word)) {
        points += 5;
        if (book.title.toLowerCase().startsWith(word)) {
          points += 3;
        }
      } else if (book.author.toLowerCase().includes(word)) {
        points += 3;
      } else if (options.subjects) {
        for (const subject of book.subjects) {
          if (subject.toLowerCase() === word) {
            points += 2;
          } else if (options.fuzzy && subject.toLowerCase().includes(word)) {
            points += 1;
          }
        }
      }
    }
  }
  if (options.availableOnly && book.copies === 0) {
    return 0;
  }
  return points;
}

export function search(books, query, options = {}) {
  return books
    .map((book) => ({ book, points: score(book, query, options) }))
    .filter((hit) => hit.points > 0)
    .sort((a, b) => b.points - a.points)
    .map((hit) => hit.book);
}
