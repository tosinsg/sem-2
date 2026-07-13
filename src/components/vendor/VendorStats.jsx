import { motion } from 'framer-motion'
import { Users, Package, ShoppingCart, TrendingUp } from 'lucide-react'

const stats = [
  {
    icon: Users,
    label: 'Total Customers',
    value: '2000+',
    gradient: 'from-purple-500/20 to-purple-600/10',
    iconGradient: 'from-purple-500 to-purple-600',
    lightIcon: 'bg-purple-100',
    darkIcon: 'text-purple-600',
  },
  {
    icon: Package,
    label: 'Total Products',
    value: '140+',
    gradient: 'from-amber-500/20 to-amber-600/10',
    iconGradient: 'from-amber-500 to-amber-600',
    lightIcon: 'bg-amber-100',
    darkIcon: 'text-amber-600',
  },
  {
    icon: ShoppingCart,
    label: 'Total Orders',
    value: '1600+',
    gradient: 'from-coral/20 to-coral/10',
    iconGradient: 'from-coral to-red-600',
    lightIcon: 'bg-coral/10',
    darkIcon: 'text-coral',
  },
  {
    icon: TrendingUp,
    label: 'Total Sales',
    value: '2000+',
    gradient: 'from-emerald/20 to-emerald/10',
    iconGradient: 'from-emerald to-green-600',
    lightIcon: 'bg-emerald/10',
    darkIcon: 'text-emerald',
  },
]

export default function VendorStats({ verified }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  }

  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {stats.map((stat, idx) => {
        const Icon = stat.icon
        return (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className={`relative group bg-gradient-to-br ${stat.gradient} rounded-2xl p-6 border border-onLight/10 backdrop-blur-sm overflow-hidden`}
            whileHover={{ y: -4, transition: { duration: 0.3 } }}
          >
            {/* Animated background glow */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
              initial={false}
            />

            {/* Background animation circle */}
            <motion.div
              className="absolute -right-12 -top-12 w-32 h-32 bg-white/5 rounded-full blur-3xl"
              animate={{
                x: [0, 20, 0],
                y: [0, -20, 0],
              }}
              transition={{
                duration: 6 + idx,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            <div className="relative flex items-start justify-between">
              <div className="flex-1">
                <motion.p
                  className="text-onLight/60 text-sm mb-3 font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + idx * 0.12 }}
                >
                  {stat.label}
                </motion.p>
                <motion.p
                  className="font-display text-3xl md:text-4xl font-bold text-onLight"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + idx * 0.12, type: 'spring' }}
                >
                  {stat.value}
                </motion.p>
              </div>

              {/* Icon Container */}
              <motion.div
                className={`bg-gradient-to-br ${stat.iconGradient} p-4 rounded-xl shadow-lg flex items-center justify-center flex-shrink-0`}
                animate={{
                  rotateZ: [0, 5, -5, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 4 + idx * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                whileHover={{ scale: 1.15, rotateZ: 10 }}
              >
                <Icon size={28} className="text-white" />
              </motion.div>
            </div>

            {/* Bottom accent line */}
            <motion.div
              className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${stat.iconGradient}`}
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: 0.5 + idx * 0.12, duration: 0.8 }}
            />
          </motion.div>
        )
      })}
    </motion.div>
  )
}
