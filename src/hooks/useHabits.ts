import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db'
import type { Habit } from '@/db/types'

export function useHabits() {
  const habits = useLiveQuery(
    () =>
      db.habits
        .where('archivedAt')
        .equals('')
        .toArray()
        .then((h) => h.sort((a, b) => a.sortOrder - b.sortOrder)),
    []
  )

  const addHabit = (habit: Omit<Habit, 'id'>) => db.habits.add(habit)

  const updateHabit = (id: number, changes: Partial<Habit>) =>
    db.habits.update(id, changes)

  const archiveHabit = (id: number) =>
    db.habits.update(id, {
      archivedAt: new Date().toISOString().slice(0, 10),
    })

  const deleteHabit = async (id: number) => {
    await db.entries.where('habitId').equals(id).delete()
    await db.habits.delete(id)
  }

  return {
    habits: habits ?? [],
    addHabit,
    updateHabit,
    archiveHabit,
    deleteHabit,
  }
}
