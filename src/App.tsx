import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import BottomNav from '@/components/layout/BottomNav'
import TodayScreen from '@/screens/TodayScreen'
import CalendarScreen from '@/screens/CalendarScreen'
import StatsScreen from '@/screens/StatsScreen'
import SettingsScreen from '@/screens/SettingsScreen'
import { checkAndFirePendingNotification } from '@/lib/notifications'

export default function App() {
  useEffect(() => {
    checkAndFirePendingNotification()
  }, [])

  return (
    <div className="max-w-lg mx-auto relative min-h-dvh bg-sys-gray6">
      <Routes>
        <Route path="/" element={<TodayScreen />} />
        <Route path="/calendar" element={<CalendarScreen />} />
        <Route path="/stats" element={<StatsScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
      </Routes>
      <BottomNav />
    </div>
  )
}
