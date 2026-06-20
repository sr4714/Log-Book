import { AnimatePresence, motion } from 'framer-motion'

interface Props {
  isOpen: boolean
  title: string
  message: string
  confirmLabel?: string
  destructive?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  destructive = false,
  onConfirm,
  onCancel,
}: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/40" onClick={onCancel} />
          <motion.div
            className="relative bg-white rounded-ios-lg shadow-xl w-full max-w-xs overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 400 }}
          >
            <div className="px-5 pt-5 pb-4 text-center">
              <p className="font-semibold text-gray-900 text-base mb-1">{title}</p>
              <p className="text-sm text-sys-gray">{message}</p>
            </div>
            <div className="border-t border-gray-100 flex">
              <button
                className="flex-1 py-3 text-sm font-medium text-primary border-r border-gray-100"
                onClick={onCancel}
              >
                Cancel
              </button>
              <button
                className={`flex-1 py-3 text-sm font-semibold ${destructive ? 'text-apple-red' : 'text-primary'}`}
                onClick={onConfirm}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
