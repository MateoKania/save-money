'use client'

import { useEffect, useState } from 'react'

import { DashboardSummary } from './components/dashboard-summary'
import { DashboardTabs } from './components/dashboard-tabs'
import { MonthlyExpensesSummary } from './components/monthly-expenses-summary'
import { ExpensesPanel } from './components/bills/dashboard'
import { ExpenseTable } from './components/bills/table'
import { type Expense, type NewExpensePayload } from './components/bills/types'
import { IncomesPanel } from './components/income/panel'
import { type Income, type NewIncomePayload } from './components/income/types'
import { isSameYearMonth } from './components/shared/date-utils'
import {
  type MonthlySubscription,
  type NewMonthlySubscriptionPayload,
} from './components/subscriptions/types'
import {
  createExpense,
  createIncome,
  createMonthlySubscription,
  deleteExpense,
  deleteIncome,
  deleteMonthlySubscription,
  fetchDashboardData,
} from '@/lib/supabase-data'
import {
  fetchSupabaseUserLabel,
  getStoredSupabaseAccessToken,
  getStoredSupabaseUserLabel,
  hydrateSupabaseOAuthSessionFromUrl,
  setStoredSupabaseUserLabel,
} from '@/lib/supabase-auth'

export default function Dashboard() {
  const [tab, setTab] = useState<'expenses' | 'income' | 'monthly' | 'history'>(
    'expenses'
  )
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [incomeEntries, setIncomeEntries] = useState<Income[]>([])
  const [subscriptions, setSubscriptions] = useState<MonthlySubscription[]>([])
  const [isHydrating, setIsHydrating] = useState(true)
  const [syncError, setSyncError] = useState('')
  const [userLabel, setUserLabel] = useState('Usuario')

  useEffect(() => {
    hydrateSupabaseOAuthSessionFromUrl()

    const accessToken = getStoredSupabaseAccessToken()
    const storedLabel = getStoredSupabaseUserLabel()

    setUserLabel(storedLabel || 'Usuario')

    if (!accessToken) {
      setIsHydrating(false)
      return
    }

    const token = accessToken

    void fetchSupabaseUserLabel(token).then((remoteLabel) => {
      if (!remoteLabel) {
        return
      }

      setUserLabel(remoteLabel)
      setStoredSupabaseUserLabel(remoteLabel)
    })

    async function hydrateFromSupabase() {
      try {
        setSyncError('')
        const data = await fetchDashboardData(token)
        setExpenses(data.expenses)
        setIncomeEntries(data.incomes)
        setSubscriptions(data.subscriptions)
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'No se pudieron cargar tus datos desde Supabase.'
        setSyncError(message)
      } finally {
        setIsHydrating(false)
      }
    }

    void hydrateFromSupabase()
  }, [])

  const syncExpenseToSupabase = async (expense: Expense) => {
    const accessToken = getStoredSupabaseAccessToken()

    if (!accessToken) {
      return
    }

    await createExpense(accessToken, expense)
  }

  const syncIncomeToSupabase = async (income: Income) => {
    const accessToken = getStoredSupabaseAccessToken()

    if (!accessToken) {
      return
    }

    await createIncome(accessToken, income)
  }

  const syncSubscriptionToSupabase = async (
    subscription: MonthlySubscription
  ) => {
    const accessToken = getStoredSupabaseAccessToken()

    if (!accessToken) {
      return
    }

    await createMonthlySubscription(accessToken, subscription)
  }

  const syncDeleteExpenseToSupabase = async (expenseId: string) => {
    const accessToken = getStoredSupabaseAccessToken()

    if (!accessToken) {
      return
    }

    await deleteExpense(accessToken, expenseId)
  }

  const syncDeleteIncomeToSupabase = async (incomeId: string) => {
    const accessToken = getStoredSupabaseAccessToken()

    if (!accessToken) {
      return
    }

    await deleteIncome(accessToken, incomeId)
  }

  const syncDeleteSubscriptionToSupabase = async (subscriptionId: string) => {
    const accessToken = getStoredSupabaseAccessToken()

    if (!accessToken) {
      return
    }

    await deleteMonthlySubscription(accessToken, subscriptionId)
  }

  const handleAddExpense = (payload: NewExpensePayload) => {
    const newExpense: Expense = {
      id: crypto.randomUUID(),
      amount: payload.amount,
      date: payload.date,
      created_at: new Date(),
      description: payload.description,
      expense_type: payload.expense_type,
    }

    void syncExpenseToSupabase(newExpense).catch((error) => {
      const message =
        error instanceof Error ? error.message : 'No se pudo guardar el gasto.'
      setSyncError(message)
    })

    setExpenses((prev) => [newExpense, ...prev])
  }

  const handleAddIncome = (payload: NewIncomePayload) => {
    const newIncome: Income = {
      id: crypto.randomUUID(),
      amount: payload.amount,
      date: payload.date,
      created_at: new Date(),
    }

    void syncIncomeToSupabase(newIncome).catch((error) => {
      const message =
        error instanceof Error
          ? error.message
          : 'No se pudo guardar el ingreso.'
      setSyncError(message)
    })

    setIncomeEntries((prev) => [newIncome, ...prev])
  }

  const handleAddSubscription = (payload: NewMonthlySubscriptionPayload) => {
    const newSubscription: MonthlySubscription = {
      id: crypto.randomUUID(),
      name: payload.name,
      amount: payload.amount,
      created_at: new Date(),
    }

    void syncSubscriptionToSupabase(newSubscription).catch((error) => {
      const message =
        error instanceof Error
          ? error.message
          : 'No se pudo guardar la suscripción.'
      setSyncError(message)
    })

    setSubscriptions((prev) => [newSubscription, ...prev])
  }

  const handleDeleteExpense = (expenseId: string) => {
    void syncDeleteExpenseToSupabase(expenseId).catch((error) => {
      const message =
        error instanceof Error ? error.message : 'No se pudo eliminar el gasto.'
      setSyncError(message)
    })

    setExpenses((prev) => prev.filter((expense) => expense.id !== expenseId))
  }

  const handleDeleteIncome = (incomeId: string) => {
    void syncDeleteIncomeToSupabase(incomeId).catch((error) => {
      const message =
        error instanceof Error
          ? error.message
          : 'No se pudo eliminar el ingreso.'
      setSyncError(message)
    })

    setIncomeEntries((prev) => prev.filter((income) => income.id !== incomeId))
  }

  const handleDeleteSubscription = (subscriptionId: string) => {
    void syncDeleteSubscriptionToSupabase(subscriptionId).catch((error) => {
      const message =
        error instanceof Error
          ? error.message
          : 'No se pudo eliminar la suscripción.'
      setSyncError(message)
    })

    setSubscriptions((prev) =>
      prev.filter((subscription) => subscription.id !== subscriptionId)
    )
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
          <p className="mt-2 text-sm font-semibold text-color3">
            Usuario: <span className="text-color1">{userLabel}</span>
          </p>
          <p className="mt-2 max-w-2xl text-sm text-color4 sm:text-base">
            Controla ingresos y gastos con una vista mensual clara y detalle
            diario.
          </p>
          {userLabel === 'Usuario' && (
            <p
              className="mt-2 max-w-2xl text-sm text-color3 sm:text-base border-red-300 bg-red-100 rounded-2xl p-2 border-2
           "
            >
              Para Guardar tus datos debes registrarte y entrar en tu cuenta,
              mientras tanto puedes probar la app sin problema.
            </p>
          )}

          {isHydrating ? (
            <p className="mt-3 text-sm font-medium text-color4">
              Cargando datos de tu cuenta...
            </p>
          ) : null}

          {syncError ? (
            <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {syncError}
            </p>
          ) : null}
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
          onDeleteExpense={handleDeleteExpense}
          subscriptions={subscriptions}
          onAddSubscription={handleAddSubscription}
          onDeleteSubscription={handleDeleteSubscription}
        />
      ) : tab === 'income' ? (
        <IncomesPanel
          incomes={incomeEntries}
          onAddIncome={handleAddIncome}
          onDeleteIncome={handleDeleteIncome}
        />
      ) : tab === 'monthly' ? (
        <MonthlyExpensesSummary
          expenses={expenses}
          incomes={incomeEntries}
          subscriptions={subscriptions}
        />
      ) : (
        <div className="mx-auto w-full max-w-5xl">
          <ExpenseTable
            expenses={expenses}
            onDeleteExpense={handleDeleteExpense}
          />
        </div>
      )}
    </section>
  )
}
