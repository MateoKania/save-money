import { ExpenseInput } from './input'
import { ExpenseTable } from './tabla'
import { type Expense, type NewExpensePayload } from './types'

type ExpensesPanelProps = {
  expenses: Expense[]
  onAddExpense: (payload: NewExpensePayload) => void
}

export function ExpensesPanel({ expenses, onAddExpense }: ExpensesPanelProps) {
  return (
    <div className="mx-auto grid w-full max-w-5xl gap-5 lg:grid-cols-[1fr_1.1fr] lg:items-start">
      <ExpenseInput onSubmitExpense={onAddExpense} />
      <ExpenseTable expenses={expenses} />
    </div>
  )
}
