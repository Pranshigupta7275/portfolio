import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useLogoutMutation } from '../features/auth/authApi.js'
import { logout } from '../features/auth/authSlice.js'
import Button from '../components/ui/Button.jsx'

export default function Admin() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [logoutUser, { isLoading }] = useLogoutMutation()

  async function handleLogout() {
    try {
      await logoutUser().unwrap()
    } finally {
      dispatch(logout())
      navigate('/', { replace: true })
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <h1 className="text-3xl sm:text-4xl font-bold font-display text-wave-100">Admin dashboard</h1>
      <Button
        type="button"
        variant="secondary"
        className="mt-8"
        disabled={isLoading}
        onClick={handleLogout}
      >
        {isLoading ? 'Signing out...' : 'Logout'}
      </Button>
    </div>
  )
}
