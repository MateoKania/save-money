export type Income = {
  id: string
  amount: number
  date: Date
  created_at: Date
}

export type NewIncomePayload = {
  amount: number
  date: Date
}
