interface Props {
  title: string
  right?: React.ReactNode
}

export default function AppHeader({ title, right }: Props) {
  return (
    <header
      className="px-4 pt-safe sticky top-0 z-20"
      style={{ backgroundColor: '#15484C' }}
    >
      <div className="flex items-center justify-between h-14">
        <h1 className="text-xl font-bold text-white">{title}</h1>
        {right && <div>{right}</div>}
      </div>
    </header>
  )
}
