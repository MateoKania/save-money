import { ExpenseInput } from './input'
import { type Expense, type NewExpensePayload } from './types'
import { MonthlySubscriptionsPanel } from '../subscriptions/panel'
import {
  type MonthlySubscription,
  type NewMonthlySubscriptionPayload,
} from '../subscriptions/types'

type ExpensesPanelProps = {
  expenses: Expense[]
  onAddExpense: (payload: NewExpensePayload) => void
  onDeleteExpense: (expenseId: string) => void
  subscriptions: MonthlySubscription[]
  onAddSubscription: (payload: NewMonthlySubscriptionPayload) => void
  onDeleteSubscription: (subscriptionId: string) => void
}

export function ExpensesPanel({
  expenses,
  onAddExpense,
  onDeleteExpense,
  subscriptions,
  onAddSubscription,
  onDeleteSubscription,
}: ExpensesPanelProps) {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-5">
      <ExpenseInput onSubmitExpense={onAddExpense} />
      <MonthlySubscriptionsPanel
        subscriptions={subscriptions}
        onAddSubscription={onAddSubscription}
        onDeleteSubscription={onDeleteSubscription}
      />
    </div>
  )
}
