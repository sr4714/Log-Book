import { requestNotificationPermission, storeNotificationSchedule } from '@/lib/notifications'
import type { AppSettings } from '@/db/types'

interface Props {
  settings: AppSettings
  onUpdate: (changes: Partial<AppSettings>) => void
}

export default function NotificationTimePicker({ settings, onUpdate }: Props) {
  async function handleToggle(enabled: boolean) {
    if (enabled) {
      const granted = await requestNotificationPermission()
      if (!granted) {
        alert('Please allow notifications in your browser settings to enable reminders.')
        return
      }
    }
    onUpdate({ notificationEnabled: enabled })
    if (enabled) storeNotificationSchedule(settings.notificationTime)
  }

  function handleTimeChange(time: string) {
    onUpdate({ notificationTime: time })
    if (settings.notificationEnabled) storeNotificationSchedule(time)
  }

  return (
    <div className="bg-white rounded-ios shadow-ios-card mx-4 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
        <div>
          <p className="text-sm font-medium text-gray-900">Daily Reminder</p>
          <p className="text-xs text-sys-gray mt-0.5">Fires when you open the app near this time</p>
        </div>
        {/* Simple toggle */}
        <button
          onClick={() => handleToggle(!settings.notificationEnabled)}
          className="relative w-12 h-7 rounded-full transition-colors duration-200"
          style={{
            backgroundColor: settings.notificationEnabled ? '#15484C' : '#D1D1D6',
          }}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform duration-200 ${
              settings.notificationEnabled ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {settings.notificationEnabled && (
        <div className="flex items-center justify-between px-4 py-3.5">
          <p className="text-sm font-medium text-gray-900">Reminder Time</p>
          <input
            type="time"
            value={settings.notificationTime}
            onChange={(e) => handleTimeChange(e.target.value)}
            className="text-sm text-primary font-medium border-none outline-none bg-transparent"
          />
        </div>
      )}
    </div>
  )
}
