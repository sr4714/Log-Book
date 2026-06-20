import { getMonthLabel } from '@/lib/dates'

interface Props {
  year: number
  month: number
  onPrev: () => void
  onNext: () => void
}

export default function MonthNavigator({ year, month, onPrev, onNext }: Props) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <button
        onClick={onPrev}
        className="w-8 h-8 flex items-center justify-center rounded-full active:bg-gray-100"
      >
        <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
          <path d="M8 2L2 8l6 6" stroke="#15484C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <span className="text-base font-semibold text-gray-900">
        {getMonthLabel(year, month)}
      </span>

      <button
        onClick={onNext}
        className="w-8 h-8 flex items-center justify-center rounded-full active:bg-gray-100"
      >
        <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
          <path d="M2 2l6 6-6 6" stroke="#15484C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  )
}
