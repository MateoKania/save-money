export function toISODate(date: Date) {
  return date.toISOString().slice(0, 10)
}

export function isSameYearMonth(date: Date, ref: Date) {
  return (
    date.getFullYear() === ref.getFullYear() &&
    date.getMonth() === ref.getMonth()
  )
}

export function formatDateDDMMYYYY(date: Date) {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}
