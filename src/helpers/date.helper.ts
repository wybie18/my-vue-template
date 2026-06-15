/**
 * Format an ISO date string (or null) to a human-readable date string.
 * e.g. "2024-01-15" → "Jan 15, 2024"
 */
export function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return '—'
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

/**
 * Format an ISO datetime string to a human-readable date + time string.
 */
export function formatDateTime(dateStr: string | null | undefined): string {
  if (!dateStr) return '—'
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return dateStr
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * Get today's date as an ISO string (YYYY-MM-DD).
 */
export function todayString(): string {
  return new Date().toISOString().slice(0, 10)
}
