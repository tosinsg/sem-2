import { motion } from 'framer-motion'
import { Trash2, Bell, AlertCircle, CheckCircle, Info } from 'lucide-react'

const panelVariants = {
  hidden: { opacity: 0, y: -10, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 25 },
  },
  exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.2 } },
}

const notificationVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, type: 'spring', stiffness: 100 },
  }),
}

const notifications = [
  {
    id: 1,
    type: 'success',
    icon: CheckCircle,
    title: 'Order #12345 Confirmed',
    message: 'Your customer payment has been confirmed.',
    time: '5 minutes ago',
  },
  {
    id: 2,
    type: 'warning',
    icon: AlertCircle,
    title: 'Stock Alert',
    message: 'Your "Blue Hoodie" is running low (5 units left).',
    time: '1 hour ago',
  },
  {
    id: 3,
    type: 'info',
    icon: Info,
    title: 'New Customer Review',
    message: 'You received a 5-star review: "Great quality!"',
    time: '2 hours ago',
  },
  {
    id: 4,
    type: 'info',
    icon: Bell,
    title: 'Weekly Performance Report',
    message: 'Your store performed 15% better this week.',
    time: '1 day ago',
  },
]

export default function NotificationPanel({ onClose }) {
  const getIcon = (icon) => {
    return icon
  }

  const getTypeStyles = (type) => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-emerald/10',
          border: 'border-emerald/20',
          icon: 'text-emerald',
          badge: 'bg-emerald/20 text-emerald',
        }
      case 'warning':
        return {
          bg: 'bg-amber/10',
          border: 'border-amber/20',
          icon: 'text-amber',
          badge: 'bg-amber/20 text-amber',
        }
      case 'info':
        return {
          bg: 'bg-leaf/10',
          border: 'border-leaf/20',
          icon: 'text-leaf',
          badge: 'bg-leaf/20 text-leaf',
        }
      default:
        return {
          bg: 'bg-onLight/5',
          border: 'border-onLight/10',
          icon: 'text-onLight/50',
          badge: 'bg-onLight/10 text-onLight/50',
        }
    }
  }

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute top-full right-0 mt-2 w-96 bg-white rounded-2xl border border-onLight/10 shadow-xl overflow-hidden z-50"
    >
      {/* Header */}
      <motion.div
        className="bg-gradient-to-r from-leaf/10 to-emerald/10 p-4 border-b border-onLight/10 flex items-center justify-between"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center gap-2">
          <motion.div
            className="w-8 h-8 rounded-lg bg-leaf/20 flex items-center justify-center"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Bell size={16} className="text-leaf" />
          </motion.div>
          <h3 className="font-semibold text-onLight">Notifications</h3>
        </div>
        <motion.span
          className="text-xs bg-leaf/20 text-leaf font-semibold px-2 py-1 rounded-full"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {notifications.length}
        </motion.span>
      </motion.div>

      {/* Notifications List */}
      <motion.div
        className="max-h-96 overflow-y-auto py-2"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.05,
              delayChildren: 0.2,
            },
          },
        }}
        initial="hidden"
        animate="visible"
      >
        {notifications.map((notif, idx) => {
          const Icon = notif.icon
          const styles = getTypeStyles(notif.type)

          return (
            <motion.div
              key={notif.id}
              custom={idx}
              variants={notificationVariants}
              whileHover={{ x: 4, backgroundColor: 'rgba(0,0,0,0.02)' }}
              className={`px-4 py-3 border-l-4 ${styles.bg} ${styles.border} cursor-pointer transition-colors group`}
            >
              <div className="flex gap-3">
                <motion.div
                  className={`w-8 h-8 rounded-lg ${styles.badge} flex items-center justify-center flex-shrink-0 mt-0.5`}
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon size={16} className={styles.icon} />
                </motion.div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-onLight truncate">{notif.title}</p>
                  <p className="text-xs text-onLight/60 mt-0.5 line-clamp-2">{notif.message}</p>
                  <p className="text-xs text-onLight/40 mt-1.5">{notif.time}</p>
                </div>

                <motion.button
                  className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Trash2 size={14} className="text-onLight/40 hover:text-coral transition-colors" />
                </motion.button>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Footer */}
      <motion.div
        className="px-4 py-3 border-t border-onLight/10 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.button
          className="text-sm font-semibold text-leaf hover:text-emerald transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View All Notifications
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
