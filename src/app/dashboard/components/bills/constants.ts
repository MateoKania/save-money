import { type ExpenseType } from './types'

export const EXPENSE_OPTIONS: ReadonlyArray<{
  value: ExpenseType
  label: string
}> = [
  { value: 'travel', label: 'Viaje' },
  { value: 'food', label: 'Comida' },
  { value: 'fuel', label: 'Combustible' },
  { value: 'other', label: 'Otro' },
]

export const EXPENSE_TYPES: ExpenseType[] = EXPENSE_OPTIONS.map(
  (option) => option.value
)
