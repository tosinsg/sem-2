import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'

export default function VendorCharts({ verified }) {
  // Mock data for Sales Trend
  const salesTrendData = [
    { month: 'Jan', current: 20, last: 15 },
    { month: 'Feb', current: 25, last: 18 },
    { month: 'Mar', current: 22, last: 20 },
    { month: 'Apr', current: 30, last: 22 },
    { month: 'May', current: 35, last: 25 },
    { month: 'Jun', current: 40, last: 30 },
    { month: 'Jul', current: 45, last: 28 },
    { month: 'Aug', current: 38, last: 32 },
    { month: 'Sep', current: 42, last: 35 },
    { month: 'Oct', current: 48, last: 32 },
    { month: 'Nov', current: 50, last: 28 },
    { month: 'Dec', current: 55, last: 25 },
  ]

  const maxValue = 60
  const chartHeight = 200

  const chartVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  }

  const barVariants = {
    hidden: { scaleY: 0 },
    show: (i) => ({
      scaleY: 1,
      transition: {
        delay: 0.5 + i * 0.05,
        duration: 0.6,
        ease: 'easeOut',
      },
    }),
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Sales Trend Chart */}
      <motion.div
        variants={chartVariants}
        initial="hidden"
        animate="show"
        className="relative bg-gradient-to-br from-white to-white/50 rounded-2xl p-6 border border-onLight/10 backdrop-blur-sm overflow-hidden"
      >
        {/* Background glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-leaf/5 to-transparent opacity-50"
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <motion.h3
              className="font-display text-lg font-semibold text-onLight flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <TrendingUp size={20} className="text-leaf" />
              Sales Trend
            </motion.h3>
            <motion.div
              className="flex gap-4 text-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-3 h-3 bg-leaf rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-onLight/60">Current year</span>
              </div>
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-3 h-3 bg-coral rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
                />
                <span className="text-onLight/60">Last year</span>
              </div>
            </motion.div>
          </div>

          <div className="flex items-end justify-between h-48 gap-1">
            {salesTrendData.map((data, idx) => {
              const currentHeight = (data.current / maxValue) * 100
              const lastHeight = (data.last / maxValue) * 100

              return (
                <motion.div key={data.month} className="flex-1 flex flex-col items-center gap-1" custom={idx} initial="hidden" animate="show" variants={barVariants}>
                  <div className="flex gap-1 items-end h-32 w-full">
                    <motion.div
                      className="flex-1 bg-gradient-to-t from-leaf to-leaf/40 rounded-t shadow-md"
                      style={{ height: `${currentHeight}%` }}
                      whileHover={{
                        backgroundColor: '#3FBF6B',
                        boxShadow: '0 0 20px rgba(63, 191, 107, 0.4)',
                      }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    />
                    <motion.div
                      className="flex-1 bg-gradient-to-t from-coral to-coral/40 rounded-t shadow-md"
                      style={{ height: `${lastHeight}%` }}
                      whileHover={{
                        backgroundColor: '#E5484D',
                        boxShadow: '0 0 20px rgba(229, 72, 77, 0.4)',
                      }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    />
                  </div>
                  <motion.span
                    className="text-xs text-onLight/50 mt-2 font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 + idx * 0.05 }}
                  >
                    {data.month}
                  </motion.span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>

      {/* Product Views Chart */}
      <motion.div
        variants={chartVariants}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.1 }}
        className="relative bg-gradient-to-br from-white to-white/50 rounded-2xl p-6 border border-onLight/10 backdrop-blur-sm overflow-hidden"
      >
        {/* Background glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-amber/5 to-transparent opacity-50"
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <motion.h3
              className="font-display text-lg font-semibold text-onLight flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <TrendingUp size={20} className="text-amber" />
              Product Views
            </motion.h3>
            <motion.div
              className="text-xs text-onLight/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <span className="text-leaf font-medium">This Week</span>
              <span className="text-onLight/30 mx-2">•</span>
              <span className="text-onLight/50">Last Week</span>
            </motion.div>
          </div>

          <div className="flex items-end justify-between h-48 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, idx) => {
              const thisWeekValues = [12, 15, 10, 14, 13, 16, 11]
              const lastWeekValues = [10, 12, 11, 13, 12, 14, 10]

              return (
                <motion.div key={day} className="flex-1 flex flex-col items-center gap-1" custom={idx} initial="hidden" animate="show" variants={barVariants}>
                  <div className="flex gap-1 items-end h-32 w-full">
                    <motion.div
                      className="flex-1 bg-gradient-to-t from-leaf to-leaf/40 rounded-t shadow-md"
                      style={{ height: `${(thisWeekValues[idx] / 16) * 100}%` }}
                      whileHover={{
                        boxShadow: '0 0 20px rgba(63, 191, 107, 0.4)',
                      }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    />
                    <motion.div
                      className="flex-1 bg-gradient-to-t from-coral to-coral/40 rounded-t shadow-md"
                      style={{ height: `${(lastWeekValues[idx] / 16) * 100}%` }}
                      whileHover={{
                        boxShadow: '0 0 20px rgba(229, 72, 77, 0.4)',
                      }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    />
                  </div>
                  <motion.span
                    className="text-xs text-onLight/50 mt-2 font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 + idx * 0.05 }}
                  >
                    {day}
                  </motion.span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
