import { motion } from 'framer-motion'
import { Users, Package, ShoppingCart, TrendingUp } from 'lucide-react'

const stats = [
  {
    icon: Users,
    label: 'Total Customers',
    value: '2000+',
    color: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    icon: Package,
    label: 'Total Products',
    value: '140+',
    color: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
  },
  {
    icon: ShoppingCart,
    label: 'Total Orders',
    value: '1600+',
    color: 'bg-red-100',
    iconColor: 'text-red-600',
  },
  {
    icon: TrendingUp,
    label: 'Total Sales',
    value: '2000+',
    color: 'bg-green-100',
    iconColor: 'text-green-600',
  },
]

export default function VendorStats({ verified }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className="bg-white rounded-2xl p-6 border border-onLight/10"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-onLight/60 text-sm mb-2">{stat.label}</p>
                <p className="font-display text-3xl font-semibold text-onLight">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <Icon size={24} className={stat.iconColor} />
              </div>
            </div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
