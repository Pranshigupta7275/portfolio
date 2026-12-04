export default function Button({ as: Component = 'button', variant = 'primary', type, disabled = false, children, className = '', ...rest }) {
  const base = 'inline-flex items-center justify-center rounded px-6 py-3 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-wave-400 focus:ring-offset-2 focus:ring-offset-wave-900'
  const variants = {
    primary: 'bg-wave-500 text-wave-900 hover:bg-wave-400',
    secondary: 'bg-transparent text-wave-300 border border-wave-700 hover:border-wave-500',
  }
  const props = Component === 'button' ? { type: type || 'button', disabled } : {}
  return (
    <Component className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props} {...rest}>
      {children}
    </Component>
  )
}
