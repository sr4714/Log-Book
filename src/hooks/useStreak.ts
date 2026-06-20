import { subDays, format } from 'date-fns'
import type { Entry, Habit } from '@/db/types'

function isCompleted(entry: Entry, habit: Habit): boolean {
  return habit.type === 'binary' ? entry.value === 1 : entry.value >= habit.goal
}

export function computeCurrentStreak(
  habit: Habit,
  entries: Entry[],
  today: string
): number {
  const completedDates = new Set(
    entries.filter((e) => isCompleted(e, habit)).map((e) => e.date)
  )

  let streak = 0
  let d = new Date(today + 'T12:00:00')

  // Don't penalise if today hasn't been logged yet
  if (!completedDates.has(today)) {
    d = subDays(d, 1)
  }

  while (completedDates.has(format(d, 'yyyy-MM-dd'))) {
    streak++
    d = subDays(d, 1)
  }

  return streak
}

export function computeBestStreak(habit: Habit, entries: Entry[]): number {
  const completedDates = new Set(
    entries.filter((e) => isCompleted(e, habit)).map((e) => e.date)
  )
  if (completedDates.size === 0) return 0

  const sorted = [...completedDates].sort()
  let best = 1
  let current = 1

  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1] + 'T12:00:00')
    const curr = new Date(sorted[i] + 'T12:00:00')
    const diffDays = Math.round(
      (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
    )
    if (diffDays === 1) {
      current++
      best = Math.max(best, current)
    } else {
      current = 1
    }
  }

  return best
}
