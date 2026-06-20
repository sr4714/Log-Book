import { format } from 'date-fns'
import CompletionRing from './CompletionRing'
import type { Habit, Entry } from '@/db/types'

interface Props {
  date: Date
  habits: Habit[]
  entries: Entry[]
  isToday: boolean
  isFuture: boolean
  onClick: () => void
}

export default function DayCell({ date, habits, entries, isToday, isFuture, onClick }: Props) {
  const dateStr = format(date, 'yyyy-MM-dd')
  const dayNum = format(date, 'd')

  const habitProgress = habits.map((h) => {
    const entry = entries.find((e) => e.habitId === h.id && e.date === dateStr)
    const pct = entry
      ? h.type === 'binary'
        ? entry.value === 1 ? 100 : 0
        : Math.min(100, (entry.value / h.goal) * 100)
      : 0
    return { habit: h, pct }
  })

  const visibleRings = habitProgress.slice(0, 3)
  const overflow = habitProgress.length - 3

  return (
    <button
      onClick={onClick}
      disabled={isFuture}
      className={`flex flex-col items-center py-1.5 gap-1 rounded-[10px] transition-colors active:bg-gray-100 ${
        isFuture ? 'opacity-30 cursor-default' : ''
      }`}
      style={isToday ? { backgroundColor: 'rgba(21,72,76,0.08)' } : undefined}
    >
      <span
        className="text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full"
        style={
          isToday
            ? { backgroundColor: '#15484C', color: '#ffffff' }
            : { color: '#1C1C1E' }
        }
      >
        {dayNum}
      </span>

      {habits.length > 0 && !isFuture && (
        <div className="flex items-center gap-0.5">
          {visibleRings.map(({ habit, pct }) => (
            <CompletionRing
              key={habit.id}
              percentage={pct}
              color={habit.color}
              size={14}
              strokeWidth={2}
            />
          ))}
          {overflow > 0 && (
            <span className="text-[8px] text-sys-gray ml-0.5">+{overflow}</span>
          )}
        </div>
      )}
    </button>
  )
}
