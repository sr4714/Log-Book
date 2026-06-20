import type { Habit } from '@/db/types'

interface Props {
  habits: Habit[]
  selectedId: number | null
  onChange: (id: number) => void
}

export default function HabitSelector({ habits, selectedId, onChange }: Props) {
  return (
    <div className="flex gap-2 px-4 overflow-x-auto pb-1 scrollbar-hide">
      {habits.map((h) => {
        const active = h.id === selectedId
        return (
          <button
            key={h.id}
            onClick={() => onChange(h.id!)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
              active ? 'text-white' : 'bg-white text-gray-700 shadow-ios-card'
            }`}
            style={active ? { backgroundColor: h.color } : {}}
          >
            <span>{h.emoji}</span>
            <span>{h.name}</span>
          </button>
        )
      })}
    </div>
  )
}
