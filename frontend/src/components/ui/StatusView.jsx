export default function StatusView({ state, message, onRetry }) {
  if (state === 'loading') {
    return <p className="text-wave-300">{message || 'Loading...'}</p>
  }
  if (state === 'error') {
    return (
      <div>
        <p className="text-wave-300">{message || 'Something went wrong.'}</p>
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 rounded bg-wave-500 text-wave-900 px-3 py-1"
          >
            Retry
          </button>
        ) : null}
      </div>
    )
  }
  if (state === 'empty') {
    return <p className="text-wave-300">{message || 'Nothing here yet.'}</p>
  }
  return null
}
