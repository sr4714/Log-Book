import { useState } from 'react'
import { format, addMonths, subMonths, startOfMonth, endOfMonth } from 'date-fns'
import { useLiveQuery } from 'dexie-react-hooks'
import AppHeader from '@/components/layout/AppHeader'
import MonthNavigator from '@/components/calendar/MonthNavigator'
import MonthGrid from '@/components/calendar/MonthGrid'
import DayDetailSheet from '@/components/calendar/DayDetailSheet'
import { useHabits } from '@/hooks/useHabits'
import { db } from '@/db'

export default function CalendarScreen() {
  const now = new Date()
  const [viewDate, setViewDate] = useState(new Date(now.getFullYear(), now.getMonth(), 1))
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()

  const { habits } = useHabits()

  const monthStart = format(startOfMonth(viewDate), 'yyyy-MM-dd')
  const monthEnd = format(endOfMonth(viewDate), 'yyyy-MM-dd')

  const entries = useLiveQuery(
    () => db.entries.where('date').between(monthStart, monthEnd, true, true).toArray(),
    [monthStart, monthEnd]
  ) ?? []

  return (
    <div className="flex flex-col min-h-full">
      <AppHeader title="Calendar" />

      <div className="flex-1 overflow-y-auto pb-24 bg-white mx-4 mt-3 mb-3 rounded-ios shadow-ios-card">
        <MonthNavigator
          year={year}
          month={month}
          onPrev={() => setViewDate(subMonths(viewDate, 1))}
          onNext={() => setViewDate(addMonths(viewDate, 1))}
        />

        <MonthGrid
          year={year}
          month={month}
          habits={habits}
          entries={entries}
          onDayClick={(date) => setSelectedDate(date)}
        />

        <div className="px-4 py-3 border-t border-gray-100 mt-2">
          <p className="text-xs text-sys-gray mb-2 font-medium">Legend</p>
          <div className="flex flex-wrap gap-3">
            {habits.map((h) => (
              <div key={h.id} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: h.color }} />
                <span className="text-xs text-gray-700">{h.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <DayDetailSheet date={selectedDate} onClose={() => setSelectedDate(null)} />
    </div>
  )
}
