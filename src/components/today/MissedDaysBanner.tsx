import type { MissedEntry } from '@/hooks/useMissedDays'

interface Props {
  missed: MissedEntry[]
}

export default function MissedDaysBanner({ missed }: Props) {
  if (missed.length === 0) return null

  const uniqueDays = [...new Set(missed.map((m) => m.date))].length
  const uniqueHabits = [...new Set(missed.map((m) => m.habitName))].length

  return (
    <div className="mx-4 mb-3 px-4 py-3 rounded-ios bg-apple-orange/10 border border-apple-orange/20">
      <p className="text-sm font-semibold text-apple-orange mb-0.5">
        You missed some habits
      </p>
      <p className="text-xs text-apple-orange/80">
        {uniqueHabits} habit{uniqueHabits > 1 ? 's' : ''} skipped across {uniqueDays} day
        {uniqueDays > 1 ? 's' : ''} this week. Don't let it slide further.
      </p>
    </div>
  )
}
