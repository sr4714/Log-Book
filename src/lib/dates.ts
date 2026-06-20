import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  startOfWeek,
  endOfWeek,
  startOfYear,
  endOfYear,
  subDays,
  addMonths,
  subMonths,
} from 'date-fns'

export { format, subDays, addMonths, subMonths, startOfWeek, endOfWeek, startOfYear, endOfYear }

export const today = () => format(new Date(), 'yyyy-MM-dd')

export function formatDate(date: Date | string, fmt = 'yyyy-MM-dd'): string {
  const d = typeof date === 'string' ? new Date(date + 'T12:00:00') : date
  return format(d, fmt)
}

export function getMonthDays(year: number, month: number): Date[] {
  const start = startOfMonth(new Date(year, month))
  const end = endOfMonth(start)
  return eachDayOfInterval({ start, end })
}

/** Number of blank leading cells before day 1 (Sunday = 0). */
export function getMonthStartOffset(year: number, month: number): number {
  return getDay(startOfMonth(new Date(year, month)))
}

export function getMonthLabel(year: number, month: number): string {
  return format(new Date(year, month), 'MMMM yyyy')
}
