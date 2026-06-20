import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  Tooltip,
} from 'recharts'
import type { Entry, Habit } from '@/db/types'
import { format } from 'date-fns'

interface Props {
  entries: Entry[]
  habit: Habit
  startDate: string
  endDate: string
}

export default function CompletionBarChart({ entries, habit, startDate, endDate }: Props) {
  // Build a date-keyed map
  const entryMap = new Map(entries.map((e) => [e.date, e.value]))

  // Generate all dates in range
  const data: { date: string; label: string; value: number; pct: number }[] = []
  const start = new Date(startDate + 'T12:00:00')
  const end = new Date(endDate + 'T12:00:00')
  const current = new Date(start)

  while (current <= end) {
    const d = format(current, 'yyyy-MM-dd')
    const raw = entryMap.get(d) ?? 0
    const pct =
      habit.type === 'binary'
        ? raw === 1 ? 100 : 0
        : Math.min(100, (raw / habit.goal) * 100)

    data.push({ date: d, label: format(current, 'MMM d'), value: raw, pct })
    current.setDate(current.getDate() + 1)
  }

  // Condense label for large ranges
  const tickInterval = data.length > 60 ? 13 : data.length > 14 ? 6 : 0

  return (
    <ResponsiveContainer width="100%" height={140}>
      <BarChart data={data} barCategoryGap="30%" margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
        <XAxis
          dataKey="label"
          tick={{ fontSize: 10, fill: '#8E8E93' }}
          interval={tickInterval}
          axisLine={false}
          tickLine={false}
        />
        <YAxis hide domain={[0, 100]} />
        <Tooltip
          formatter={(val: number) =>
            habit.type === 'binary' ? (val === 100 ? 'Done' : 'Skipped') : `${Math.round(val)}%`
          }
          labelStyle={{ fontSize: 11 }}
          contentStyle={{ borderRadius: 8, fontSize: 12 }}
        />
        <Bar dataKey="pct" radius={[3, 3, 0, 0]}>
          {data.map((entry) => (
            <Cell
              key={entry.date}
              fill={entry.pct === 0 ? '#E5E5EA' : habit.color}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
