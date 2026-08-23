import { useState } from 'react'
import { type Expense } from './bills/types'
import { type Income } from './income/types'
import { type MonthlySubscription } from './subscriptions/types'

type MonthlyExpensesSummaryProps = {
  expenses: Expense[]
  incomes: Income[]
  subscriptions: MonthlySubscription[]
}

function formatMonthLabel(monthKey: string) {
  const [year, month] = monthKey.split('-').map(Number)

  return new Intl.DateTimeFormat('es-ES', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, month - 1, 1))
}

export function MonthlyExpensesSummary({
  expenses,
  incomes,
  subscriptions,
}: MonthlyExpensesSummaryProps) {
  const [selectedYear, setSelectedYear] = useState<string | ''>('')

  const expensesByMonth = new Map<string, number>()
  const incomeByMonth = new Map<string, number>()
  const months = new Set<string>()

  const availableYears = new Set<number>()

  for (const expense of expenses) {
    availableYears.add(expense.date.getFullYear())
  }
  for (const income of incomes) {
    availableYears.add(income.date.getFullYear())
  }

  const sortedYears = [...availableYears].sort((a, b) => b - a)

  for (const expense of expenses) {
    const monthKey = `${expense.date.getFullYear()}-${String(
      expense.date.getMonth() + 1
    ).padStart(2, '0')}`

    months.add(monthKey)
    expensesByMonth.set(
      monthKey,
      (expensesByMonth.get(monthKey) ?? 0) + expense.amount
    )
  }

  for (const income of incomes) {
    const monthKey = `${income.date.getFullYear()}-${String(
      income.date.getMonth() + 1
    ).padStart(2, '0')}`

    months.add(monthKey)
    incomeByMonth.set(
      monthKey,
      (incomeByMonth.get(monthKey) ?? 0) + income.amount
    )
  }

  const currentMonthKey = `${new Date().getFullYear()}-${String(
    new Date().getMonth() + 1
  ).padStart(2, '0')}`

  months.add(currentMonthKey)

  const monthlySubscriptionsTotal = subscriptions.reduce(
    (sum, subscription) => sum + subscription.amount,
    0
  )

  const rows = [...months]
    .map((month) => {
      const expensesTotal = expensesByMonth.get(month) ?? 0
      const incomeTotal = incomeByMonth.get(month) ?? 0
      const totalExpenses = expensesTotal + monthlySubscriptionsTotal

      return {
        month,
        incomeTotal,
        expensesTotal,
        subscriptionsTotal: monthlySubscriptionsTotal,
        totalExpenses,
        balance: incomeTotal - totalExpenses,
      }
    })
    .filter((row) => {
      if (!selectedYear) return true
      return row.month.startsWith(selectedYear)
    })
    .sort((a, b) => (a.month < b.month ? 1 : -1))

  const totals = rows.reduce(
    (acc, row) => ({
      incomeTotal: acc.incomeTotal + row.incomeTotal,
      expensesTotal: acc.expensesTotal + row.expensesTotal,
      subscriptionsTotal: acc.subscriptionsTotal + row.subscriptionsTotal,
      totalExpenses: acc.totalExpenses + row.totalExpenses,
      balance: acc.balance + row.balance,
    }),
    {
      incomeTotal: 0,
      expensesTotal: 0,
      subscriptionsTotal: 0,
      totalExpenses: 0,
      balance: 0,
    }
  )

  return (
    <section className="mx-auto mt-5 w-full max-w-5xl rounded-3xl border border-color3/15 bg-color5/85 p-5 shadow-[0_16px_28px_-24px_rgba(18,25,41,0.7)] backdrop-blur sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-black tracking-tight text-color3">
            Resumen de gastos por mes
          </h3>
          <p className="mt-1 text-sm text-color4">
            Incluye gastos variables y el bloque fijo de suscripciones
            mensuales.
          </p>
        </div>
        {sortedYears.length > 0 && (
          <label className="flex items-center gap-2 text-sm font-medium text-color3 sm:justify-end">
            <span>Filtrar por año:</span>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="rounded-lg border border-color3/15 bg-white/80 px-3 py-1.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
            >
              <option value="">Todos</option>
              {sortedYears.map((year) => (
                <option key={year} value={year.toString()}>
                  {year}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {rows.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-color3/20 bg-color5 px-4 py-3 text-sm text-color4">
          Aún no hay datos mensuales para mostrar.
        </p>
      ) : (
        <>
          <div className="mt-4 space-y-3 sm:hidden">
            {rows.map((row) => (
              <div
                key={row.month}
                className="rounded-xl border border-color3/10 bg-white/80 p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-base font-semibold text-color3">
                    {formatMonthLabel(row.month)}
                  </span>
                  <span
                    className={`text-base font-bold ${
                      row.balance >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {row.balance.toFixed(2)}€
                  </span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-color4">Ingresos</span>
                    <span className="font-medium text-color3">
                      {row.incomeTotal.toFixed(2)}€
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-color4">Gasto variable</span>
                    <span className="font-medium text-color3">
                      {row.expensesTotal.toFixed(2)}€
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-color4">Suscripciones</span>
                    <span className="font-medium text-color3">
                      {row.subscriptionsTotal.toFixed(2)}€
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-color3/10 pt-2">
                    <span className="font-semibold text-color3">
                      Total gastos
                    </span>
                    <span className="font-bold text-color3">
                      {row.totalExpenses.toFixed(2)}€
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <div className="rounded-xl border-2 border-color3/30 bg-color2/20 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-base font-bold text-color3">Total</span>
                <span
                  className={`text-base font-bold ${
                    totals.balance >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {totals.balance.toFixed(2)}€
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-color4">Ingresos</span>
                  <span className="font-bold text-color3">
                    {totals.incomeTotal.toFixed(2)}€
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-color4">Gasto variable</span>
                  <span className="font-bold text-color3">
                    {totals.expensesTotal.toFixed(2)}€
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-color4">Suscripciones</span>
                  <span className="font-bold text-color3">
                    {totals.subscriptionsTotal.toFixed(2)}€
                  </span>
                </div>
                <div className="flex justify-between border-t border-color3/30 pt-2">
                  <span className="font-bold text-color3">Total gastos</span>
                  <span className="font-bold text-color3">
                    {totals.totalExpenses.toFixed(2)}€
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden mt-4 overflow-hidden rounded-xl border border-color3/10 bg-white/80 sm:block">
            <table className="w-full text-sm text-color3">
              <thead className="bg-color2/30 text-xs uppercase tracking-wide text-color4">
                <tr>
                  <th className="px-3 py-2 text-left">Mes</th>
                  <th className="px-3 py-2 text-right">Ingresos</th>
                  <th className="px-3 py-2 text-right">Gasto variable</th>
                  <th className="px-3 py-2 text-right">Suscripciones</th>
                  <th className="px-3 py-2 text-right">Total gastos</th>
                  <th className="px-3 py-2 text-right">Balance</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.month} className="border-t border-color3/10">
                    <td className="px-3 py-2 capitalize">
                      {formatMonthLabel(row.month)}
                    </td>
                    <td className="px-3 py-2 text-right">
                      {row.incomeTotal.toFixed(2)}€
                    </td>
                    <td className="px-3 py-2 text-right">
                      {row.expensesTotal.toFixed(2)}€
                    </td>
                    <td className="px-3 py-2 text-right">
                      {row.subscriptionsTotal.toFixed(2)}€
                    </td>
                    <td className="px-3 py-2 text-right font-semibold">
                      {row.totalExpenses.toFixed(2)}€
                    </td>
                    <td className="px-3 py-2 text-right font-semibold">
                      {row.balance.toFixed(2)}€
                    </td>
                  </tr>
                ))}
                <tr className="border-t-2 border-color3/30 bg-color2/20 font-bold">
                  <td className="px-3 py-2">Total</td>
                  <td className="px-3 py-2 text-right">
                    {totals.incomeTotal.toFixed(2)}€
                  </td>
                  <td className="px-3 py-2 text-right">
                    {totals.expensesTotal.toFixed(2)}€
                  </td>
                  <td className="px-3 py-2 text-right">
                    {totals.subscriptionsTotal.toFixed(2)}€
                  </td>
                  <td className="px-3 py-2 text-right">
                    {totals.totalExpenses.toFixed(2)}€
                  </td>
                  <td className="px-3 py-2 text-right">
                    {totals.balance.toFixed(2)}€
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}
