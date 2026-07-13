import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Button from '@/components/ui/Button'
import { Field, Input } from '@/components/ui/Input'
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
    <div className="min-h-screen bg-paper">
      <Navbar />
      <div className="container-page py-24 flex justify-center">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <h1 className="font-display text-3xl font-semibold mb-8 text-center">Log in</h1>
          <div className="space-y-4">
            <Field label="Email"><Input type="email" placeholder="you@email.com" required /></Field>
            <Field label="Password"><Input type="password" placeholder="••••••••" required /></Field>
          </div>
          <Button type="submit" size="lg" className="w-full mt-8">Log in</Button>
        </motion.form>
      </div>
    </div>
  )
}
