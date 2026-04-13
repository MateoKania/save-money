import { formatDateDDMMYYYY } from '../shared/date-utils'
import { type Income } from './types'

type IncomeTableProps = {
  incomes: Income[]
}

export function IncomeTable({ incomes }: IncomeTableProps) {
  return (
    <section className="rounded-3xl border border-color3/15 bg-color5/85 p-5 shadow-[0_16px_28px_-24px_rgba(18,25,41,0.7)] backdrop-blur sm:p-6">
      <h3 className="text-xl font-black tracking-tight text-color3">
        Ingresos registrados
      </h3>

      {incomes.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-color3/20 bg-color5 px-4 py-3 text-sm text-color4">
          Aún no hay ingresos cargados.
        </p>
      ) : (
        <ul className="mt-4 space-y-2">
          {incomes.map((income) => (
            <li
              key={income.id}
              className="rounded-xl border border-color3/10 bg-white/80 px-3 py-2 text-sm text-color3"
            >
              <p className="font-semibold">{income.amount.toFixed(2)}€</p>
              <p>Fecha: {formatDateDDMMYYYY(income.date)}</p>
              <p className="text-xs text-color4">
                Creado: {income.created_at.toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
