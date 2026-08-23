import { useMemo, useState } from 'react'

import { formatDateDDMMYYYY } from '../shared/date-utils'
import { type Expense, type ExpenseType } from './types'

type ExpenseTableProps = {
  expenses: Expense[]
  onDeleteExpense: (expenseId: string) => void
}

export function ExpenseTable({ expenses, onDeleteExpense }: ExpenseTableProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState<ExpenseType | 'all'>('all')
  const [expandedMonths, setExpandedMonths] = useState<Set<string>>(new Set())

  const toggleMonth = (monthKey: string) => {
    setExpandedMonths((prev) => {
      const next = new Set(prev)
      if (next.has(monthKey)) {
        next.delete(monthKey)
      } else {
        next.add(monthKey)
      }
      return next
    })
  }

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      const matchesSearch =
        !searchTerm ||
        expense.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        expense.expense_type.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesType =
        typeFilter === 'all' || expense.expense_type === typeFilter
      return matchesSearch && matchesType
    })
  }, [expenses, searchTerm, typeFilter])

  const expensesByMonth = useMemo(() => {
    const grouped = new Map<string, Expense[]>()
    for (const expense of filteredExpenses) {
      const monthKey = `${expense.date.getFullYear()}-${String(
        expense.date.getMonth() + 1
      ).padStart(2, '0')}`
      if (!grouped.has(monthKey)) {
        grouped.set(monthKey, [])
      }
      grouped.get(monthKey)!.push(expense)
    }
    return grouped
  }, [filteredExpenses])

  const sortedMonths = [...expensesByMonth.keys()].sort((a, b) =>
    a < b ? 1 : -1
  )

  const formatMonthLabel = (monthKey: string) => {
    const [year, month] = monthKey.split('-').map(Number)
    return new Intl.DateTimeFormat('es-ES', {
      month: 'long',
      year: 'numeric',
    }).format(new Date(year, month - 1, 1))
  }

  const uniqueTypes = useMemo(() => {
    const types = new Set<ExpenseType>()
    for (const expense of expenses) {
      types.add(expense.expense_type)
    }
    return [...types]
  }, [expenses])

  return (
    <section className="w-full rounded-3xl border border-color3/15 bg-color5/85 p-5 shadow-[0_16px_28px_-24px_rgba(18,25,41,0.7)] backdrop-blur sm:p-6">
      <h3 className="text-xl font-black tracking-tight text-color3">
        Historial de gastos
      </h3>
      <p className="mt-1 text-sm text-color4">
        Busca, filtra y explora todos tus gastos registrados.
      </p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Buscar por descripción o tipo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-color3/15 bg-white/80 px-4 py-2.5 text-sm text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as ExpenseType | 'all')}
          className="rounded-xl border border-color3/15 bg-white/80 px-4 py-2.5 text-sm text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
        >
          <option value="all">Todos los tipos</option>
          {uniqueTypes.map((type) => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {filteredExpenses.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-color3/20 bg-color5 px-4 py-3 text-sm text-color4">
          {expenses.length === 0
            ? 'Aún no hay gastos cargados.'
            : 'No se encontraron gastos con los filtros actuales.'}
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {sortedMonths.map((monthKey) => {
            const monthExpenses = expensesByMonth.get(monthKey)!
            const monthTotal = monthExpenses.reduce(
              (sum, e) => sum + e.amount,
              0
            )
            const isExpanded = expandedMonths.has(monthKey)

            return (
              <div
                key={monthKey}
                className="overflow-hidden rounded-xl border border-color3/10 bg-white/80"
              >
                <button
                  type="button"
                  onClick={() => toggleMonth(monthKey)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-color2/10"
                >
                  <div>
                    <span className="text-sm font-semibold text-color3">
                      {formatMonthLabel(monthKey)}
                    </span>
                    <span className="ml-3 text-sm text-color4">
                      ({monthExpenses.length} gastos)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-color3">
                      {monthTotal.toFixed(2)}€
                    </span>
                    <svg
                      className={`h-5 w-5 text-color4 transition-transform ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>
                {isExpanded && (
                  <div className="border-t border-color3/10">
                    <table className="w-full text-sm text-color3">
                      <thead className="bg-color2/20 text-xs uppercase tracking-wide text-color4">
                        <tr>
                          <th className="px-4 py-2 text-left">Fecha</th>
                          <th className="px-4 py-2 text-left">Tipo</th>
                          <th className="px-4 py-2 text-left">Descripción</th>
                          <th className="px-4 py-2 text-right">Importe</th>
                          <th className="px-4 py-2 text-center">Acción</th>
                        </tr>
                      </thead>
                      <tbody>
                        {monthExpenses.map((expense) => (
                          <tr
                            key={expense.id}
                            className="border-t border-color3/10 hover:bg-color2/5"
                          >
                            <td className="px-4 py-2">
                              {formatDateDDMMYYYY(expense.date)}
                            </td>
                            <td className="px-4 py-2 capitalize">
                              {expense.expense_type}
                            </td>
                            <td className="px-4 py-2">
                              {expense.description || '-'}
                            </td>
                            <td className="px-4 py-2 text-right font-semibold">
                              {expense.amount.toFixed(2)}€
                            </td>
                            <td className="px-4 py-2 text-center">
                              <button
                                type="button"
                                onClick={() => onDeleteExpense(expense.id)}
                                className="rounded-lg border border-red-200 px-2 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                              >
                                Eliminar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
