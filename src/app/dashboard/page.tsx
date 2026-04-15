'use client'

import { useState } from 'react'

import { DashboardSummary } from './components/dashboard-summary'
import { DashboardTabs } from './components/dashboard-tabs'
import { MonthlyExpensesSummary } from './components/monthly-expenses-summary'
import { ExpensesPanel } from './components/gastos/panel'
import { type Expense, type NewExpensePayload } from './components/gastos/types'
import { IncomesPanel } from './components/ingresos/panel'
import { type Income, type NewIncomePayload } from './components/ingresos/types'
import { isSameYearMonth } from './components/shared/date-utils'
import {
  type MonthlySubscription,
  type NewMonthlySubscriptionPayload,
} from './components/subscriptions/types'

export function Dashboard() {
  const [tab, setTab] = useState<'expenses' | 'income'>('expenses')
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [incomeEntries, setIncomeEntries] = useState<Income[]>([])
  const [subscriptions, setSubscriptions] = useState<MonthlySubscription[]>([])

  const handleAddExpense = (payload: NewExpensePayload) => {
    const newExpense: Expense = {
      id: crypto.randomUUID(),
      amount: payload.amount,
      date: payload.date,
      created_at: new Date(),
      description: payload.description,
      expense_type: payload.expense_type,
    }
    setExpenses((prev) => [newExpense, ...prev])
  }

  const handleAddIncome = (payload: NewIncomePayload) => {
    const newIncome: Income = {
      id: crypto.randomUUID(),
      amount: payload.amount,
      date: payload.date,
      created_at: new Date(),
    }
    setIncomeEntries((prev) => [newIncome, ...prev])
  }

  const handleAddSubscription = (payload: NewMonthlySubscriptionPayload) => {
    const newSubscription: MonthlySubscription = {
      id: crypto.randomUUID(),
      name: payload.name,
      amount: payload.amount,
      created_at: new Date(),
    }

    setSubscriptions((prev) => [newSubscription, ...prev])
  }

  const today = new Date()

  const monthlyOneTimeExpenses = expenses
    .filter((expense) => isSameYearMonth(expense.date, today))
    .reduce((sum, expense) => sum + expense.amount, 0)

  const monthlySubscriptions = subscriptions.reduce(
    (sum, subscription) => sum + subscription.amount,
    0
  )

  const monthlyExpenses = monthlyOneTimeExpenses + monthlySubscriptions

  const monthlyIncome = incomeEntries
    .filter((income) => isSameYearMonth(income.date, today))
    .reduce((sum, income) => sum + income.amount, 0)

  const monthlyBalance = monthlyIncome - monthlyExpenses

  return (
    <section className="min-h-[calc(100vh-80px)] px-4 pb-8 pt-6 sm:px-6">
      <div className="mx-auto w-full max-w-5xl">
        <div className="rounded-3xl border border-color3/15 bg-color5/90 px-5 py-6 shadow-[0_18px_35px_-24px_rgba(18,25,41,0.55)] backdrop-blur sm:px-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-color4">
            Finanzas personales
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-color3 sm:text-4xl">
            Tu Dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-color4 sm:text-base">
            Controla ingresos y gastos con una vista mensual clara y detalle
            diario.
          </p>
        </div>
      </div>

      <DashboardSummary
        monthlyExpenses={monthlyExpenses}
        monthlyIncome={monthlyIncome}
        monthlyBalance={monthlyBalance}
      />
      <DashboardTabs value={tab} onChange={setTab} />

      {tab === 'expenses' ? (
        <ExpensesPanel
          expenses={expenses}
          onAddExpense={handleAddExpense}
          subscriptions={subscriptions}
          onAddSubscription={handleAddSubscription}
        />
      ) : (
        <IncomesPanel incomes={incomeEntries} onAddIncome={handleAddIncome} />
      )}

      <MonthlyExpensesSummary
        expenses={expenses}
        incomes={incomeEntries}
        subscriptions={subscriptions}
      />
    </section>
  )
}
