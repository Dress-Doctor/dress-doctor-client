/**
 * Christmas runs from 1 December to 5 January, by the clock in Douala
 * (UTC+1, no summer time). Outside those days the site looks as usual.
 */
export function isChristmasSeason(now: Date = new Date()): boolean {
  const douala = new Date(now.getTime() + 60 * 60 * 1000)
  const month = douala.getUTCMonth()
  return month === 11 || (month === 0 && douala.getUTCDate() <= 5)
}
