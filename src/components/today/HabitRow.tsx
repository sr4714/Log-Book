import type { Habit, Entry } from '@/db/types'
import BinaryToggle from './BinaryToggle'
import QuantityStepper from './QuantityStepper'

interface Props {
  habit: Habit
  entry: Entry | undefined
  onLog: (value: number) => void
}

export default function HabitRow({ habit, entry, onLog }: Props) {
  const value = entry?.value ?? 0
  const completed =
    habit.type === 'binary' ? value === 1 : value >= habit.goal

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3.5 bg-white border-b border-gray-100 last:border-b-0 transition-opacity ${
        completed ? '' : 'opacity-90'
      }`}
    >
      {/* Emoji + name */}
      <div
        className="w-9 h-9 rounded-[10px] flex items-center justify-center text-lg shrink-0"
        style={{ backgroundColor: habit.color + '20' }}
      >
        {habit.emoji}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-medium truncate ${
            completed ? 'text-gray-400 line-through' : 'text-gray-900'
          }`}
        >
          {habit.name}
        </p>
        {habit.type === 'quantity' && (
          <p className="text-xs text-sys-gray">
            Goal: {habit.goal}
          </p>
        )}
      </div>

      {habit.type === 'binary' ? (
        <BinaryToggle
          checked={value === 1}
          onChange={(v) => onLog(v ? 1 : 0)}
          color={habit.color}
        />
      ) : (
        <QuantityStepper
          value={value}
          goal={habit.goal}
          onChange={onLog}
          color={habit.color}
        />
      )}
    </div>
  )
}
