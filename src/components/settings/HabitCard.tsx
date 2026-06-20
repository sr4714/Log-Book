import type { Habit } from '@/db/types'

interface Props {
  habit: Habit
  onEdit: () => void
  onDelete: () => void
}

export default function HabitCard({ habit, onEdit, onDelete }: Props) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5 bg-white border-b border-gray-100 last:border-b-0">
      <div
        className="w-9 h-9 rounded-[10px] flex items-center justify-center text-lg shrink-0"
        style={{ backgroundColor: habit.color + '20' }}
      >
        {habit.emoji}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{habit.name}</p>
        <p className="text-xs text-sys-gray capitalize">
          {habit.type === 'binary' ? 'Yes / No' : `Count · goal ${habit.goal}`}
        </p>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={onEdit}
          className="px-3 py-1.5 text-xs font-medium text-primary rounded-[8px] bg-primary/8 active:bg-primary/15"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className="px-3 py-1.5 text-xs font-medium text-apple-red rounded-[8px] bg-apple-red/8 active:bg-apple-red/15"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
