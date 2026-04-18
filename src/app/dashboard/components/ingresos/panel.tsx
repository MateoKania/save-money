import { IncomeInput } from './input'
import { IncomeTable } from './tabla'
import { type Income, type NewIncomePayload } from './types'

type IncomesPanelProps = {
  incomes: Income[]
  onAddIncome: (payload: NewIncomePayload) => void
  onDeleteIncome: (incomeId: string) => void
}

export function IncomesPanel({
  incomes,
  onAddIncome,
  onDeleteIncome,
}: IncomesPanelProps) {
  return (
    <div className="mx-auto grid w-full max-w-5xl gap-5 lg:grid-cols-[1fr_1.1fr] lg:items-start">
      <IncomeInput onSubmitIncome={onAddIncome} />
      <IncomeTable incomes={incomes} onDeleteIncome={onDeleteIncome} />
    </div>
  )
}
