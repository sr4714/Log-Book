interface Props {
  value: number
  goal: number
  onChange: (val: number) => void
  color?: string
}

export default function QuantityStepper({ value, goal, onChange, color = '#15484C' }: Props) {
  const completed = value >= goal

  return (
    <div className="flex items-center gap-2 shrink-0">
      <button
        className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 text-lg font-light flex items-center justify-center active:bg-gray-200"
        onClick={() => onChange(Math.max(0, value - 1))}
      >
        −
      </button>

      <div className="flex flex-col items-center min-w-[40px]">
        <span
          className="text-base font-semibold leading-none"
          style={{ color: completed ? color : '#1C1C1E' }}
        >
          {value}
        </span>
        <span className="text-[10px] text-sys-gray">/ {goal}</span>
      </div>

      <button
        className="w-8 h-8 rounded-full text-white text-lg font-light flex items-center justify-center active:opacity-80"
        style={{ backgroundColor: color }}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  )
}
