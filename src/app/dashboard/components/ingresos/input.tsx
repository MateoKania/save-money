import { useState } from 'react'

import { toISODate } from '../shared/date-utils'
import { type NewIncomePayload } from './types'

type IncomeInputProps = {
  onSubmitIncome: (payload: NewIncomePayload) => void
}

export function IncomeInput({ onSubmitIncome }: IncomeInputProps) {
  const [amount, setAmount] = useState<number | null>(null)
  const [date, setDate] = useState(() => toISODate(new Date()))

  function saveIncome() {
    const parsed = Number(amount)

    if (!parsed || parsed <= 0) {
      return
    }

    onSubmitIncome({ amount: parsed, date: new Date(date) })
    setAmount(null)
    setDate(toISODate(new Date()))
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        saveIncome()
      }}
      className="rounded-3xl border border-color3/15 bg-color5/85 p-5 shadow-[0_16px_28px_-24px_rgba(18,25,41,0.7)] backdrop-blur sm:p-6"
    >
      <h2 className="text-2xl font-black tracking-tight text-color3">
        Agregar ingreso
      </h2>
      <p className="mt-1 text-sm text-color4">
        Registra lo que entra cada día.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-medium text-color3">
          Cantidad
          <input
            type="number"
            min={0}
            step="0.01"
            value={amount ?? ''}
            onChange={(event) =>
              setAmount(event.target.value ? Number(event.target.value) : null)
            }
            className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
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
      </div>

      <button
        type="submit"
        className="mt-4 w-full rounded-xl bg-color3 px-5 py-2.5 text-sm font-semibold text-color5 transition hover:-translate-y-0.5 hover:bg-color1 hover:text-color3"
      >
        Agregar ingreso
      </button>
    </form>
  )
}
