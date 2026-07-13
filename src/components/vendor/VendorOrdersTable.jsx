import { motion } from 'framer-motion'
import { ShoppingBag, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

const mockOrders = [
  {
    id: '#202394',
    product: 'Blue Hoodie',
    customer: 'Rion Ahmed',
    date: '1 Jun 24',
    price: 'Tk 1500',
    status: 'Completed',
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: '#202395',
    product: 'Red Hoodie',
    customer: 'Doriene Robertson',
    date: '2 Jun 24',
    price: 'Tk 1800',
    status: 'Pending',
    color: 'from-red-500 to-red-600',
  },
  {
    id: '#202396',
    product: 'White Hoodie',
    customer: 'Leslie Alexander',
    date: '3 Jun 24',
    price: 'Tk 500',
    status: 'Completed',
    color: 'from-gray-500 to-gray-600',
  },
  {
    id: '#202397',
    product: 'Brown Hoodie',
    customer: 'Ralph Edwards',
    date: '4 Jun 24',
    price: 'Tk 1800',
    status: 'Completed',
    color: 'from-amber-500 to-amber-600',
  },
  {
    id: '#202398',
    product: 'Black Hoodie',
    customer: 'Ronald Richards',
    date: '5 Jun 24',
    price: 'Tk 2500',
    status: 'Pending',
    color: 'from-slate-500 to-slate-600',
  },
  {
    id: '#202399',
    product: 'Gray Hoodie',
    customer: 'Devon Lane',
    date: '6 Jun 24',
    price: 'Tk 700',
    status: 'Completed',
    color: 'from-zinc-500 to-zinc-600',
  },
]

const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case 'completed':
      return 'bg-emerald/20 text-emerald border border-emerald/30'
    case 'pending':
      return 'bg-amber/20 text-amber border border-amber/30'
    case 'cancelled':
      return 'bg-coral/20 text-coral border border-coral/30'
    default:
      return 'bg-onLight/10 text-onLight'
  }
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.3,
    },
  },
}

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  show: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 },
  },
}

export default function VendorOrdersTable({ verified }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
      className="relative bg-gradient-to-br from-white to-white/50 rounded-2xl border border-onLight/10 overflow-hidden backdrop-blur-sm"
    >
      {/* Background glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-leaf/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        animate={{
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Header */}
      <motion.div
        className="relative z-10 px-4 md:px-6 py-5 border-b border-onLight/10 bg-gradient-to-r from-white via-white to-white/80"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ rotate: [0, 10, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ShoppingBag size={20} className="text-leaf" />
          </motion.div>
          <h3 className="font-display text-lg font-semibold text-onLight">Recent Orders</h3>
        </div>
      </motion.div>

      {/* Table */}
      <div className="relative z-10 overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-onLight/10 bg-onLight/2">
              <th className="px-4 md:px-6 py-4 text-left text-xs font-semibold text-onLight/60 uppercase tracking-wide">Product</th>
              <th className="px-4 md:px-6 py-4 text-left text-xs font-semibold text-onLight/60 uppercase tracking-wide hidden md:table-cell">
                Order ID
              </th>
              <th className="px-4 md:px-6 py-4 text-left text-xs font-semibold text-onLight/60 uppercase tracking-wide hidden lg:table-cell">
                Customer
              </th>
              <th className="px-4 md:px-6 py-4 text-left text-xs font-semibold text-onLight/60 uppercase tracking-wide hidden sm:table-cell">Date</th>
              <th className="px-4 md:px-6 py-4 text-left text-xs font-semibold text-onLight/60 uppercase tracking-wide">Price</th>
              <th className="px-4 md:px-6 py-4 text-left text-xs font-semibold text-onLight/60 uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody>
            <motion.tr variants={containerVariants} initial="hidden" animate="show" style={{ display: 'contents' }}>
              {mockOrders.map((order, idx) => (
                <motion.tr
                  key={order.id}
                  variants={rowVariants}
                  className="border-b border-onLight/5 hover:bg-onLight/3 transition-all duration-300"
                  style={{ display: 'contents' }}
                  whileHover={{ scale: 1.02 }}
                >
                  <td className="px-4 md:px-6 py-4">
                    <motion.div
                      className="flex items-center gap-3"
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    >
                      <motion.div
                        className={`w-10 h-10 bg-gradient-to-br ${order.color} rounded-lg flex items-center justify-center shadow-md`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                      >
                        <ShoppingBag size={18} className="text-white" />
                      </motion.div>
                      <span className="text-sm font-medium text-onLight truncate">{order.product}</span>
                    </motion.div>
                  </td>
                  <td className="px-4 md:px-6 py-4 text-sm text-onLight/70 hidden md:table-cell font-mono">{order.id}</td>
                  <td className="px-4 md:px-6 py-4 text-sm text-onLight/70 hidden lg:table-cell">{order.customer}</td>
                  <td className="px-4 md:px-6 py-4 text-sm text-onLight/70 hidden sm:table-cell">{order.date}</td>
                  <td className="px-4 md:px-6 py-4 text-sm font-semibold text-onLight">{order.price}</td>
                  <td className="px-4 md:px-6 py-4">
                    <motion.span
                      className={cn('text-xs font-semibold px-3 py-1.5 rounded-full inline-block', getStatusColor(order.status))}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {order.status}
                    </motion.span>
                  </td>
                </motion.tr>
              ))}
            </motion.tr>
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <motion.div
        className="relative z-10 px-4 md:px-6 py-4 border-t border-onLight/10 bg-gradient-to-r from-white/50 to-white/30 flex items-center justify-between"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-xs text-onLight/50">Showing latest 6 orders</p>
        <motion.button
          className="text-xs font-semibold text-leaf hover:text-leaf-dim transition-colors flex items-center gap-1"
          whileHover={{ gap: '0.5rem' }}
        >
          View all
          <TrendingUp size={14} />
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
