import { describe, expect, it } from 'vitest'
import { isChristmasSeason } from './season.data'

describe('isChristmasSeason', () => {
  it('is on from 1 December to 5 January, by the clock in Douala', () => {
    expect(isChristmasSeason(new Date('2026-12-03T10:00:00Z'))).toBe(true)
    expect(isChristmasSeason(new Date('2026-11-30T22:59:00Z'))).toBe(false)
    expect(isChristmasSeason(new Date('2026-11-30T23:00:00Z'))).toBe(true)
    expect(isChristmasSeason(new Date('2027-01-05T10:00:00Z'))).toBe(true)
    expect(isChristmasSeason(new Date('2027-01-06T10:00:00Z'))).toBe(false)
  })

  it('is off the rest of the year', () => {
    expect(isChristmasSeason(new Date('2026-07-01T10:00:00Z'))).toBe(false)
  })
})
