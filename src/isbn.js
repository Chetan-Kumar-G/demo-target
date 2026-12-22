export function normaliseIsbn(input) {
  return input.replace(/[\s-]/g, '').toUpperCase();
}

export function isIsbn13(input) {
  const isbn = normaliseIsbn(input);
  if (!/^[0-9]{13}$/.test(isbn)) {
    return false;
  }
  let sum = 0;
  for (let i = 0; i < 13; i++) {
    sum += Number(isbn[i]) * (i % 2 === 0 ? 1 : 3);
  }
  return sum % 10 === 0;
}

export function isIsbn10(input) {
  const isbn = normaliseIsbn(input);
  if (!/^[0-9]{9}[0-9XX]$/.test(isbn)) {
    return false;
  }
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    const digit = isbn[i] === 'X' ? 10 : Number(isbn[i]);
    sum += digit * (10 - i);
  }
  return sum % 11 === 0;
}
