export type HabitType = 'binary' | 'quantity'

export interface Habit {
  id?: number
  name: string
  type: HabitType
  goal: number        // 1 for binary; target count for quantity
  color: string       // CSS hex e.g. '#007AFF'
  emoji: string       // single emoji character
  createdAt: string   // YYYY-MM-DD
  archivedAt: string  // '' for active; ISO date when archived
  sortOrder: number
}

export interface Entry {
  id?: number
  habitId: number
  date: string        // YYYY-MM-DD — canonical day key
  value: number       // 0|1 for binary; actual count for quantity
  loggedAt: number    // Date.now() timestamp
}

export interface AppSettings {
  notificationEnabled: boolean
  notificationTime: string  // 'HH:MM' 24-hour
  theme: 'light' | 'dark' | 'system'
}
