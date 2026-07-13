import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Bell, Lock, Eye, Globe, ShieldAlert, Trash2, Check } from 'lucide-react'

const modalVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
  exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
}

export default function SettingsModal({ onClose }) {
  const [activeTab, setActiveTab] = useState('notifications')
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [settings, setSettings] = useState({
    // Notifications
    orderNotifications: true,
    emailNotifications: true,
    promotionalEmails: false,
    weeklyReport: true,
    // Privacy
    profileVisibility: 'public',
    showEmail: false,
    allowMessaging: true,
    // Security
    twoFactorAuth: false,
  })

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSelectChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const handleSave = () => {
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 2000)
  }

  const tabs = [
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Eye },
    { id: 'security', label: 'Security', icon: Lock },
  ]

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 z-[70] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <motion.div
          className="sticky top-0 bg-gradient-to-r from-leaf/10 to-emerald/10 p-6 border-b border-onLight/10 flex items-center justify-between z-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-2xl font-bold text-onLight">Settings</h2>
          <motion.button
            onClick={onClose}
            className="p-2 hover:bg-onLight/10 rounded-lg transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <X size={20} />
          </motion.button>
        </motion.div>

        {/* Success Message */}
        <AnimatePresence>
          {saveSuccess && (
            <motion.div
              className="bg-emerald/20 border-b border-emerald/30 p-4 flex items-center gap-2 text-emerald font-semibold"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <Check size={18} />
              Settings updated successfully!
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <motion.div
          className="px-6 py-4 border-b border-onLight/10 flex gap-2 overflow-x-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all relative flex items-center gap-2 ${
                  activeTab === tab.id ? 'bg-leaf/20 text-leaf' : 'text-onLight/60 hover:text-onLight'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={16} />
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-leaf to-emerald rounded-full"
                    layoutId="activeTab"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            )
          })}
        </motion.div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <AnimatePresence mode="wait">
            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <SettingToggle
                  icon={Bell}
                  title="Order Notifications"
                  description="Get notified when you receive new orders"
                  checked={settings.orderNotifications}
                  onChange={() => handleToggle('orderNotifications')}
                  delay={0.2}
                />

                <SettingToggle
                  icon={Bell}
                  title="Email Notifications"
                  description="Receive important updates via email"
                  checked={settings.emailNotifications}
                  onChange={() => handleToggle('emailNotifications')}
                  delay={0.25}
                />

                <SettingToggle
                  icon={Bell}
                  title="Promotional Emails"
                  description="Get offers and promotions"
                  checked={settings.promotionalEmails}
                  onChange={() => handleToggle('promotionalEmails')}
                  delay={0.3}
                />

                <SettingToggle
                  icon={Globe}
                  title="Weekly Performance Report"
                  description="Receive weekly sales and analytics summary"
                  checked={settings.weeklyReport}
                  onChange={() => handleToggle('weeklyReport')}
                  delay={0.35}
                />
              </motion.div>
            )}

            {/* Privacy Tab */}
            {activeTab === 'privacy' && (
              <motion.div
                key="privacy"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <label className="block text-sm font-semibold text-onLight mb-2">Profile Visibility</label>
                  <select
                    value={settings.profileVisibility}
                    onChange={(e) => handleSelectChange('profileVisibility', e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-onLight/10 focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/30 transition-colors"
                  >
                    <option value="public">Public - Visible to everyone</option>
                    <option value="private">Private - Only visible to customers</option>
                    <option value="hidden">Hidden - Completely hidden</option>
                  </select>
                </motion.div>

                <SettingToggle
                  icon={Eye}
                  title="Show Email Address"
                  description="Display your email on your profile"
                  checked={settings.showEmail}
                  onChange={() => handleToggle('showEmail')}
                  delay={0.25}
                />

                <SettingToggle
                  icon={Eye}
                  title="Allow Customer Messaging"
                  description="Let customers contact you directly"
                  checked={settings.allowMessaging}
                  onChange={() => handleToggle('allowMessaging')}
                  delay={0.3}
                />
              </motion.div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <motion.div
                key="security"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <SettingToggle
                  icon={Lock}
                  title="Two-Factor Authentication"
                  description="Add an extra layer of security to your account"
                  checked={settings.twoFactorAuth}
                  onChange={() => handleToggle('twoFactorAuth')}
                  delay={0.2}
                />

                <motion.div
                  className="p-4 bg-amber/5 border border-amber/20 rounded-xl"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <div className="flex items-start gap-3">
                    <ShieldAlert size={20} className="text-amber flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm text-onLight mb-1">Change Password</p>
                      <p className="text-xs text-onLight/60">Update your account password regularly for better security</p>
                    </div>
                  </div>
                  <motion.button
                    className="mt-3 w-full px-4 py-2 bg-amber/20 text-amber font-medium rounded-lg hover:bg-amber/30 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Change Password
                  </motion.button>
                </motion.div>

                <motion.div
                  className="p-4 bg-coral/5 border border-coral/20 rounded-xl"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex items-start gap-3">
                    <Trash2 size={20} className="text-coral flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm text-onLight mb-1">Delete Account</p>
                      <p className="text-xs text-onLight/60">Permanently delete your account and all associated data</p>
                    </div>
                  </div>
                  <motion.button
                    className="mt-3 w-full px-4 py-2 bg-coral/20 text-coral font-medium rounded-lg hover:bg-coral/30 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Delete Account
                  </motion.button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <motion.div
          className="sticky bottom-0 px-6 py-4 border-t border-onLight/10 bg-white flex items-center justify-end gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <button
            onClick={onClose}
            className="px-6 py-2 text-onLight/70 hover:bg-onLight/5 rounded-lg transition-colors font-medium"
          >
            Close
          </button>
          <motion.button
            onClick={handleSave}
            className="px-6 py-2 bg-gradient-to-r from-leaf to-emerald text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Save Changes
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function SettingToggle({ icon: Icon, title, description, checked, onChange, delay }) {
  return (
    <motion.div
      className="flex items-center justify-between p-4 bg-onLight/5 rounded-xl hover:bg-onLight/10 transition-colors cursor-pointer"
      onClick={onChange}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ x: 4 }}
    >
      <div className="flex items-center gap-3 flex-1">
        <motion.div
          className="w-8 h-8 rounded-lg bg-leaf/20 flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
        >
          <Icon size={16} className="text-leaf" />
        </motion.div>
        <div>
          <p className="font-semibold text-sm text-onLight">{title}</p>
          <p className="text-xs text-onLight/60">{description}</p>
        </div>
      </div>

      {/* Toggle Switch */}
      <motion.div
        className={`w-12 h-6 rounded-full border-2 transition-colors ${
          checked
            ? 'bg-leaf border-leaf'
            : 'bg-onLight/10 border-onLight/20'
        }`}
        animate={{ backgroundColor: checked ? '#3FBF6B' : 'transparent' }}
      >
        <motion.div
          className="w-4 h-4 rounded-full bg-white mt-1"
          animate={{
            x: checked ? 24 : 2,
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </motion.div>
    </motion.div>
  )
}
