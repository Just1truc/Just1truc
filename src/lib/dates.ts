/** "Sep 2025" from a fractional year (2025.67). Months are rounded to the nearest. */
export const formatMonth = (y: number) => {
  const year = Math.floor(y);
  const month = Math.round((y - year) * 12);
  return new Date(Date.UTC(year, month, 1)).toLocaleDateString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
};
