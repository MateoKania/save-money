import { describe, it, expect } from 'vitest'
import { toISODate, isSameYearMonth, formatDateDDMMYYYY } from './date-utils'

describe('date utils', () => {
  it('toISODate devuelve YYYY-MM-DD', () => {
    const date = new Date('2024-05-10T12:34:56Z')
    expect(toISODate(date)).toBe('2024-05-10')
  })

  it('isSameYearMonth detecta si dos fechas están en el mismo año y mes', () => {
    const d1 = new Date('2024-05-10')
    const d2 = new Date('2024-05-25')
    const d3 = new Date('2024-06-01')

    expect(isSameYearMonth(d1, d2)).toBe(true)
    expect(isSameYearMonth(d1, d3)).toBe(false)
  })

  it('formatDateDDMMYYYY formatea correctamente en español', () => {
    const date = new Date('2024-05-10')
    expect(formatDateDDMMYYYY(date)).toBe('10/05/2024')
  })
})
