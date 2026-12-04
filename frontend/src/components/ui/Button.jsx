export default function Button({ variant = 'primary', type = 'button', disabled = false, children, className = '', ...rest }) {
  const base = 'inline-flex items-center justify-center rounded px-4 py-2 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
  const variants = {
    primary: 'bg-wave-500 text-wave-900 hover:bg-wave-600',
    secondary: 'bg-wave-800 text-wave-300 border border-wave-700 hover:bg-wave-700',
  }
  return (
    <button type={type} disabled={disabled} className={`${base} ${variants[variant] || variants.primary} ${className}`} {...rest}>
      {children}
    </button>
  )
}
