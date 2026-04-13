type DashboardSummaryProps = {
  monthlyExpenses: number
  monthlyIncome: number
  monthlyBalance: number
}

export function DashboardSummary({
  monthlyExpenses,
  monthlyIncome,
  monthlyBalance,
}: DashboardSummaryProps) {
  return (
    <div className="mx-auto mb-5 mt-5 grid w-full max-w-5xl gap-3 sm:grid-cols-3">
      <article className="rounded-2xl border border-color3/15 bg-color5/85 p-4 shadow-[0_10px_24px_-18px_rgba(18,25,41,0.55)]">
        <p className="text-xs font-semibold uppercase tracking-wide text-color4">
          Ingresos mes
        </p>
        <p className="mt-1 text-2xl font-black text-color3">
          {monthlyIncome.toFixed(2)}€
        </p>
      </article>

      <article className="rounded-2xl border border-color3/15 bg-color5/85 p-4 shadow-[0_10px_24px_-18px_rgba(18,25,41,0.55)]">
        <p className="text-xs font-semibold uppercase tracking-wide text-color4">
          Gastos mes
        </p>
        <p className="mt-1 text-2xl font-black text-color3">
          {monthlyExpenses.toFixed(2)}€
        </p>
      </article>

      <article className="rounded-2xl border border-color1/60 bg-gradient-to-br from-color1/15 to-color2/20 p-4 shadow-[0_12px_26px_-18px_rgba(18,25,41,0.55)]">
        <p className="text-xs font-semibold uppercase tracking-wide text-color3/80">
          Balance mes
        </p>
        <p className="mt-1 text-2xl font-black text-color3">
          {monthlyBalance.toFixed(2)}€
        </p>
      </article>
    </div>
  )
}
