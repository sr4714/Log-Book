interface Props {
  label: string
  value: string | number
  unit?: string
  color?: string
}

export default function StatCard({ label, value, unit, color = '#15484C' }: Props) {
  return (
    <div className="bg-white rounded-ios shadow-ios-card p-4 flex flex-col gap-1">
      <p className="text-xs text-sys-gray font-medium uppercase tracking-wide">{label}</p>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold" style={{ color }}>{value}</span>
        {unit && <span className="text-sm text-sys-gray">{unit}</span>}
      </div>
    </div>
  )
}
