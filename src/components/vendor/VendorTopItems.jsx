import { motion } from 'framer-motion'

const topItems = [
  { name: 'Jacket', percentage: 78 },
  { name: 'Jocket', percentage: 95 },
  { name: 'Sweater', percentage: 85 },
  { name: 'T-Shirt', percentage: 60 },
  { name: 'Cap', percentage: 50 },
]

const colors = [
  'bg-purple-400',
  'bg-yellow-400',
  'bg-orange-400',
  'bg-green-400',
  'bg-blue-400',
]

export default function VendorTopItems({ verified }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-2xl p-6 border border-onLight/10 h-full"
    >
      <h3 className="font-display text-lg font-semibold text-onLight mb-6">Top Sold Items</h3>

      <div className="space-y-5">
        {topItems.map((item, idx) => (
          <div key={item.name}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-onLight">{item.name}</span>
              <span className="text-xs font-semibold text-onLight/60">{item.percentage}%</span>
            </div>
            <div className="w-full bg-onLight/10 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.percentage}%` }}
                transition={{ delay: 0.4 + idx * 0.1, duration: 0.8 }}
                className={`h-full ${colors[idx]} rounded-full`}
              ></motion.div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
