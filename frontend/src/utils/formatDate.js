export function formatMonthYear(iso) {
  if (!iso) return ''
  const date = new Date(iso)
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}
