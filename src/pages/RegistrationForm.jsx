import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Button from '@/components/ui/Button'
import { Field, Input, Select } from '@/components/ui/Input'
import Product3DWall from '@/components/auth/Product3DWall'
import { registerStart } from '@/store/slices/authSlice'
import { ShieldCheck } from 'lucide-react'

const idTypes = ['National ID (NIN)', 'International Passport', "Driver's License", 'Voter\'s Card']

export default function RegistrationForm() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [captchaChecked, setCaptchaChecked] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    idType: idTypes[0],
    idNumber: '',
    dob: '',
    address: '',
  })

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = {}
    if (!form.name) nextErrors.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email.'
    if (form.password.length < 8) nextErrors.password = 'Use at least 8 characters.'
    if (!form.phone) nextErrors.phone = 'Enter a phone number.'
    if (!form.idNumber) nextErrors.idNumber = 'ID number is required.'
    if (!form.dob) nextErrors.dob = 'Date of birth is required.'
    if (!form.address) nextErrors.address = 'Enter your address.'
    if (!captchaChecked) nextErrors.captcha = 'Confirm you\'re not a robot.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    // Account created (unverified) -> OTP emailed
    dispatch(registerStart({ id: `u-${Date.now()}`, ...form }))
    navigate('/verify-otp')
  }

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      <Product3DWall />
      <Navbar />
      <div className="relative z-30 container-page py-16 flex justify-center">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full max-w-xl backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-8 md:p-10 shadow-2xl"
        >
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-display text-3xl font-bold mb-1 text-white"
          >
            Create your account
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/70 mb-8 text-sm"
          >
            We collect a few identity details now so verification never blocks you later.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, staggerChildren: 0.05 }}
            className="grid md:grid-cols-2 gap-5"
          >
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Field label="Full name" error={errors.name} dark>
                <Input dark value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Ada Obi" />
              </Field>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Field label="Email" error={errors.email} dark>
                <Input dark type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="ada@email.com" />
              </Field>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Field label="Password" error={errors.password} hint="At least 8 characters" dark>
                <Input dark type="password" value={form.password} onChange={(e) => update('password', e.target.value)} placeholder="••••••••" />
              </Field>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Field label="Phone number" error={errors.phone} dark>
                <Input dark value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+234 800 000 0000" />
              </Field>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Field label="ID type" dark>
                <Select dark value={form.idType} onChange={(e) => update('idType', e.target.value)}>
                  {idTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </Select>
              </Field>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Field label="ID number" error={errors.idNumber} dark>
                <Input dark value={form.idNumber} onChange={(e) => update('idNumber', e.target.value)} placeholder="00000000000" />
              </Field>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Field label="Date of birth" error={errors.dob} dark>
                <Input dark type="date" value={form.dob} onChange={(e) => update('dob', e.target.value)} />
              </Field>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Field label="Address" error={errors.address} dark>
                <Input dark value={form.address} onChange={(e) => update('address', e.target.value)} placeholder="Street, city, state" />
              </Field>
            </motion.div>
          </motion.div>

          <motion.label
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-7 flex items-center gap-3 p-4 rounded-xl border border-white/20 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors"
          >
            <input
              type="checkbox"
              checked={captchaChecked}
              onChange={(e) => setCaptchaChecked(e.target.checked)}
              className="size-4 accent-leaf"
            />
            <ShieldCheck size={18} className="text-leaf" />
            <span className="text-sm text-white/80">I'm not a robot</span>
          </motion.label>
          {errors.captcha && <span className="block text-xs text-amber mt-1.5">{errors.captcha}</span>}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              type="submit"
              size="lg"
              className="w-full mt-8 bg-gradient-to-r from-leaf to-emerald hover:shadow-lg hover:shadow-leaf/50 transition-all"
            >
              Continue
            </Button>
          </motion.div>
        </motion.form>
      </div>
    </div>
  )
}
