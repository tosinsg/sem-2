import { motion } from 'framer-motion'
import { Flame, Award } from 'lucide-react'

const topItems = [
  { name: 'Jacket', percentage: 78, gradient: 'from-purple-500 to-purple-600' },
  { name: 'Hoodie', percentage: 95, gradient: 'from-amber-500 to-amber-600' },
  { name: 'Sweater', percentage: 85, gradient: 'from-pink-500 to-pink-600' },
  { name: 'T-Shirt', percentage: 60, gradient: 'from-emerald-500 to-emerald-600' },
  { name: 'Cap', percentage: 50, gradient: 'from-blue-500 to-blue-600' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.4,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 },
  },
}

export default function VendorTopItems({ verified }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
      className="relative bg-gradient-to-br from-white to-white/50 rounded-2xl p-6 border border-onLight/10 h-full backdrop-blur-sm overflow-hidden"
    >
      {/* Background glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-amber/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        animate={{
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* Header */}
      <motion.div
        className="relative z-10 flex items-center gap-2 mb-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <motion.div
          animate={{ rotate: [0, 20, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Flame size={20} className="text-amber" />
        </motion.div>
        <h3 className="font-display text-lg font-semibold text-onLight">Top Sold Items</h3>
      </motion.div>

      {/* Items */}
      <motion.div className="relative z-10 space-y-5" variants={containerVariants} initial="hidden" animate="show">
        {topItems.map((item, idx) => (
          <motion.div
            key={item.name}
            variants={itemVariants}
            whileHover={{ x: 4 }}
            className="group"
          >
            {/* Item header */}
            <motion.div
              className="flex items-center justify-between mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 + idx * 0.1 }}
            >
              <div className="flex items-center gap-2">
                {idx === 1 && (
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Award size={16} className="text-amber" />
                  </motion.div>
                )}
                <span className="text-sm font-medium text-onLight">{item.name}</span>
              </div>
              <motion.span
                className="text-xs font-bold bg-gradient-to-r from-onLight to-onLight/60 bg-clip-text text-transparent"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ delay: 0.6 + idx * 0.1, duration: 1.5, repeat: Infinity }}
              >
                {item.percentage}%
              </motion.span>
            </motion.div>

            {/* Progress bar container */}
            <div className="w-full bg-onLight/8 rounded-full h-3 overflow-hidden shadow-inner">
              {/* Background shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ['0%', '100%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: idx * 0.1,
                }}
              />

              {/* Progress fill */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.percentage}%` }}
                transition={{
                  delay: 0.5 + idx * 0.1,
                  duration: 1,
                  ease: 'easeOut',
                }}
                className={`h-full bg-gradient-to-r ${item.gradient} rounded-full shadow-lg relative`}
              >
                {/* Inner shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/30 via-transparent to-transparent rounded-full"
                  animate={{
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: 0.5 + idx * 0.1,
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer badge */}
      <motion.div
        className="relative z-10 mt-6 pt-4 border-t border-onLight/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center justify-between text-xs">
          <span className="text-onLight/50">This Month</span>
          <motion.span
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-emerald/20 text-emerald font-semibold"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-emerald"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            Trending
          </motion.span>
        </div>
      </motion.div>
    </motion.div>
  )
}
