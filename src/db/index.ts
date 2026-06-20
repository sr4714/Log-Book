import Dexie, { type Table } from 'dexie'
import type { Habit, Entry } from './types'

class HabitDatabase extends Dexie {
  habits!: Table<Habit>
  entries!: Table<Entry>

  constructor() {
    super('habit-tracker-db')

    this.version(1).stores({
      habits:  '++id, name, archivedAt, createdAt, sortOrder',
      // compound index [habitId+date] is the hot query path
      entries: '++id, habitId, date, [habitId+date]',
    })
  }
}

export const db = new HabitDatabase()
