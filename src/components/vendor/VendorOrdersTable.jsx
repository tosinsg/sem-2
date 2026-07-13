import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const mockOrders = [
  {
    id: '#202394',
    product: 'Blue Hoodie',
    customer: 'Rion Ahmed',
    date: '1 Jun 24',
    price: 'Tk 1500',
    status: 'Completed',
  },
  {
    id: '#202395',
    product: 'Red Hoodie',
    customer: 'Doriene Robertson',
    date: '2 Jun 24',
    price: 'Tk 1800',
    status: 'Pending',
  },
  {
    id: '#202396',
    product: 'White Hoodie',
    customer: 'Leslie Alexander',
    date: '3 Jun 24',
    price: 'Tk 500',
    status: 'Completed',
  },
  {
    id: '#202397',
    product: 'Brown Hoodie',
    customer: 'Ralph Edwards',
    date: '4 Jun 24',
    price: 'Tk1800',
    status: 'Completed',
  },
  {
    id: '#202398',
    product: 'Black Hoodie',
    customer: 'Ronald Richards',
    date: '5 Jun 24',
    price: 'Tk 2500',
    status: 'Pending',
  },
  {
    id: '#202399',
    product: 'Gray Hoodie',
    customer: 'Devon Lane',
    date: '6 Jun 24',
    price: 'Tk 700',
    status: 'pending',
  },
]

const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case 'completed':
      return 'bg-emerald/10 text-emerald'
    case 'pending':
      return 'bg-amber/10 text-amber'
    case 'cancelled':
      return 'bg-coral/10 text-coral'
    default:
      return 'bg-onLight/10 text-onLight'
  }
}

export default function VendorOrdersTable({ verified }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-2xl border border-onLight/10 overflow-hidden"
    >
      {/* Header */}
      <div className="px-6 py-4 border-b border-onLight/10">
        <h3 className="font-display text-lg font-semibold text-onLight">All Orders</h3>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-onLight/10">
              <th className="px-6 py-4 text-left text-xs font-semibold text-onLight/60 uppercase tracking-wide">Product</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-onLight/60 uppercase tracking-wide">Orders ID</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-onLight/60 uppercase tracking-wide">Customer Name</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-onLight/60 uppercase tracking-wide">Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-onLight/60 uppercase tracking-wide">Price</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-onLight/60 uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockOrders.map((order, idx) => (
              <tr
                key={order.id}
                className="border-b border-onLight/5 hover:bg-onLight/2 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-onLight/10 rounded-lg flex items-center justify-center">
                      <span className="text-xs font-semibold text-onLight/50">{order.product.charAt(0)}</span>
                    </div>
                    <span className="text-sm font-medium text-onLight">{order.product}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-onLight/70">{order.id}</td>
                <td className="px-6 py-4 text-sm text-onLight/70">{order.customer}</td>
                <td className="px-6 py-4 text-sm text-onLight/70">{order.date}</td>
                <td className="px-6 py-4 text-sm font-medium text-onLight">{order.price}</td>
                <td className="px-6 py-4">
                  <span className={cn('text-xs font-semibold px-3 py-1 rounded-full', getStatusColor(order.status))}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
