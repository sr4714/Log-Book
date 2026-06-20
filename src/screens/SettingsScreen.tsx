import { useState } from 'react'
import AppHeader from '@/components/layout/AppHeader'
import HabitCard from '@/components/settings/HabitCard'
import HabitFormSheet from '@/components/settings/HabitFormSheet'
import NotificationTimePicker from '@/components/settings/NotificationTimePicker'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import EmptyState from '@/components/shared/EmptyState'
import { useHabits } from '@/hooks/useHabits'
import { useSettings } from '@/hooks/useSettings'
import type { Habit } from '@/db/types'

export default function SettingsScreen() {
  const { habits, addHabit, updateHabit, deleteHabit } = useHabits()
  const { settings, setSettings } = useSettings()

  const [sheetOpen, setSheetOpen] = useState(false)
  const [editingHabit, setEditingHabit] = useState<Habit | undefined>()
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null)

  function handleSave(data: Omit<Habit, 'id'>) {
    if (editingHabit?.id !== undefined) {
      updateHabit(editingHabit.id, data)
    } else {
      addHabit(data)
    }
  }

  function handleEdit(habit: Habit) {
    setEditingHabit(habit)
    setSheetOpen(true)
  }

  function handleAdd() {
    setEditingHabit(undefined)
    setSheetOpen(true)
  }

  async function confirmDelete() {
    if (deleteTarget !== null) {
      await deleteHabit(deleteTarget)
      setDeleteTarget(null)
    }
  }

  return (
    <div className="flex flex-col min-h-full">
      <AppHeader
        title="Settings"
        right={
          <button
            onClick={handleAdd}
            className="flex items-center gap-1 px-3 py-1.5 text-white text-sm font-semibold rounded-ios active:opacity-80"
              style={{ backgroundColor: '#F66483' }}
          >
            <span className="text-base leading-none">+</span> Habit
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto pb-24 space-y-6 pt-4">
        {/* Habits section */}
        <div>
          <p className="text-xs font-semibold text-sys-gray uppercase tracking-wide px-4 mb-2">
            My Habits
          </p>
          {habits.length === 0 ? (
            <EmptyState
              emoji="🤓"
              title="No habits yet"
              subtitle="Tap + Habit to add your first one"
            />
          ) : (
            <div className="mx-4 rounded-ios overflow-hidden shadow-ios-card">
              {habits.map((habit) => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onEdit={() => handleEdit(habit)}
                  onDelete={() => setDeleteTarget(habit.id!)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Notifications section */}
        <div>
          <p className="text-xs font-semibold text-sys-gray uppercase tracking-wide px-4 mb-2">
            Notifications
          </p>
          <NotificationTimePicker settings={settings} onUpdate={setSettings} />
        </div>

        {/* About */}
        <div className="px-4">
          <div className="bg-white rounded-ios shadow-ios-card overflow-hidden">
            <div className="px-4 py-3.5 border-b border-gray-100">
              <p className="text-sm text-gray-900 font-medium">Log Book</p>
              <p className="text-xs text-sys-gray mt-0.5">All data stored locally on your device</p>
            </div>
            <div className="px-4 py-3.5">
              <p className="text-xs text-sys-gray">
                This app works fully offline. Your habits and history are stored in your browser's local database — nothing is sent anywhere.
              </p>
            </div>
          </div>
        </div>
      </div>

      <HabitFormSheet
        isOpen={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onSave={handleSave}
        initial={editingHabit}
        nextSortOrder={habits.length}
      />

      <ConfirmDialog
        isOpen={deleteTarget !== null}
        title="Delete Habit"
        message="This will permanently delete the habit and all its history. This cannot be undone."
        confirmLabel="Delete"
        destructive
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
