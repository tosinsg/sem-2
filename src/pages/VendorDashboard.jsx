import { useState } from 'react'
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
} from 'lucide-react'
import VendorSidebar from '@/components/vendor/VendorSidebar'
import VendorStats from '@/components/vendor/VendorStats'
import VendorCharts from '@/components/vendor/VendorCharts'
import VendorOrdersTable from '@/components/vendor/VendorOrdersTable'
import VendorTopItems from '@/components/vendor/VendorTopItems'
import { cn } from '@/lib/utils'

export default function VendorDashboard() {
  const user = useSelector((s) => s.auth.user)
  const verified = user?.vendorVerificationStatus === 'verified'
  const [activeSection, setActiveSection] = useState('dashboard')

  return (
    <div className="min-h-screen bg-paper flex">
      <VendorSidebar activeSection={activeSection} setActiveSection={setActiveSection} verified={verified} />

      <div className="flex-1 overflow-hidden">
        {/* Header */}
        <div className="sticky top-0 z-30 bg-paper border-b border-onLight/8 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-onLight">Hello, {user?.name || 'Vendor'} 👋</h2>
            </div>
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="hidden md:flex items-center bg-white border border-onLight/10 rounded-full px-4 py-2 gap-2">
                <Search size={18} className="text-onLight/50" />
                <input
                  type="text"
                  placeholder="Search your products"
                  className="bg-transparent outline-none text-sm text-onLight/70 w-48"
                />
              </div>

              {/* Icons */}
              <button className="p-2.5 hover:bg-onLight/5 rounded-full transition-colors relative">
                <Bell size={20} className="text-onLight/70" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-coral rounded-full"></span>
              </button>

              {/* Profile Menu */}
              <div className="flex items-center gap-2.5 pl-4 border-l border-onLight/10">
                <div>
                  <div className="w-10 h-10 bg-leaf/20 rounded-full flex items-center justify-center text-leaf font-semibold">
                    {user?.name?.charAt(0) || 'V'}
                  </div>
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-onLight">{user?.name || 'Vendor'}</p>
                  <p className="text-xs text-onLight/50">Seller</p>
                </div>
                <ChevronDown size={16} className="text-onLight/50" />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-auto h-[calc(100vh-80px)] px-8 py-6 space-y-6">
          {!verified && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-amber/10 border border-amber/25 text-onLight/70 text-sm rounded-2xl p-5 max-w-2xl"
            >
              <div className="flex gap-3">
                <div className="text-amber text-lg">⏳</div>
                <div>
                  <p className="font-medium text-onLight mb-1">Your application is under review</p>
                  <p className="text-xs">
                    We're verifying your eligibility. This typically takes a few hours. Most features below are currently locked.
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <VendorOrdersTable verified={verified} />
            </div>
            <div>
              <VendorTopItems verified={verified} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
