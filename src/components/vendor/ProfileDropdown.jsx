import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { Settings, LogOut, Crown, Sparkles, Check } from 'lucide-react'
import ProfileEditModal from './ProfileEditModal'
import SettingsModal from './SettingsModal'
import { logout } from '@/store/slices/authSlice'

const dropdownVariants = {
  hidden: { opacity: 0, y: -10, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 25 },
  },
  exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.2 } },
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, type: 'spring', stiffness: 100 },
  }),
}

export default function ProfileDropdown({ user, onClose }) {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [showEditModal, setShowEditModal] = useState(false)
  const [showPremiumModal, setShowPremiumModal] = useState(false)
  const [showSettingsModal, setShowSettingsModal] = useState(false)
  const isPremium = user?.subscription?.plan === 'premium'

  const handleLogout = () => {
    dispatch(logout())
    onClose()
    navigate('/')
  }

  return (
    <>
      <motion.div
        variants={dropdownVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="absolute top-full right-0 mt-2 w-80 bg-white rounded-2xl border border-onLight/10 shadow-xl overflow-hidden z-50"
      >
        {/* Header with avatar */}
        <motion.div
          className="bg-gradient-to-r from-leaf/10 to-emerald/10 p-4 border-b border-onLight/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-3">
            <motion.div
              className="w-12 h-12 bg-gradient-to-br from-leaf to-emerald rounded-full flex items-center justify-center text-white font-semibold shadow-lg"
              whileHover={{ scale: 1.1 }}
            >
              {user?.name?.charAt(0) || 'V'}
            </motion.div>
            <div className="flex-1">
              <p className="font-semibold text-onLight">{user?.name || 'Vendor'}</p>
              <p className="text-xs text-onLight/50">{user?.email}</p>
              {isPremium && (
                <motion.div
                  className="flex items-center gap-1 mt-1 text-xs text-amber font-semibold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <Crown size={12} />
                  Premium Member
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Menu Items */}
        <motion.div className="py-2">
          {/* Edit Profile */}
          <motion.button
            custom={0}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            onClick={() => {
              setShowEditModal(true)
            }}
            className="w-full px-4 py-3 flex items-center gap-3 hover:bg-onLight/5 transition-colors group"
          >
            <motion.div
              className="w-8 h-8 rounded-lg bg-leaf/10 flex items-center justify-center group-hover:bg-leaf/20 transition-colors"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Settings size={16} className="text-leaf" />
            </motion.div>
            <div className="text-left flex-1">
              <p className="text-sm font-medium text-onLight">Edit Profile</p>
              <p className="text-xs text-onLight/50">Update your info</p>
            </div>
          </motion.button>

          {/* Settings */}
          <motion.button
            custom={0.5}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            onClick={() => {
              setShowSettingsModal(true)
            }}
            className="w-full px-4 py-3 flex items-center gap-3 hover:bg-onLight/5 transition-colors group"
          >
            <motion.div
              className="w-8 h-8 rounded-lg bg-onLight/10 flex items-center justify-center group-hover:bg-onLight/20 transition-colors"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Settings size={16} className="text-onLight/70" />
            </motion.div>
            <div className="text-left flex-1">
              <p className="text-sm font-medium text-onLight">Settings</p>
              <p className="text-xs text-onLight/50">Account preferences</p>
            </div>
          </motion.button>

          {/* Premium Upgrade */}
          {!isPremium && (
            <motion.button
              custom={1}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              onClick={() => {
                setShowPremiumModal(true)
                onClose()
              }}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-amber/5 transition-colors group"
            >
              <motion.div
                className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber to-orange-500 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-amber/30 transition-all"
                whileHover={{ scale: 1.1, rotate: 10 }}
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Crown size={16} className="text-white" />
              </motion.div>
              <div className="text-left flex-1">
                <p className="text-sm font-medium text-amber">Upgrade to Premium</p>
                <p className="text-xs text-onLight/50">Unlock benefits</p>
              </div>
              <motion.span
                className="text-xs bg-amber/20 text-amber font-semibold px-2 py-1 rounded-full"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                New
              </motion.span>
            </motion.button>
          )}

          {/* Divider */}
          <div className="my-2 border-t border-onLight/10" />

          {/* Logout */}
          <motion.button
            custom={isPremium ? 2 : 3}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            onClick={handleLogout}
            className="w-full px-4 py-3 flex items-center gap-3 hover:bg-coral/5 transition-colors group"
          >
            <motion.div
              className="w-8 h-8 rounded-lg bg-coral/10 flex items-center justify-center group-hover:bg-coral/20 transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <LogOut size={16} className="text-coral" />
            </motion.div>
            <div className="text-left flex-1">
              <p className="text-sm font-medium text-coral">Log Out</p>
              <p className="text-xs text-onLight/50">Sign out of account</p>
            </div>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Modals */}
      <AnimatePresence>
        {showEditModal && <ProfileEditModal user={user} onClose={() => setShowEditModal(false)} />}
        {showPremiumModal && <PremiumUpgradeModal onClose={() => setShowPremiumModal(false)} />}
        {showSettingsModal && <SettingsModal onClose={() => setShowSettingsModal(false)} />}
      </AnimatePresence>
    </>
  )
}

function PremiumUpgradeModal({ onClose }) {
  const premiumBenefits = [
    { icon: Sparkles, title: 'Unlimited Products', desc: 'Add unlimited products to your store' },
    { icon: Sparkles, title: 'Advanced Analytics', desc: 'Deep insights into customer behavior' },
    { icon: Sparkles, title: 'Priority Support', desc: '24/7 dedicated customer support' },
    { icon: Sparkles, title: 'Custom Branding', desc: 'Personalized store appearance' },
    { icon: Sparkles, title: 'Marketing Tools', desc: 'Email campaigns & promotions' },
    { icon: Sparkles, title: 'No Commission Fee', desc: '0% transaction fees on sales' },
  ]

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
  }

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden"
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <motion.div
          className="relative bg-gradient-to-r from-amber/20 via-orange-500/20 to-coral/20 p-8 border-b border-onLight/10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <motion.div
            className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-amber to-orange-500 rounded-full flex items-center justify-center"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Crown size={24} className="text-white" />
          </motion.div>

          <h2 className="text-3xl font-bold text-onLight mb-2">Go Premium</h2>
          <p className="text-onLight/70">Unlock exclusive features to grow your business faster</p>
        </motion.div>

        {/* Content */}
        <div className="p-8">
          {/* Pricing */}
          <motion.div
            className="mb-8 p-6 bg-gradient-to-br from-amber/10 to-orange-500/10 rounded-2xl border border-amber/20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-bold text-onLight">$29</span>
              <span className="text-onLight/60">/month</span>
            </div>
            <p className="text-sm text-onLight/70 mb-4">Or save 20% with annual billing - $278/year</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-amber to-orange-500 text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-shadow"
            >
              Upgrade Now
            </motion.button>
          </motion.div>

          {/* Benefits Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1,
                  delayChildren: 0.3,
                },
              },
            }}
            initial="hidden"
            animate="visible"
          >
            {premiumBenefits.map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={idx}
                  className="p-4 rounded-xl border border-emerald/20 bg-emerald/5 hover:bg-emerald/10 transition-colors"
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  whileHover={{ x: 4 }}
                >
                  <div className="flex items-start gap-3">
                    <motion.div
                      className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald to-green-600 flex items-center justify-center flex-shrink-0 mt-0.5"
                      whileHover={{ scale: 1.1, rotate: 10 }}
                    >
                      <Check size={16} className="text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-onLight">{benefit.title}</p>
                      <p className="text-xs text-onLight/60 mt-0.5">{benefit.desc}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Money Back Guarantee */}
          <motion.div
            className="p-4 bg-emerald/5 border border-emerald/20 rounded-xl text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-sm text-onLight/70">
              <span className="font-semibold text-emerald">30-day money-back guarantee</span> if you&apos;re not satisfied
            </p>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="px-8 py-4 border-t border-onLight/10 flex items-center gap-3 justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <button
            onClick={onClose}
            className="px-6 py-2 text-onLight/70 hover:bg-onLight/5 rounded-lg transition-colors font-medium"
          >
            Not Now
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-gradient-to-r from-leaf to-emerald text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
          >
            Upgrade Now
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
