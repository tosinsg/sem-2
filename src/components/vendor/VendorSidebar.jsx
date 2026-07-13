import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Users,
  Package,
  CreditCard,
  ShoppingCart,
  MessageSquare,
  Mail,
  Calendar,
  Zap,
  Settings,
  LogOut,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'chat', label: 'Chat', icon: MessageSquare },
  { id: 'mail', label: 'Mail', icon: Mail },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'promotions', label: 'Brands', icon: Zap },
]

const sidebarVariants = {
  hidden: { opacity: 0, x: -100 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

const menuItemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.1 + i * 0.05,
      type: 'spring',
      stiffness: 100,
    },
  }),
}

export default function VendorSidebar({ activeSection, setActiveSection, verified, onClose }) {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleLogout = () => {
    // Dispatch logout action
    // navigate('/')
  }

  return (
    <motion.div
      variants={sidebarVariants}
      initial="hidden"
      animate="show"
      className="w-64 bg-gradient-to-b from-white to-white/95 border-r border-onLight/10 flex flex-col sticky top-0 h-screen md:h-auto md:relative"
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="px-6 py-6 border-b border-onLight/10"
      >
        <Link to="/" onClick={onClose} className="flex items-center gap-2 group">
          <motion.div
            className="w-8 h-8 bg-gradient-to-br from-leaf to-emerald rounded-lg flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <Zap size={20} className="text-white" />
          </motion.div>
          <motion.span
            className="font-display text-lg font-semibold text-onLight group-hover:text-leaf transition-colors"
            whileHover={{ x: 4 }}
          >
            Aro
          </motion.span>
        </Link>
      </motion.div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {menuItems.map((item, idx) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          const isLocked = !verified && item.id !== 'dashboard'

          return (
            <motion.button
              key={item.id}
              custom={idx}
              variants={menuItemVariants}
              initial="hidden"
              animate="show"
              onClick={() => {
                if (!isLocked) {
                  setActiveSection(item.id)
                  onClose?.()
                }
              }}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all relative overflow-hidden',
                isActive && !isLocked
                  ? 'text-leaf'
                  : 'text-onLight/60 hover:text-onLight/80',
                isLocked && 'opacity-50 cursor-not-allowed'
              )}
              disabled={isLocked}
              title={isLocked ? "Available once you're verified" : ''}
              whileHover={!isLocked ? { x: 4 } : {}}
              whileTap={!isLocked ? { x: 2 } : {}}
            >
              {/* Background for active state */}
              {isActive && !isLocked && (
                <motion.div
                  className="absolute inset-0 bg-leaf/20 rounded-lg"
                  layoutId="activeTab"
                  transition={{ type: 'spring', stiffness: 200, damping: 30 }}
                />
              )}

              <motion.div
                whileHover={!isLocked ? { scale: 1.2, rotate: 5 } : {}}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Icon size={18} />
              </motion.div>
              <span className="flex-1 text-left relative z-10">{item.label}</span>
              {isLocked && (
                <motion.span
                  className="text-xs text-amber relative z-10"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🔒
                </motion.span>
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* Footer */}
      <motion.div
        className="border-t border-onLight/10 p-3 space-y-1 bg-gradient-to-t from-white/80 to-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.button
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-onLight/60 hover:bg-onLight/5 hover:text-onLight/80 transition-all"
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.95 }}
        >
          <Settings size={18} />
          <span className="flex-1 text-left">Settings</span>
        </motion.button>
        <motion.button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-coral hover:bg-coral/10 hover:text-coral transition-all"
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.95 }}
        >
          <LogOut size={18} />
          <span className="flex-1 text-left">Log Out</span>
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
