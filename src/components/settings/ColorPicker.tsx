const COLORS = [
  '#007AFF', // blue
  '#34C759', // green
  '#FF3B30', // red
  '#FF9500', // orange
  '#FF2D55', // pink
  '#AF52DE', // purple
  '#5856D6', // indigo
  '#5AC8FA', // teal
  '#FFCC00', // yellow
  '#8E8E93', // gray
]

interface Props {
  value: string
  onChange: (color: string) => void
}

export default function ColorPicker({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3 py-2">
      {COLORS.map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          className="w-9 h-9 rounded-full transition-transform active:scale-95"
          style={{ backgroundColor: c }}
        >
          {value === c && (
            <svg viewBox="0 0 24 24" className="w-5 h-5 mx-auto" fill="none">
              <path d="M5 12l5 5L20 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      ))}
    </div>
  )
}
