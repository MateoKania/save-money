import { useState } from 'react'

type InputProps = {
  guardarCantidad: (cantidad: number) => void
}

export function Input({ guardarCantidad }: InputProps) {
  const [cantidad, setCantidad] = useState<number | null>(null)

  function guardarGasto() {
    const comprobarCantidad = Number(cantidad)

    if (!comprobarCantidad || comprobarCantidad <= 0) {
      return
    }

    guardarCantidad(comprobarCantidad)
    setCantidad(null)
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        guardarGasto()
      }}
      className="w-full rounded-3xl border border-stone-300/80 bg-[#fffdf8] p-5 shadow-[0_24px_50px_-34px_rgba(89,65,37,0.55)] sm:p-6"
    >
      <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-stone-800">
        Agregar gasto
      </h2>
      <p className="mt-1 text-sm text-stone-600">
        Añade un importe y quedará guardado en la lista de hoy.
      </p>

      <div className="mt-4 flex w-full flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex-1 text-sm font-medium text-stone-700">
          Cantidad
          <input
            className="mt-1 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-stone-900 outline-none transition focus:border-amber-500"
            type="number"
            min={0}
            step="0.01"
            value={cantidad ?? ''}
            onChange={(event) =>
              setCantidad(
                event.target.value ? Number(event.target.value) : null
              )
            }
            placeholder="0.00"
          />
        </label>

        <button
          type="submit"
          className="w-full cursor-pointer rounded-xl bg-stone-800 px-5 py-2.5 text-sm font-semibold text-stone-50 transition hover:bg-stone-700 active:scale-[0.99] sm:w-auto"
        >
          Agregar
        </button>
      </div>
    </form>
  )
}

type TablaGastosProps = {
  datos: string[]
}

export function TablaGastos({ datos }: TablaGastosProps) {
  return (
    <section className="w-full rounded-3xl border border-stone-300/80 bg-[#fffdf8] p-5 shadow-[0_24px_50px_-34px_rgba(89,65,37,0.55)] sm:p-6">
      <h3 className="font-serif text-xl font-semibold tracking-tight text-stone-800">
        Gastos registrados
      </h3>
      <p className="mt-1 text-sm text-stone-600">
        Historial rápido para validar lo que ya añadiste.
      </p>

      {datos.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-stone-300 bg-stone-50 px-4 py-3 text-sm text-stone-500">
          Aún no hay gastos cargados.
        </p>
      ) : (
        <ul className="mt-4 space-y-2">
          {datos.map((dato, index) => (
            <li
              key={`${dato}-${index}`}
              className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-700"
            >
              {dato}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

type Gasto = {
  id: string
  cantidad: number
  date: Date
}

export function GastosPanel() {
  const [gastos, setGastos] = useState<Gasto[]>([])

  const handleAddCantidad = (cantidad: number) => {
    const nuevoGasto: Gasto = {
      id: crypto.randomUUID(),
      cantidad,
      date: new Date(),
    }

    setGastos((prev) => [...prev, nuevoGasto])
  }

  const datos = gastos.map(
    (gasto) => `${gasto.cantidad}€ · ${gasto.date.toLocaleDateString()}`
  )

  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5 lg:grid-cols-[1fr_1.1fr] lg:items-start">
      <Input guardarCantidad={handleAddCantidad} />
      <TablaGastos datos={datos} />
    </div>
  )
}
