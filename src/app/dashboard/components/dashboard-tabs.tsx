type DashboardTab = 'expenses' | 'income' | 'monthly' | 'history'

type DashboardTabsProps = {
  value: DashboardTab
  onChange: (value: DashboardTab) => void
}

export function DashboardTabs({ value, onChange }: DashboardTabsProps) {
  return (
    <div className="mx-auto mb-5 flex w-full max-w-5xl gap-2 rounded-2xl border border-color3/15 bg-color5/80 p-2 shadow-[0_10px_24px_-18px_rgba(18,25,41,0.55)] backdrop-blur">
      <button
        type="button"
        onClick={() => onChange('expenses')}
        className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition ${
          value === 'expenses'
            ? 'bg-color3 text-color5 shadow-[0_6px_18px_-10px_rgba(18,25,41,0.7)]'
            : 'bg-color5/70 text-color4 hover:bg-color2/30 hover:text-color3'
        }`}
      >
        Gastos
      </button>
      <button
        type="button"
        onClick={() => onChange('income')}
        className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition ${
          value === 'income'
            ? 'bg-color3 text-color5 shadow-[0_6px_18px_-10px_rgba(18,25,41,0.7)]'
            : 'bg-color5/70 text-color4 hover:bg-color2/30 hover:text-color3'
        }`}
      >
        Ingresos
      </button>
      <button
        type="button"
        onClick={() => onChange('monthly')}
        className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition ${
          value === 'monthly'
            ? 'bg-color3 text-color5 shadow-[0_6px_18px_-10px_rgba(18,25,41,0.7)]'
            : 'bg-color5/70 text-color4 hover:bg-color2/30 hover:text-color3'
        }`}
      >
        Datos por mes
      </button>
      <button
        type="button"
        onClick={() => onChange('history')}
        className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition ${
          value === 'history'
            ? 'bg-color3 text-color5 shadow-[0_6px_18px_-10px_rgba(18,25,41,0.7)]'
            : 'bg-color5/70 text-color4 hover:bg-color2/30 hover:text-color3'
        }`}
      >
        Historial gastos
      </button>
    </div>
  )
}
