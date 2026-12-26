import type { Timestamp } from 'firebase/firestore'
import type { PortalRole, TimePeriod } from './types'

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

const amountFormatter = new Intl.NumberFormat('en', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function isPortalRole(role: unknown): role is PortalRole {
  return role === 'admin' || role === 'master'
}

export function formatDate(timestamp: Timestamp | null | undefined) {
  return timestamp ? dateFormatter.format(timestamp.toDate()) : '—'
}

export function formatAmount(amount: number | null | undefined) {
  return amount === null || amount === undefined ? '—' : amountFormatter.format(amount)
}

export function matchesPeriod(timestamp: Timestamp | null, period: TimePeriod) {
  if (period === 'all') return true
  if (!timestamp) return false

  const date = timestamp.toDate()
  const now = new Date()
  if (period === 'today') {
    return date.getFullYear() === now.getFullYear()
      && date.getMonth() === now.getMonth()
      && date.getDate() === now.getDate()
  }
  return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth()
}

export function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
}

export async function waitForMinimumDuration(startedAt: number, duration: number) {
  const remaining = Math.max(0, duration - (Date.now() - startedAt))
  if (remaining) await new Promise<void>((resolve) => setTimeout(resolve, remaining))
}
