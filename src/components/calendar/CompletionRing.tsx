import { getRingDashProps } from '@/lib/completionRing'

interface Props {
  percentage: number
  color: string
  size?: number
  strokeWidth?: number
}

export default function CompletionRing({
  percentage,
  color,
  size = 16,
  strokeWidth = 2.5,
}: Props) {
  const { r, circumference, dashOffset, cx, cy } = getRingDashProps({
    percentage: Math.min(100, Math.max(0, percentage)),
    size,
    strokeWidth,
  })

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      {/* Track */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color + '33'}
        strokeWidth={strokeWidth}
      />
      {/* Progress */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        style={{ transition: 'stroke-dashoffset 0.3s ease' }}
      />
    </svg>
  )
}
