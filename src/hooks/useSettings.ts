import { useState, useCallback } from 'react'
import type { AppSettings } from '@/db/types'

const SETTINGS_KEY = 'habit-tracker-settings'

const defaults: AppSettings = {
  notificationEnabled: false,
  notificationTime: '20:00',
  theme: 'system',
}

export function useSettings() {
  const [settings, setSettingsState] = useState<AppSettings>(() => {
    const raw = localStorage.getItem(SETTINGS_KEY)
    return raw ? { ...defaults, ...(JSON.parse(raw) as Partial<AppSettings>) } : defaults
  })

  const setSettings = useCallback((updates: Partial<AppSettings>) => {
    setSettingsState((prev) => {
      const next = { ...prev, ...updates }
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  return { settings, setSettings }
}
