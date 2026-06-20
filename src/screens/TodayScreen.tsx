import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import AppHeader from '@/components/layout/AppHeader'
import HabitRow from '@/components/today/HabitRow'
import MotivationalBanner from '@/components/today/MotivationalBanner'
import MissedDaysBanner from '@/components/today/MissedDaysBanner'
import EmptyState from '@/components/shared/EmptyState'
import { useHabits } from '@/hooks/useHabits'
import { useEntriesForDate, logEntry } from '@/hooks/useEntries'
import { useMissedDays } from '@/hooks/useMissedDays'
import { getMotivationalMessage } from '@/lib/messages'
import { useNavigate } from 'react-router-dom'

export default function TodayScreen() {
  const todayStr = format(new Date(), 'yyyy-MM-dd')
  const todayLabel = format(new Date(), 'EEEE, MMMM d')

  const { habits } = useHabits()
  const entries = useEntriesForDate(todayStr)
  const missed = useMissedDays()
  const navigate = useNavigate()

  const [banner, setBanner] = useState<string | null>(null)

  const completedCount = habits.filter((h) => {
    const e = entries.find((en) => en.habitId === h.id)
    return e && (h.type === 'binary' ? e.value === 1 : e.value >= h.goal)
  }).length

  async function handleLog(habitId: number, value: number) {
    await logEntry(habitId, todayStr, value)
    if (value > 0) {
      setBanner(getMotivationalMessage())
      setTimeout(() => setBanner(null), 3500)
    }
  }

  // Show stern message if missed days exist — only once per day
  useEffect(() => {
    if (missed.length > 0) {
      const key = `stern-shown-${todayStr}`
      if (!localStorage.getItem(key)) {
        localStorage.setItem(key, '1')
      }
    }
  }, [missed.length, todayStr])

  return (
    <div className="flex flex-col min-h-full">
      <AppHeader
        title="Today"
        right={
          habits.length > 0 ? (
            <span className="text-sm text-white/70">
              {completedCount}/{habits.length}
            </span>
          ) : undefined
        }
      />

      <div className="flex-1 overflow-y-auto pb-24">
        <p className="text-xs text-sys-gray px-4 pt-3 pb-2">{todayLabel}</p>

        <MotivationalBanner message={banner} />
        <MissedDaysBanner missed={missed} />

        {habits.length === 0 ? (
          <EmptyState
            emoji="🤓"
            title="No habits yet"
            subtitle="Add your first habit to get started"
            action={
              <button
                onClick={() => navigate('/settings')}
                className="px-5 py-2.5 text-white text-sm font-semibold rounded-ios active:opacity-80"
                style={{ backgroundColor: '#15484C' }}
              >
                Add Habit
              </button>
            }
          />
        ) : (
          <div className="mx-4 rounded-ios overflow-hidden shadow-ios-card">
            {habits.map((habit) => (
              <HabitRow
                key={habit.id}
                habit={habit}
                entry={entries.find((e) => e.habitId === habit.id)}
                onLog={(value) => handleLog(habit.id!, value)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
