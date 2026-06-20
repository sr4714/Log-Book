import { format, isToday, isFuture } from 'date-fns'
import type { Habit, Entry } from '@/db/types'
import DayCell from './DayCell'
import { getMonthDays, getMonthStartOffset } from '@/lib/dates'

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

interface Props {
  year: number
  month: number
  habits: Habit[]
  entries: Entry[]
  onDayClick: (date: string) => void
}

export default function MonthGrid({ year, month, habits, entries, onDayClick }: Props) {
  const days = getMonthDays(year, month)
  const offset = getMonthStartOffset(year, month)
  const blanks = Array(offset).fill(null)

  return (
    <div className="px-2">
      {/* Day-of-week header */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_LABELS.map((d) => (
          <div key={d} className="text-center text-[11px] font-medium text-sys-gray py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-y-1">
        {blanks.map((_, i) => (
          <div key={`blank-${i}`} />
        ))}
        {days.map((date) => (
          <DayCell
            key={format(date, 'yyyy-MM-dd')}
            date={date}
            habits={habits}
            entries={entries}
            isToday={isToday(date)}
            isFuture={isFuture(date)}
            onClick={() => onDayClick(format(date, 'yyyy-MM-dd'))}
          />
        ))}
      </div>
    </div>
  )
}
