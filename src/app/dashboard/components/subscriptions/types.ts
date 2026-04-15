export type MonthlySubscription = {
  id: string
  name: string
  amount: number
  created_at: Date
}

export type NewMonthlySubscriptionPayload = {
  name: string
  amount: number
}
