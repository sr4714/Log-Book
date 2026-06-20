import { AnimatePresence, motion } from 'framer-motion'

interface Props {
  message: string | null
}

export default function MotivationalBanner({ message }: Props) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          className="mx-4 mb-3 px-4 py-3 rounded-ios bg-secondary/10 border border-secondary/20"
          initial={{ opacity: 0, y: -8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        >
          <p className="text-sm font-medium text-secondary">{message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
