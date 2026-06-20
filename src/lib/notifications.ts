const NOTIF_TIME_KEY = 'habit-notif-time'
const NOTIF_FIRED_KEY = 'habit-notif-last-fired'

export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) return false
  const result = await Notification.requestPermission()
  return result === 'granted'
}

export function showHabitReminder() {
  if (Notification.permission !== 'granted') return
  new Notification('Time to log your habits', {
    body: "Don't break the chain — check in now.",
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    tag: 'habit-reminder',
  })
}

export function storeNotificationSchedule(timeHHMM: string) {
  localStorage.setItem(NOTIF_TIME_KEY, timeHHMM)
}

/**
 * Called on every app open. Fires a notification if the user's chosen
 * reminder time has passed today and hasn't already fired today.
 * Best-effort only — requires the app to be opened; no background delivery.
 */
export function checkAndFirePendingNotification() {
  if (Notification.permission !== 'granted') return
  const timeStr = localStorage.getItem(NOTIF_TIME_KEY)
  if (!timeStr) return

  const [h, m] = timeStr.split(':').map(Number)
  const now = new Date()
  const target = new Date(now)
  target.setHours(h, m, 0, 0)

  const todayStr = now.toISOString().slice(0, 10)
  const lastFired = localStorage.getItem(NOTIF_FIRED_KEY)

  if (now >= target && lastFired !== todayStr) {
    showHabitReminder()
    localStorage.setItem(NOTIF_FIRED_KEY, todayStr)
  }
}
