import { useLiveQuery } from 'dexie-react-hooks'
import { subDays, format } from 'date-fns'
import { db } from '@/db'

export interface MissedEntry {
  date: string
  habitName: string
}

export function useMissedDays(): MissedEntry[] {
  const today = format(new Date(), 'yyyy-MM-dd')
  const weekAgo = format(subDays(new Date(), 7), 'yyyy-MM-dd')

  return (
    useLiveQuery(async () => {
      const habits = await db.habits.where('archivedAt').equals('').toArray()
      const entries = await db.entries
        .where('date')
        .between(weekAgo, today, true, false) // excludes today
        .toArray()

      const missed: MissedEntry[] = []
      for (let i = 1; i <= 6; i++) {
        const d = format(subDays(new Date(), i), 'yyyy-MM-dd')
        for (const habit of habits) {
          const entry = entries.find(
            (e) => e.habitId === habit.id && e.date === d
          )
          const completed =
            entry &&
            (habit.type === 'binary'
              ? entry.value === 1
              : entry.value >= habit.goal)
          if (!completed) missed.push({ date: d, habitName: habit.name })
        }
      }
      return missed
    }, [today]) ?? []
  )
}
