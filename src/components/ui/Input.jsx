import { cn } from '@/lib/utils'

export function Field({ label, hint, error, children, dark = false }) {
  return (
    <label className="block">
      <span className={cn('block text-sm font-medium mb-1.5', dark ? 'text-white/90' : 'text-onLight/80')}>
        {label}
      </span>
      {children}
      {hint && !error && <span className={cn('block text-xs mt-1', dark ? 'text-white/50' : 'text-onLight/40')}>{hint}</span>}
      {error && <span className="block text-xs text-amber mt-1">{error}</span>}
    </label>
  )
}

export function Input({ className, dark = false, ...props }) {
  return (
    <input
      className={cn(
        'w-full h-11 px-4 rounded-xl border text-sm outline-none transition-colors',
        dark
          ? 'border-white/20 bg-white/10 text-white placeholder:text-white/40 focus:border-leaf focus:ring-1 focus:ring-leaf focus:bg-white/15'
          : 'border-onLight/15 bg-white text-onLight placeholder:text-onLight/35 focus:border-leaf focus:ring-1 focus:ring-leaf',
        className,
      )}
      {...props}
    />
  )
}

export function Select({ className, dark = false, children, ...props }) {
  return (
    <select
      className={cn(
        'w-full h-11 px-4 rounded-xl border text-sm outline-none transition-colors',
        dark
          ? 'border-white/20 bg-white/10 text-white focus:border-leaf focus:ring-1 focus:ring-leaf focus:bg-white/15'
          : 'border-onLight/15 bg-white text-onLight focus:border-leaf focus:ring-1 focus:ring-leaf',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  )
}
