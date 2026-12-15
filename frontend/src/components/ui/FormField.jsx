export const inputClass = 'w-full rounded bg-wave-800 border border-wave-700 px-3 py-2 text-wave-300 focus:outline-none focus:border-wave-500 focus:ring-2 focus:ring-wave-400'

export default function FormField({ label, error, children }) {
  return (
    <label className="block">
      <span className="block text-wave-100 mb-1">{label}</span>
      {children}
      {error ? (
        <span role="alert" className="block text-[rgb(var(--wave-error))] text-sm mt-1">
          {error}
        </span>
      ) : null}
    </label>
  )
}
