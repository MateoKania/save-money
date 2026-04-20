export type ExpenseType = 'travel' | 'food' | 'fuel' | 'otro'

export type Expense = {
  id: string
  amount: number
  date: Date
  created_at: Date
  description?: string
  expense_type: ExpenseType
}

export type NewExpensePayload = {
  amount: number
  date: Date
  description?: string
  expense_type: ExpenseType
}
