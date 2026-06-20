import { format } from 'date-fns'
import BottomSheet from '@/components/shared/BottomSheet'
import HabitRow from '@/components/today/HabitRow'
import { useHabits } from '@/hooks/useHabits'
import { useEntriesForDate, logEntry } from '@/hooks/useEntries'

interface Props {
  date: string | null
  onClose: () => void
}

export default function DayDetailSheet({ date, onClose }: Props) {
  const { habits } = useHabits()
  const entries = useEntriesForDate(date ?? '')

  const title = date
    ? format(new Date(date + 'T12:00:00'), 'EEEE, MMMM d')
    : ''

  return (
    <BottomSheet isOpen={date !== null} onClose={onClose} title={title}>
      <div className="mx-4 my-2 rounded-ios overflow-hidden shadow-ios-card">
        {habits.length === 0 ? (
          <p className="px-4 py-6 text-sm text-sys-gray text-center">No habits yet.</p>
        ) : (
          habits.map((habit) => (
            <HabitRow
              key={habit.id}
              habit={habit}
              entry={entries.find((e) => e.habitId === habit.id)}
              onLog={(value) => logEntry(habit.id!, date!, value)}
            />
          ))
        )}
      </div>
    </BottomSheet>
  )
}
