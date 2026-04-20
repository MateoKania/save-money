import { ExpenseInput } from './input'
import { ExpenseTable } from './table'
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
    <div className="mx-auto grid w-full max-w-5xl gap-5 lg:grid-cols-2 lg:items-start">
      <div className="space-y-5">
        <ExpenseInput onSubmitExpense={onAddExpense} />
        <MonthlySubscriptionsPanel
          subscriptions={subscriptions}
          onAddSubscription={onAddSubscription}
          onDeleteSubscription={onDeleteSubscription}
        />
      </div>
      <ExpenseTable expenses={expenses} onDeleteExpense={onDeleteExpense} />
    </div>
  )
}
