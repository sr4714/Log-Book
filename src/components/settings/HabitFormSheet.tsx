import { useState, useEffect } from 'react'
import BottomSheet from '@/components/shared/BottomSheet'
import ColorPicker from './ColorPicker'
import type { Habit, HabitType } from '@/db/types'

const EMOJIS = ['💪', '💧', '📚', '🧘', '🏃', '🥗', '😴', '✍️', '🎯', '🚴', '🌿', '🧠']

interface Props {
  isOpen: boolean
  onClose: () => void
  onSave: (habit: Omit<Habit, 'id'>) => void
  initial?: Habit
  nextSortOrder: number
}

interface FormState {
  name: string
  type: HabitType
  goal: number
  color: string
  emoji: string
}

const defaults: FormState = {
  name: '',
  type: 'binary',
  goal: 1,
  color: '#007AFF',
  emoji: '💪',
}

export default function HabitFormSheet({ isOpen, onClose, onSave, initial, nextSortOrder }: Props) {
  const [form, setForm] = useState(defaults)

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name,
        type: initial.type,
        goal: initial.goal,
        color: initial.color,
        emoji: initial.emoji,
      })
    } else {
      setForm(defaults)
    }
  }, [initial, isOpen])

  function handleSave() {
    if (!form.name.trim()) return
    onSave({
      ...form,
      name: form.name.trim(),
      goal: form.type === 'binary' ? 1 : Math.max(1, form.goal),
      createdAt: initial?.createdAt ?? new Date().toISOString().slice(0, 10),
      archivedAt: '',
      sortOrder: initial?.sortOrder ?? nextSortOrder,
    })
    onClose()
  }

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={initial ? 'Edit Habit' : 'New Habit'}>
      <div className="px-4 pb-6 space-y-5">
        {/* Name */}
        <div>
          <label className="text-xs font-semibold text-sys-gray uppercase tracking-wide">Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="e.g. Drink water"
            className="mt-1.5 w-full px-3 py-2.5 rounded-ios bg-sys-gray6 text-gray-900 text-sm placeholder-sys-gray2 outline-none focus:ring-2 focus:ring-primary/30"
            maxLength={50}
          />
        </div>

        {/* Emoji */}
        <div>
          <label className="text-xs font-semibold text-sys-gray uppercase tracking-wide">Emoji</label>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {EMOJIS.map((e) => (
              <button
                key={e}
                onClick={() => setForm((f) => ({ ...f, emoji: e }))}
                className={`w-10 h-10 text-xl rounded-[10px] transition-all ${
                  form.emoji === e ? 'bg-primary/15 scale-110' : 'bg-sys-gray6'
                }`}
              >
                {e}
              </button>
            ))}
            {/* Custom emoji input */}
            <input
              type="text"
              value={form.emoji}
              onChange={(e) => {
                const val = [...e.target.value].slice(-1).join('')
                if (val) setForm((f) => ({ ...f, emoji: val }))
              }}
              className="w-10 h-10 text-xl text-center rounded-[10px] bg-sys-gray6 outline-none focus:ring-2 focus:ring-primary/30"
              placeholder="✏️"
            />
          </div>
        </div>

        {/* Type */}
        <div>
          <label className="text-xs font-semibold text-sys-gray uppercase tracking-wide">Type</label>
          <div className="mt-1.5 flex bg-sys-gray6 rounded-[10px] p-0.5">
            {(['binary', 'quantity'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setForm((f) => ({ ...f, type: t }))}
                className={`flex-1 py-2 text-sm font-medium rounded-[8px] transition-all capitalize ${
                  form.type === t ? 'bg-white text-gray-900 shadow-ios-card' : 'text-sys-gray'
                }`}
              >
                {t === 'binary' ? 'Yes / No' : 'Count'}
              </button>
            ))}
          </div>
        </div>

        {/* Goal (quantity only) */}
        {form.type === 'quantity' && (
          <div>
            <label className="text-xs font-semibold text-sys-gray uppercase tracking-wide">Daily Goal</label>
            <input
              type="number"
              min={1}
              value={form.goal}
              onChange={(e) => setForm((f) => ({ ...f, goal: parseInt(e.target.value) || 1 }))}
              className="mt-1.5 w-full px-3 py-2.5 rounded-ios bg-sys-gray6 text-gray-900 text-sm outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        )}

        {/* Color */}
        <div>
          <label className="text-xs font-semibold text-sys-gray uppercase tracking-wide">Color</label>
          <div className="mt-1.5">
            <ColorPicker value={form.color} onChange={(c) => setForm((f) => ({ ...f, color: c }))} />
          </div>
        </div>

        {/* Save button */}
        <button
          onClick={handleSave}
          disabled={!form.name.trim()}
          className="w-full py-3.5 rounded-ios text-sm font-semibold text-white transition-opacity disabled:opacity-40"
          style={{ backgroundColor: form.color }}
        >
          {initial ? 'Save Changes' : 'Add Habit'}
        </button>
      </div>
    </BottomSheet>
  )
}
