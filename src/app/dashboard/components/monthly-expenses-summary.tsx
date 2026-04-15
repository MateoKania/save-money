import { type Expense } from './gastos/types'
import { type Income } from './ingresos/types'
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
  const expensesByMonth = new Map<string, number>()
  const incomeByMonth = new Map<string, number>()
  const months = new Set<string>()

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
    .sort((a, b) => (a.month < b.month ? 1 : -1))

  return (
    <section className="mx-auto mt-5 w-full max-w-5xl rounded-3xl border border-color3/15 bg-color5/85 p-5 shadow-[0_16px_28px_-24px_rgba(18,25,41,0.7)] backdrop-blur sm:p-6">
      <h3 className="text-xl font-black tracking-tight text-color3">
        Resumen de gastos por mes
      </h3>
      <p className="mt-1 text-sm text-color4">
        Incluye gastos variables y el bloque fijo de suscripciones mensuales.
      </p>

      {rows.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-color3/20 bg-color5 px-4 py-3 text-sm text-color4">
          Aún no hay datos mensuales para mostrar.
        </p>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl border border-color3/10 bg-white/80">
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
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
