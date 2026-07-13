import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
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

export default function VendorSidebar({ activeSection, setActiveSection, verified }) {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleLogout = () => {
    // Dispatch logout action
    // navigate('/')
  }

  return (
    <div className="w-64 bg-white border-r border-onLight/10 flex flex-col sticky top-0 h-screen">
      {/* Logo */}
      <Link to="/" className="px-6 py-6 border-b border-onLight/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-leaf to-leaf-dim rounded-lg flex items-center justify-center">
            <Zap size={20} className="text-white" />
          </div>
          <span className="font-display text-lg font-semibold text-onLight">Aro</span>
        </div>
      </Link>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          const isLocked = !verified && item.id !== 'dashboard'

          return (
            <button
              key={item.id}
              onClick={() => !isLocked && setActiveSection(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all',
                isActive && !isLocked
                  ? 'bg-leaf/20 text-leaf'
                  : 'text-onLight/60 hover:bg-onLight/5',
                isLocked && 'opacity-50 cursor-not-allowed'
              )}
              disabled={isLocked}
              title={isLocked ? "Available once you're verified" : ''}
            >
              <Icon size={18} />
              <span className="flex-1 text-left">{item.label}</span>
              {isLocked && <span className="text-xs text-amber">🔒</span>}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-onLight/10 p-3 space-y-1">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-onLight/60 hover:bg-onLight/5 transition-all">
          <Settings size={18} />
          <span className="flex-1 text-left">Settings</span>
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-coral hover:bg-coral/5 transition-all"
        >
          <LogOut size={18} />
          <span className="flex-1 text-left">Log Out</span>
        </button>
      </div>
    </div>
  )
}
