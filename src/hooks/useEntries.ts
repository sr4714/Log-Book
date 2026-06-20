import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db'
import type { Entry } from '@/db/types'

export function useEntriesForDate(date: string) {
  return (
    useLiveQuery(() => db.entries.where('date').equals(date).toArray(), [date]) ??
    []
  )
}

export function useEntriesForRange(
  habitId: number | null,
  startDate: string,
  endDate: string
): Entry[] {
  return (
    useLiveQuery(
      (): Promise<Entry[]> => {
        if (habitId === null) return Promise.resolve([])
        return db.entries
          .where('[habitId+date]')
          .between([habitId, startDate], [habitId, endDate], true, true)
          .toArray()
      },
      [habitId, startDate, endDate]
    ) ?? []
  )
}

export async function logEntry(habitId: number, date: string, value: number) {
  const existing = await db.entries
    .where('[habitId+date]')
    .equals([habitId, date])
    .first()

  if (existing?.id !== undefined) {
    await db.entries.update(existing.id, { value, loggedAt: Date.now() })
  } else {
    await db.entries.add({ habitId, date, value, loggedAt: Date.now() })
  }
}
