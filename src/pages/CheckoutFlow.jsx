import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Button from '@/components/ui/Button'
import { Field, Input } from '@/components/ui/Input'
import ProgressBar from '@/components/ui/ProgressBar'
import { clearCart } from '@/store/slices/catalogSlice'

const steps = ['Delivery', 'Payment', 'Confirm']

export default function CheckoutFlow() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cart = useSelector((s) => s.catalog.cart)
  const products = useSelector((s) => s.catalog.products)
  const [step, setStep] = useState(1)
  const [placed, setPlaced] = useState(false)

  const total = cart.reduce((sum, c) => {
    const p = products.find((p) => p.id === c.productId)
    return sum + (p ? p.price * c.quantity : 0)
  }, 0)

  function placeOrder() {
    dispatch(clearCart())
    setPlaced(true)
  }

  if (placed) {
    return (
      <div className="min-h-screen bg-paper">
        <Navbar />
        <div className="container-page py-24 text-center flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="size-16 rounded-full bg-emerald/15 flex items-center justify-center mb-6"
          >
            <Check size={28} className="text-emerald" />
          </motion.div>
          <h1 className="font-display text-3xl font-semibold mb-2">Order placed</h1>
          <p className="text-onLight/50 mb-8">We'll email you a confirmation shortly.</p>
          <Button size="lg" onClick={() => navigate('/customer/dashboard')}>
            Back to dashboard
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <div className="container-page py-14 grid md:grid-cols-[1fr_320px] gap-12">
        <div className="max-w-lg">
          <ProgressBar step={step} total={3} />
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="mt-8 space-y-5">
                <h2 className="font-display text-2xl font-semibold mb-4">Delivery address</h2>
                <Field label="Full name"><Input placeholder="Ada Obi" /></Field>
                <Field label="Address"><Input placeholder="Street, city, state" /></Field>
                <Field label="Phone"><Input placeholder="+234 800 000 0000" /></Field>
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="mt-8 space-y-5">
                <h2 className="font-display text-2xl font-semibold mb-4">Payment</h2>
                <Field label="Card number"><Input placeholder="4242 4242 4242 4242" /></Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Expiry"><Input placeholder="MM/YY" /></Field>
                  <Field label="CVC"><Input placeholder="123" /></Field>
                </div>
              </motion.div>
            )}
            {step === 3 && (
              <motion.div key="3" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="mt-8">
                <h2 className="font-display text-2xl font-semibold mb-4">Review your order</h2>
                <div className="flex flex-col gap-2">
                  {cart.map((c) => {
                    const p = products.find((p) => p.id === c.productId)
                    if (!p) return null
                    return (
                      <div key={c.productId} className="flex justify-between text-sm bg-white border border-onLight/10 rounded-lg p-3">
                        <span>{p.name} × {c.quantity}</span>
                        <span>₦{(p.price * c.quantity).toLocaleString()}</span>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between mt-10">
            {step > 1 ? (
              <Button variant="outline" onClick={() => setStep(step - 1)}>Back</Button>
            ) : <span />}
            <Button onClick={() => (step < 3 ? setStep(step + 1) : placeOrder())}>
              {step < 3 ? 'Continue' : 'Place order'}
            </Button>
          </div>
        </div>

        <aside className="bg-white border border-onLight/10 rounded-2xl p-6 h-fit">
          <h3 className="font-semibold text-sm mb-4">Order summary</h3>
          <div className="flex justify-between text-sm text-onLight/60 mb-2">
            <span>Items</span><span>{cart.reduce((a, c) => a + c.quantity, 0)}</span>
          </div>
          <div className="flex justify-between font-semibold pt-3 border-t border-onLight/10">
            <span>Total</span><span>₦{total.toLocaleString()}</span>
          </div>
        </aside>
      </div>
    </div>
  )
}
