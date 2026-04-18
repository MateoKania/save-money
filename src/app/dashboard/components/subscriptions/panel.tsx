import { useState } from 'react'

import {
  type MonthlySubscription,
  type NewMonthlySubscriptionPayload,
} from './types'

type MonthlySubscriptionsPanelProps = {
  subscriptions: MonthlySubscription[]
  onAddSubscription: (payload: NewMonthlySubscriptionPayload) => void
  onDeleteSubscription: (subscriptionId: string) => void
}

export function MonthlySubscriptionsPanel({
  subscriptions,
  onAddSubscription,
  onDeleteSubscription,
}: MonthlySubscriptionsPanelProps) {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState<number | null>(null)

  function saveSubscription() {
    const parsedAmount = Number(amount)
    const parsedName = name.trim()

    if (!parsedName || !parsedAmount || parsedAmount <= 0) {
      return
    }

    onAddSubscription({
      name: parsedName,
      amount: parsedAmount,
    })

    setName('')
    setAmount(null)
  }

  const monthlySubscriptionsTotal = subscriptions.reduce(
    (sum, subscription) => sum + subscription.amount,
    0
  )

  return (
    <section className="w-full rounded-3xl border border-color3/15 bg-color5/85 p-5 shadow-[0_16px_28px_-24px_rgba(18,25,41,0.7)] backdrop-blur sm:p-6">
      <h3 className="text-xl font-black tracking-tight text-color3">
        Suscripciones mensuales
      </h3>
      <p className="mt-1 text-sm text-color4">
        Añade pagos fijos como alquiler, luz, internet o plataformas.
      </p>

      <form
        className="mt-4 grid gap-3 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault()
          saveSubscription()
        }}
      >
        <label className="text-sm font-medium text-color3">
          Nombre
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ej: Alquiler"
            className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
          />
        </label>

        <label className="text-sm font-medium text-color3">
          Importe mensual
          <input
            type="number"
            min={0}
            step="0.01"
            value={amount ?? ''}
            onChange={(event) =>
              setAmount(event.target.value ? Number(event.target.value) : null)
            }
            placeholder="0.00"
            className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
          />
        </label>

        <button
          type="submit"
          className="sm:col-span-2 w-full cursor-pointer rounded-xl bg-color3 px-5 py-2.5 text-sm font-semibold text-color5 transition hover:-translate-y-0.5 hover:bg-color1 hover:text-color3 active:scale-[0.99]"
        >
          Agregar suscripción
        </button>
      </form>

      <div className="mt-4 rounded-xl border border-color3/10 bg-white/80 p-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-color4">
          Total mensual fijo
        </p>
        <p className="mt-1 text-xl font-black text-color3">
          {monthlySubscriptionsTotal.toFixed(2)}€
        </p>
      </div>

      {subscriptions.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-color3/20 bg-color5 px-4 py-3 text-sm text-color4">
          Aún no hay suscripciones cargadas.
        </p>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl border border-color3/10 bg-white/80">
          <table className="w-full text-sm text-color3">
            <thead className="bg-color2/30 text-xs uppercase tracking-wide text-color4">
              <tr>
                <th className="px-3 py-2 text-left">Suscripción</th>
                <th className="px-3 py-2 text-right">Importe</th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((subscription) => (
                <tr key={subscription.id} className="border-t border-color3/10">
                  <td className="px-3 py-2">{subscription.name}</td>
                  <td className="px-3 py-2">
                    <div className="flex items-center justify-end gap-2">
                      <span className="font-semibold">
                        {subscription.amount.toFixed(2)}€
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteSubscription(subscription.id)}
                        className="rounded-lg border border-red-200 px-2 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                      >
                        Eliminar
                      </button>
                    </div>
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
