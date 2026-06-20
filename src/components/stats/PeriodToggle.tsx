type Period = 'week' | 'month' | 'year'

interface Props {
  value: Period
  onChange: (p: Period) => void
}

const OPTIONS: { label: string; value: Period }[] = [
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' },
]

export default function PeriodToggle({ value, onChange }: Props) {
  return (
    <div className="flex bg-sys-gray6 rounded-[10px] p-0.5 mx-4">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`flex-1 py-1.5 text-sm font-medium rounded-[8px] transition-all ${
            value === opt.value
              ? 'bg-white text-gray-900 shadow-ios-card'
              : 'text-sys-gray'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
