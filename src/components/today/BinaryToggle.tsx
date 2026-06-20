import { motion } from 'framer-motion'

interface Props {
  checked: boolean
  onChange: (val: boolean) => void
  color?: string
}

export default function BinaryToggle({ checked, onChange, color = '#15484C' }: Props) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="relative w-14 h-8 rounded-full transition-colors duration-200 focus:outline-none shrink-0"
      style={{ backgroundColor: checked ? color : '#D1D1D6' }}
      aria-pressed={checked}
    >
      <motion.div
        className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow"
        animate={{ x: checked ? 22 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </button>
  )
}
