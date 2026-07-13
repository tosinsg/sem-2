import { motion } from 'framer-motion'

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

  // Normalize data for visualization
  const maxValue = 60
  const chartHeight = 200

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Sales Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 border border-onLight/10"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-lg font-semibold text-onLight">Sales Trend</h3>
          <div className="flex gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-leaf rounded-full"></div>
              <span className="text-onLight/60">Current year</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-coral rounded-full"></div>
              <span className="text-onLight/60">Last year</span>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between h-48 gap-1">
          {salesTrendData.map((data) => {
            const currentHeight = (data.current / maxValue) * 100
            const lastHeight = (data.last / maxValue) * 100

            return (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-1">
                <div className="flex gap-1 items-end h-32">
                  <div
                    className="flex-1 bg-leaf/40 rounded-t transition-all hover:bg-leaf/60"
                    style={{ height: `${currentHeight}%` }}
                  ></div>
                  <div
                    className="flex-1 bg-coral/40 rounded-t transition-all hover:bg-coral/60"
                    style={{ height: `${lastHeight}%` }}
                  ></div>
                </div>
                <span className="text-xs text-onLight/50 mt-2">{data.month}</span>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* Product Views Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-6 border border-onLight/10"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-lg font-semibold text-onLight">Product Views</h3>
          <div className="text-xs text-onLight/50">
            <span className="text-leaf font-medium">This Week</span>
            <span className="text-onLight/30 mx-2">•</span>
            <span className="text-onLight/50">Last Week</span>
          </div>
        </div>

        <div className="flex items-end justify-between h-48 gap-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, idx) => {
            const thisWeekValues = [12, 15, 10, 14, 13, 16, 11]
            const lastWeekValues = [10, 12, 11, 13, 12, 14, 10]

            return (
              <div key={day} className="flex-1 flex flex-col items-center gap-1">
                <div className="flex gap-1 items-end h-32 w-full">
                  <div
                    className="flex-1 bg-leaf rounded-t transition-all hover:bg-leaf-dim"
                    style={{ height: `${(thisWeekValues[idx] / 16) * 100}%` }}
                  ></div>
                  <div
                    className="flex-1 bg-coral rounded-t transition-all hover:bg-coral/80"
                    style={{ height: `${(lastWeekValues[idx] / 16) * 100}%` }}
                  ></div>
                </div>
                <span className="text-xs text-onLight/50 mt-2">{day}</span>
              </div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
