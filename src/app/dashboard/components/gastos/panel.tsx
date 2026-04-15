import { ExpenseInput } from './input'
import { ExpenseTable } from './tabla'
import { type Expense, type NewExpensePayload } from './types'
import { MonthlySubscriptionsPanel } from '../subscriptions/panel'
import {
  type MonthlySubscription,
  type NewMonthlySubscriptionPayload,
} from '../subscriptions/types'

type ExpensesPanelProps = {
  expenses: Expense[]
  onAddExpense: (payload: NewExpensePayload) => void
  subscriptions: MonthlySubscription[]
  onAddSubscription: (payload: NewMonthlySubscriptionPayload) => void
}

export function ExpensesPanel({
  expenses,
  onAddExpense,
  subscriptions,
  onAddSubscription,
}: ExpensesPanelProps) {
  return (
    <div className="mx-auto grid w-full max-w-5xl gap-5 lg:grid-cols-2 lg:items-start">
      <div className="space-y-5">
        <ExpenseInput onSubmitExpense={onAddExpense} />
        <MonthlySubscriptionsPanel
          subscriptions={subscriptions}
          onAddSubscription={onAddSubscription}
        />
      </div>
      <ExpenseTable expenses={expenses} />
    </div>
  )
}
