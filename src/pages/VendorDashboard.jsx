import { useState, useRef, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import {
  Lock,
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
  Bell,
  Search,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react'
import VendorSidebar from '@/components/vendor/VendorSidebar'
import VendorStats from '@/components/vendor/VendorStats'
import VendorCharts from '@/components/vendor/VendorCharts'
import VendorOrdersTable from '@/components/vendor/VendorOrdersTable'
import VendorTopItems from '@/components/vendor/VendorTopItems'
import ProfileDropdown from '@/components/vendor/ProfileDropdown'
import NotificationPanel from '@/components/vendor/NotificationPanel'
import { cn } from '@/lib/utils'

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
}

const headerVariants = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function VendorDashboard() {
  const user = useSelector((s) => s.auth.user)
  const verified = user?.vendorVerificationStatus === 'verified'
  const [activeSection, setActiveSection] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const profileRef = useRef(null)
  const notificationRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <motion.div className="min-h-screen bg-paper flex flex-col md:flex-row" variants={pageVariants} initial="initial" animate="animate">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.div
        className={cn(
          'fixed md:static inset-y-0 left-0 z-50 md:z-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
        transition={{ duration: 0.3 }}
      >
        <VendorSidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          verified={verified}
          onClose={() => setSidebarOpen(false)}
        />
      </motion.div>

      <div className="flex-1 flex flex-col overflow-hidden w-full">
        {/* Header */}
        <motion.div
          className="sticky top-0 z-30 bg-paper/95 backdrop-blur-md border-b border-onLight/8 px-4 md:px-8 py-4 shadow-sm"
          variants={headerVariants}
          initial="initial"
          animate="animate"
        >
          <div className="flex items-center justify-between gap-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 hover:bg-onLight/5 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Greeting */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.2 } }}>
              <h2 className="font-display text-xl md:text-2xl font-semibold text-onLight truncate">
                Hello, {user?.name || 'Vendor'} 👋
              </h2>
            </motion.div>

            {/* Right Section */}
            <div className="flex items-center gap-2 md:gap-4 ml-auto">
              {/* Search - Hidden on small screens */}
              <motion.div
                className="hidden md:flex items-center bg-white border border-onLight/10 rounded-full px-4 py-2 gap-2"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1, transition: { delay: 0.3 } }}
              >
                <Search size={18} className="text-onLight/50" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="bg-transparent outline-none text-sm text-onLight/70 w-48"
                />
              </motion.div>

              {/* Notification Bell */}
              <motion.div ref={notificationRef} className="relative">
                <motion.button
                  onClick={() => setNotificationOpen(!notificationOpen)}
                  className="p-2.5 hover:bg-onLight/5 rounded-full transition-colors relative group"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Bell size={20} className="text-onLight/70" />
                  <motion.span
                    className="absolute top-1 right-1 w-2 h-2 bg-coral rounded-full"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.button>
                {notificationOpen && <NotificationPanel onClose={() => setNotificationOpen(false)} />}
              </motion.div>

              {/* Profile Menu */}
              <motion.div
                ref={profileRef}
                className="flex items-center gap-2.5 pl-4 border-l border-onLight/10 relative"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0, transition: { delay: 0.4 } }}
              >
                <motion.button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div
                    className="w-10 h-10 bg-gradient-to-br from-leaf to-emerald rounded-full flex items-center justify-center text-white font-semibold shadow-lg"
                    whileHover={{ scale: 1.1 }}
                  >
                    {user?.name?.charAt(0) || 'V'}
                  </motion.div>
                  <div className="hidden sm:block">
                    <p className="text-sm font-medium text-onLight">{user?.name || 'Vendor'}</p>
                    <p className="text-xs text-onLight/50">Seller</p>
                  </div>
                  <ChevronDown size={16} className={cn('text-onLight/50 hidden sm:block transition-transform', profileOpen && 'rotate-180')} />
                </motion.button>
                {profileOpen && <ProfileDropdown user={user} onClose={() => setProfileOpen(false)} />}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          className="overflow-auto flex-1 px-4 md:px-8 py-6 space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.2, duration: 0.5 } }}
        >
          {!verified && (
            <motion.div
              initial={{ opacity: 0, y: 10, x: -20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-r from-amber/10 to-amber/5 border border-amber/25 text-onLight/70 text-sm rounded-2xl p-5 max-w-full md:max-w-2xl backdrop-blur-sm"
            >
              <div className="flex gap-3">
                <motion.div
                  className="text-amber text-lg flex-shrink-0"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ⏳
                </motion.div>
                <div>
                  <p className="font-medium text-onLight mb-1">Your application is under review</p>
                  <p className="text-xs">
                    We&apos;re verifying your eligibility. This typically takes a few hours. Most features below are currently locked.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Stats Grid */}
          <VendorStats verified={verified} />

          {/* Charts Row */}
          <VendorCharts verified={verified} />

          {/* Orders and Top Items */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-6">
            <div className="lg:col-span-2">
              <VendorOrdersTable verified={verified} />
            </div>
            <div>
              <VendorTopItems verified={verified} />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
