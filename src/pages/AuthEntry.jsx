import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Button from '@/components/ui/Button'
import Product3DWall from '@/components/auth/Product3DWall'
import { setRegistrationIntent } from '@/store/slices/authSlice'

export default function AuthEntry() {
  const [params] = useSearchParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    // e.g. /auth?intent=customer when the link came from a product page
    const intent = params.get('intent')
    if (intent) dispatch(setRegistrationIntent(intent))
  }, [params, dispatch])

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      <Product3DWall />
      <Navbar />
      <div className="relative z-30 container-page py-24 flex justify-center min-h-[calc(100vh-80px)] items-center">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full max-w-md text-center backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl"
        >
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-display text-4xl font-bold mb-3 text-white"
          >
            Welcome to Aro
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/80 mb-10 text-base leading-relaxed"
          >
            One account, whichever way you want to use it — as a shopper or as a vendor.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-3"
          >
            <Button
              size="lg"
              onClick={() => navigate('/register')}
              className="w-full bg-gradient-to-r from-leaf to-emerald hover:shadow-lg hover:shadow-leaf/50 transition-all"
            >
              Create an account
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/login')}
              className="w-full border-white/30 text-white hover:bg-white/10"
            >
              Log in
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
