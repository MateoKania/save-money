import { useMemo, useState } from 'react'

import { formatDateDDMMYYYY } from '../shared/date-utils'
import { type Expense } from './types'

type ExpenseTableProps = {
  expenses: Expense[]
  onDeleteExpense: (expenseId: string) => void
}

export function ExpenseTable({ expenses, onDeleteExpense }: ExpenseTableProps) {
  const [selectedDate, setSelectedDate] = useState('')

  const expensesByDay = expenses.reduce<Record<string, number>>(
    (acc, expense) => {
      const key = expense.date.toISOString().slice(0, 10)
      acc[key] = (acc[key] ?? 0) + expense.amount
      return acc
    },
    {}
  )

  const days = Object.entries(expensesByDay).sort(([a], [b]) =>
    a < b ? 1 : -1
  )

  const selectedDayExpenses = useMemo(() => {
    if (!selectedDate) {
      return []
    }

    return expenses.filter(
      (expense) => expense.date.toISOString().slice(0, 10) === selectedDate
    )
  }, [expenses, selectedDate])

  const selectedDayTotal = selectedDayExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  )

  return (
    <section className="w-full rounded-3xl border border-color3/15 bg-color5/85 p-5 shadow-[0_16px_28px_-24px_rgba(18,25,41,0.7)] backdrop-blur sm:p-6">
      <h3 className="text-xl font-black tracking-tight text-color3">
        Gastos registrados
      </h3>
      <p className="mt-1 text-sm text-color4">
        Historial rápido para validar lo que ya añadiste.
      </p>

      {days.length > 0 ? (
        <div className="mt-4 rounded-xl border border-color3/10 bg-white/80 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-color4">
            Gasto por día
          </p>
          <ul className="mt-2 space-y-1 text-sm text-color3">
            {days.map(([day, total]) => (
              <li key={day} className="flex items-center justify-between">
                <span>{formatDateDDMMYYYY(new Date(day))}</span>
                <span className="font-semibold">{total.toFixed(2)}€</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-4 rounded-xl border border-color3/10 bg-white/80 p-3">
        <label className="text-sm font-medium text-color3">
          Ver gasto de un día concreto
          <input
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
            className="mt-1 w-full rounded-xl border border-color3/15 bg-color5 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
          />
        </label>

        {selectedDate ? (
          <div className="mt-3 rounded-lg border border-color3/15 bg-color5 p-3">
            <p className="text-sm text-color3">
              Total del día: <strong>{selectedDayTotal.toFixed(2)}€</strong>
            </p>
            {selectedDayExpenses.length === 0 ? (
              <p className="mt-1 text-sm text-color4">No hay gastos ese día.</p>
            ) : (
              <ul className="mt-2 space-y-1 text-sm text-color3">
                {selectedDayExpenses.map((expense) => (
                  <li
                    key={`day-${expense.id}`}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <span className="uppercase text-xs text-color4">
                        {expense.expense_type}
                      </span>
                      <p className="font-semibold">
                        {expense.amount.toFixed(2)}€
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteExpense(expense.id)}
                      className="rounded-lg border border-red-200 px-2 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                    >
                      Eliminar
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : null}
      </div>

      {expenses.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-color3/20 bg-color5 px-4 py-3 text-sm text-color4">
          Aún no hay gastos cargados.
        </p>
      ) : (
        <ul className="mt-4 space-y-2">
          {expenses.map((expense) => (
            <li
              key={expense.id}
              className="rounded-xl border border-color3/10 bg-white/80 px-3 py-2 text-sm text-color3"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold text-color3">
                  {expense.amount.toFixed(2)}€
                </p>
                <button
                  type="button"
                  onClick={() => onDeleteExpense(expense.id)}
                  className="rounded-lg border border-red-200 px-2 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                >
                  Eliminar
                </button>
              </div>
              <p className="text-xs uppercase tracking-wide text-color4">
                {expense.expense_type}
              </p>
              <p>Fecha: {formatDateDDMMYYYY(expense.date)}</p>
              {expense.description ? <p>{expense.description}</p> : null}
              <p className="text-xs text-color4">
                Creado: {expense.created_at.toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
