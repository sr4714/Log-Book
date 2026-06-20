interface Props {
  emoji?: string
  title: string
  subtitle?: string
  action?: React.ReactNode
}

export default function EmptyState({ emoji = '✨', title, subtitle, action }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      <div className="text-5xl mb-4">{emoji}</div>
      <p className="text-base font-semibold text-gray-900 mb-1">{title}</p>
      {subtitle && <p className="text-sm text-sys-gray mb-5">{subtitle}</p>}
      {action}
    </div>
  )
}
