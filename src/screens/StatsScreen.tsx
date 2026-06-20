import { useState } from 'react'
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear } from 'date-fns'
import AppHeader from '@/components/layout/AppHeader'
import PeriodToggle from '@/components/stats/PeriodToggle'
import HabitSelector from '@/components/stats/HabitSelector'
import StatCard from '@/components/stats/StatCard'
import CompletionBarChart from '@/components/stats/CompletionBarChart'
import EmptyState from '@/components/shared/EmptyState'
import { useHabits } from '@/hooks/useHabits'
import { useEntriesForRange } from '@/hooks/useEntries'
import { computeCurrentStreak, computeBestStreak } from '@/hooks/useStreak'

type Period = 'week' | 'month' | 'year'

function getPeriodRange(period: Period): { start: string; end: string } {
  const now = new Date()
  const fmt = (d: Date) => format(d, 'yyyy-MM-dd')
  switch (period) {
    case 'week':
      return { start: fmt(startOfWeek(now)), end: fmt(endOfWeek(now)) }
    case 'month':
      return { start: fmt(startOfMonth(now)), end: fmt(endOfMonth(now)) }
    case 'year':
      return { start: fmt(startOfYear(now)), end: fmt(endOfYear(now)) }
  }
}

export default function StatsScreen() {
  const { habits } = useHabits()
  const [period, setPeriod] = useState<Period>('month')
  const [selectedId, setSelectedId] = useState<number | null>(
    () => null
  )

  const selectedHabit = habits.find((h) => h.id === selectedId) ?? habits[0] ?? null
  const effectiveId = selectedHabit?.id ?? null

  const { start, end } = getPeriodRange(period)
  const entries = useEntriesForRange(effectiveId, start, end)

  // Stats
  const totalDays = entries.length
  const completedDays = entries.filter((e) =>
    selectedHabit?.type === 'binary' ? e.value === 1 : e.value >= (selectedHabit?.goal ?? 1)
  ).length
  const pct = totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0
  const streak = selectedHabit
    ? computeCurrentStreak(selectedHabit, entries, format(new Date(), 'yyyy-MM-dd'))
    : 0
  const best = selectedHabit ? computeBestStreak(selectedHabit, entries) : 0
  const totalValue = entries.reduce((acc, e) => acc + e.value, 0)

  return (
    <div className="flex flex-col min-h-full">
      <AppHeader title="Statistics" />

      <div className="flex-1 overflow-y-auto pb-24 space-y-4 pt-3">
        {habits.length === 0 ? (
          <EmptyState
            emoji="📊"
            title="No data yet"
            subtitle="Add habits and start logging to see your stats"
          />
        ) : (
          <>
            <PeriodToggle value={period} onChange={setPeriod} />

            <HabitSelector
              habits={habits}
              selectedId={effectiveId}
              onChange={setSelectedId}
            />

            {selectedHabit && (
              <>
                {/* Stat cards */}
                <div className="grid grid-cols-2 gap-3 px-4">
                  <StatCard
                    label="Streak"
                    value={streak}
                    unit="days"
                    color={selectedHabit.color}
                  />
                  <StatCard
                    label="Best Streak"
                    value={best}
                    unit="days"
                    color={selectedHabit.color}
                  />
                  <StatCard
                    label="Completion"
                    value={`${pct}`}
                    unit="%"
                    color={selectedHabit.color}
                  />
                  <StatCard
                    label={selectedHabit.type === 'binary' ? 'Days Done' : 'Total Count'}
                    value={selectedHabit.type === 'binary' ? completedDays : totalValue}
                    color={selectedHabit.color}
                  />
                </div>

                {/* Bar chart */}
                <div className="mx-4 bg-white rounded-ios shadow-ios-card p-4">
                  <p className="text-xs font-semibold text-sys-gray uppercase tracking-wide mb-3">
                    Daily Progress
                  </p>
                  <CompletionBarChart
                    entries={entries}
                    habit={selectedHabit}
                    startDate={start}
                    endDate={end}
                  />
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  )
}
