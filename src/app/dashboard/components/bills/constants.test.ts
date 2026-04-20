import { describe, expect, it } from 'vitest'

import { EXPENSE_TYPES } from './constants'

describe('gastos constants', () => {
  it('EXPENSE_TYPES contiene las categorías esperadas', () => {
    expect(EXPENSE_TYPES).toEqual(['travel', 'food', 'fuel', 'other'])
  })

  it('EXPENSE_TYPES no contiene valores duplicados', () => {
    const uniqueCount = new Set(EXPENSE_TYPES).size
    expect(uniqueCount).toBe(EXPENSE_TYPES.length)
  })
})
