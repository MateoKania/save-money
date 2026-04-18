import { type Expense } from '@/app/dashboard/components/gastos/types'
import { type Income } from '@/app/dashboard/components/ingresos/types'
import { type MonthlySubscription } from '@/app/dashboard/components/subscriptions/types'

type DashboardData = {
  expenses: Expense[]
  incomes: Income[]
  subscriptions: MonthlySubscription[]
}

type ExpenseRow = {
  id: string
  amount: number
  date: string
  created_at: string
  description: string | null
  expense_type: Expense['expense_type']
}

type IncomeRow = {
  id: string
  amount: number
  date: string
  created_at: string
}

type SubscriptionRow = {
  id: string
  name: string
  amount: number
  created_at: string
}

function getSupabaseConfig() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Faltan NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY en las variables de entorno.'
    )
  }

  return { supabaseUrl, supabaseAnonKey }
}

async function supabaseRequest<T>(
  path: string,
  accessToken: string,
  init?: RequestInit
) {
  const { supabaseUrl, supabaseAnonKey } = getSupabaseConfig()

  const response = await fetch(`${supabaseUrl}${path}`, {
    ...init,
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  })

  if (!response.ok) {
    const rawError = await response.text().catch(() => '')
    let errorData: { message?: string; error?: string } | null = null

    if (rawError) {
      try {
        errorData = JSON.parse(rawError) as { message?: string; error?: string }
      } catch {
        errorData = null
      }
    }

    throw new Error(
      errorData?.message ||
        errorData?.error ||
        'Error al sincronizar con Supabase.'
    )
  }

  if (response.status === 204) {
    return null as T
  }

  const rawBody = await response.text().catch(() => '')

  if (!rawBody) {
    return null as T
  }

  try {
    return JSON.parse(rawBody) as T
  } catch {
    return null as T
  }
}

export async function fetchDashboardData(
  accessToken: string
): Promise<DashboardData> {
  const [expensesRows, incomesRows, subscriptionsRows] = await Promise.all([
    supabaseRequest<ExpenseRow[]>(
      '/rest/v1/expenses?select=id,amount,date,created_at,description,expense_type&order=created_at.desc',
      accessToken
    ),
    supabaseRequest<IncomeRow[]>(
      '/rest/v1/incomes?select=id,amount,date,created_at&order=created_at.desc',
      accessToken
    ),
    supabaseRequest<SubscriptionRow[]>(
      '/rest/v1/monthly_subscriptions?select=id,name,amount,created_at&order=created_at.desc',
      accessToken
    ),
  ])

  return {
    expenses: expensesRows.map((row) => ({
      id: row.id,
      amount: row.amount,
      date: new Date(row.date),
      created_at: new Date(row.created_at),
      description: row.description ?? undefined,
      expense_type: row.expense_type,
    })),
    incomes: incomesRows.map((row) => ({
      id: row.id,
      amount: row.amount,
      date: new Date(row.date),
      created_at: new Date(row.created_at),
    })),
    subscriptions: subscriptionsRows.map((row) => ({
      id: row.id,
      name: row.name,
      amount: row.amount,
      created_at: new Date(row.created_at),
    })),
  }
}

export async function createExpense(accessToken: string, expense: Expense) {
  await supabaseRequest('/rest/v1/expenses', accessToken, {
    method: 'POST',
    headers: {
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      id: expense.id,
      amount: expense.amount,
      date: expense.date.toISOString(),
      created_at: expense.created_at.toISOString(),
      description: expense.description ?? null,
      expense_type: expense.expense_type,
    }),
  })
}

export async function deleteExpense(accessToken: string, expenseId: string) {
  await supabaseRequest(
    `/rest/v1/expenses?id=eq.${encodeURIComponent(expenseId)}`,
    accessToken,
    {
      method: 'DELETE',
      headers: {
        Prefer: 'return=minimal',
      },
    }
  )
}

export async function deleteIncome(accessToken: string, incomeId: string) {
  await supabaseRequest(
    `/rest/v1/incomes?id=eq.${encodeURIComponent(incomeId)}`,
    accessToken,
    {
      method: 'DELETE',
      headers: {
        Prefer: 'return=minimal',
      },
    }
  )
}

export async function deleteMonthlySubscription(
  accessToken: string,
  subscriptionId: string
) {
  await supabaseRequest(
    `/rest/v1/monthly_subscriptions?id=eq.${encodeURIComponent(subscriptionId)}`,
    accessToken,
    {
      method: 'DELETE',
      headers: {
        Prefer: 'return=minimal',
      },
    }
  )
}

export async function createIncome(accessToken: string, income: Income) {
  await supabaseRequest('/rest/v1/incomes', accessToken, {
    method: 'POST',
    headers: {
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      id: income.id,
      amount: income.amount,
      date: income.date.toISOString(),
      created_at: income.created_at.toISOString(),
    }),
  })
}

export async function createMonthlySubscription(
  accessToken: string,
  subscription: MonthlySubscription
) {
  await supabaseRequest('/rest/v1/monthly_subscriptions', accessToken, {
    method: 'POST',
    headers: {
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      id: subscription.id,
      name: subscription.name,
      amount: subscription.amount,
      created_at: subscription.created_at.toISOString(),
    }),
  })
}
