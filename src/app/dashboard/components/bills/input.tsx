import { useState } from 'react'

import { toISODate } from '../shared/date-utils'
import { EXPENSE_OPTIONS } from './constants'
import { type ExpenseType, type NewExpensePayload } from './types'

type InputProps = {
  onSubmitExpense: (payload: NewExpensePayload) => void
}

export function ExpenseInput({ onSubmitExpense }: InputProps) {
  const [amount, setAmount] = useState<number | null>(null)
  const [date, setDate] = useState(() => toISODate(new Date()))
  const [description, setDescription] = useState('')
  const [expenseType, setExpenseType] = useState<ExpenseType>('other')

  function saveExpense() {
    const parsedAmount = Number(amount)

    if (!parsedAmount || parsedAmount <= 0) {
      return
    }

    onSubmitExpense({
      amount: parsedAmount,
      date: new Date(date),
      description: description.trim() || undefined,
      expense_type: expenseType,
    })
    setAmount(null)
    setDescription('')
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        saveExpense()
      }}
      className="w-full rounded-3xl border border-color3/15 bg-color5/85 p-5 shadow-[0_16px_28px_-24px_rgba(18,25,41,0.7)] backdrop-blur sm:p-6"
    >
      <h2 className="mt-3 text-2xl font-black tracking-tight text-color3">
        Agregar gasto
      </h2>
      <p className="mt-1 text-sm text-color4">
        Añade un importe y quedará guardado en la lista de hoy.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-medium text-color3">
          Cantidad
          <input
            className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
            type="number"
            min={0}
            step="0.01"
            value={amount ?? ''}
            onChange={(event) =>
              setAmount(event.target.value ? Number(event.target.value) : null)
            }
            placeholder="0.00"
          />
        </label>

        <label className="text-sm font-medium text-color3">
          Fecha
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
          />
        </label>

        <label className="text-sm font-medium text-color3">
          Tipo de gasto
          <select
            value={expenseType}
            onChange={(event) =>
              setExpenseType(event.target.value as ExpenseType)
            }
            className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
          >
            {EXPENSE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium text-color3">
          Descripción (opcional)
          <input
            type="text"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
            placeholder="Ej: peaje, compra, transporte..."
          />
        </label>
      </div>

      <div className="mt-4">
        <button
          type="submit"
          className="w-full cursor-pointer rounded-xl bg-color3 px-5 py-2.5 text-sm font-semibold text-color5 transition hover:-translate-y-0.5 hover:bg-color1 hover:text-color3 active:scale-[0.99]"
        >
          Agregar
        </button>
      </div>
    </form>
  )
}
