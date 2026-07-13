import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Save, Upload, Check } from 'lucide-react'

const idTypes = ['National ID (NIN)', 'International Passport', "Driver's License", "Voter's Card"]

const modalVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
  exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
}

export default function ProfileEditModal({ user, onClose }) {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    nickname: user?.nickname || '',
    email: user?.email || '',
    phone: user?.phone || '',
    dob: user?.dob || '',
    address: user?.address || '',
    idType: user?.idType || idTypes[0],
    idNumber: user?.idNumber || '',
    bio: user?.bio || '',
    businessName: user?.businessName || '',
  })

  const [activeTab, setActiveTab] = useState('personal')
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: null }))
  }

  const validateForm = () => {
    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Full name is required'
    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) nextErrors.email = 'Valid email required'
    if (!formData.phone) nextErrors.phone = 'Phone number required'
    if (!formData.dob) nextErrors.dob = 'Date of birth required'
    if (!formData.address) nextErrors.address = 'Address required'
    if (!formData.idNumber) nextErrors.idNumber = 'ID number required'
    if (activeTab === 'business' && !formData.businessName) nextErrors.businessName = 'Business name required'
    return nextErrors
  }

  const handleSave = () => {
    const nextErrors = validateForm()
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }
    setSaveSuccess(true)
    setTimeout(() => {
      setSaveSuccess(false)
      onClose()
    }, 2000)
  }

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: '👤' },
    { id: 'identity', label: 'Identity', icon: '📋' },
    { id: 'business', label: 'Business', icon: '🏪' },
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
          <h2 className="text-2xl font-bold text-onLight">Edit Profile</h2>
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
              Profile updated successfully!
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
          {tabs.map((tab, idx) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all relative flex items-center gap-2 ${
                activeTab === tab.id ? 'bg-leaf/20 text-leaf' : 'text-onLight/60 hover:text-onLight'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>{tab.icon}</span>
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-leaf to-emerald rounded-full"
                  layoutId="activeTab"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <AnimatePresence mode="wait">
            {/* Personal Info Tab */}
            {activeTab === 'personal' && (
              <motion.div
                key="personal"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {/* Avatar Upload */}
                <motion.div
                  className="flex items-center gap-4 p-4 bg-onLight/5 rounded-2xl"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-leaf to-emerald rounded-full flex items-center justify-center text-white text-2xl font-semibold flex-shrink-0">
                    {formData.name.charAt(0) || 'V'}
                  </div>
                  <motion.button
                    className="flex items-center gap-2 px-4 py-2 bg-leaf/20 text-leaf rounded-lg font-medium hover:bg-leaf/30 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Upload size={16} />
                    Change Avatar
                  </motion.button>
                </motion.div>

                {/* Full Name */}
                <FormField
                  label="Full Name"
                  value={formData.name}
                  onChange={(v) => handleChange('name', v)}
                  error={errors.name}
                  placeholder="Ada Obi"
                  delay={0.25}
                />

                {/* Nickname */}
                <FormField
                  label="Nickname (Optional)"
                  value={formData.nickname}
                  onChange={(v) => handleChange('nickname', v)}
                  error={errors.nickname}
                  placeholder="What should customers call you?"
                  delay={0.3}
                />

                {/* Email */}
                <FormField
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(v) => handleChange('email', v)}
                  error={errors.email}
                  placeholder="ada@email.com"
                  delay={0.35}
                />

                {/* Phone */}
                <FormField
                  label="Phone Number"
                  value={formData.phone}
                  onChange={(v) => handleChange('phone', v)}
                  error={errors.phone}
                  placeholder="+234 800 000 0000"
                  delay={0.4}
                />

                {/* Bio */}
                <FormField
                  label="Bio (Optional)"
                  value={formData.bio}
                  onChange={(v) => handleChange('bio', v)}
                  error={errors.bio}
                  placeholder="Tell us about yourself..."
                  delay={0.45}
                  textarea
                />
              </motion.div>
            )}

            {/* Identity Tab */}
            {activeTab === 'identity' && (
              <motion.div
                key="identity"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {/* Date of Birth */}
                <FormField
                  label="Date of Birth"
                  type="date"
                  value={formData.dob}
                  onChange={(v) => handleChange('dob', v)}
                  error={errors.dob}
                  delay={0.2}
                />

                {/* ID Type */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <label className="block text-sm font-semibold text-onLight mb-2">ID Type</label>
                  <select
                    value={formData.idType}
                    onChange={(e) => handleChange('idType', e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-onLight/10 focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/30 transition-colors"
                  >
                    {idTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </motion.div>

                {/* ID Number */}
                <FormField
                  label="ID Number"
                  value={formData.idNumber}
                  onChange={(v) => handleChange('idNumber', v)}
                  error={errors.idNumber}
                  placeholder="00000000000"
                  delay={0.3}
                />

                {/* Address */}
                <FormField
                  label="Address"
                  value={formData.address}
                  onChange={(v) => handleChange('address', v)}
                  error={errors.address}
                  placeholder="123 Main Street, Lagos, Nigeria"
                  delay={0.35}
                  textarea
                />
              </motion.div>
            )}

            {/* Business Tab */}
            {activeTab === 'business' && (
              <motion.div
                key="business"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <motion.div
                  className="p-4 bg-amber/5 border border-amber/20 rounded-xl"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <p className="text-sm text-onLight/70">
                    Complete your business information to access advanced selling features and verify your store.
                  </p>
                </motion.div>

                {/* Business Name */}
                <FormField
                  label="Business Name"
                  value={formData.businessName}
                  onChange={(v) => handleChange('businessName', v)}
                  error={errors.businessName}
                  placeholder="Your Store Name"
                  delay={0.25}
                />

                {/* Business Stats */}
                <motion.div
                  className="grid grid-cols-2 gap-4 p-4 bg-onLight/5 rounded-xl"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div>
                    <p className="text-xs text-onLight/60 mb-1">Verification Status</p>
                    <p className="font-semibold text-leaf">Pending</p>
                  </div>
                  <div>
                    <p className="text-xs text-onLight/60 mb-1">Store Age</p>
                    <p className="font-semibold text-onLight">2 weeks</p>
                  </div>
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
            Cancel
          </button>
          <motion.button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-leaf to-emerald text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Save size={16} />
            Save Changes
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function FormField({ label, value, onChange, error, placeholder, type = 'text', delay = 0, textarea = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <label className="block text-sm font-semibold text-onLight mb-2">{label}</label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 ${
            error
              ? 'border-coral focus:border-coral focus:ring-coral/30'
              : 'border-onLight/10 focus:border-leaf focus:ring-leaf/30'
          }`}
          rows={4}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 ${
            error
              ? 'border-coral focus:border-coral focus:ring-coral/30'
              : 'border-onLight/10 focus:border-leaf focus:ring-leaf/30'
          }`}
        />
      )}
      {error && <p className="text-xs text-coral mt-1.5 font-medium">{error}</p>}
    </motion.div>
  )
}
