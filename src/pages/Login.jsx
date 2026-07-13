import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Button from '@/components/ui/Button'
import { Field, Input } from '@/components/ui/Input'
import Product3DWall from '@/components/auth/Product3DWall'
import { verifyOtpSuccess } from '@/store/slices/authSlice'

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector((s) => s.auth.user)

  function handleSubmit(e) {
    e.preventDefault()
    if (user) {
      dispatch(verifyOtpSuccess())
      navigate(
        user.role === 'vendor'
          ? '/vendor/dashboard'
          : user.role === 'customer'
            ? '/customer/dashboard'
            : '/role-confirmation',
      )
    } else {
      navigate('/register')
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      <Product3DWall />
      <Navbar />
      <div className="relative z-30 container-page py-24 flex justify-center min-h-[calc(100vh-80px)] items-center">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full max-w-sm backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl"
        >
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-display text-3xl font-bold mb-8 text-center text-white"
          >
            Log in
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <Field label="Email">
              <Input
                type="email"
                placeholder="you@email.com"
                className="bg-white/10 border-white/20 text-white placeholder-white/50"
                required
              />
            </Field>
            <Field label="Password">
              <Input
                type="password"
                placeholder="••••••••"
                className="bg-white/10 border-white/20 text-white placeholder-white/50"
                required
              />
            </Field>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Button
              type="submit"
              size="lg"
              className="w-full mt-8 bg-gradient-to-r from-leaf to-emerald hover:shadow-lg hover:shadow-leaf/50 transition-all"
            >
              Log in
            </Button>
          </motion.div>
        </motion.form>
      </div>
    </div>
  )
}
