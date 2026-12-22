import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useLoginMutation } from '../features/auth/authApi.js'
import { loginSchema } from '../validation/loginSchema.js'
import FormField, { inputClass } from '../components/ui/FormField.jsx'
import Button from '../components/ui/Button.jsx'

export default function Login() {
  const [login, { isLoading }] = useLoginMutation()
  const location = useLocation()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: { email: '', password: '' },
  })

  useEffect(() => {
    document.title = 'Sign in | Pranshi Gupta'
  }, [])

  async function onSubmit(values) {
    try {
      await login(values).unwrap()
      const from = location.state?.from
      navigate(from || '/admin', { replace: true })
    } catch (err) {
      const status = err?.status
      const message = err?.data?.message

      if (status === 401) {
        toast.error(message || 'Invalid email or password')
      } else if (status === 422) {
        toast.error(message || 'Could not sign in. Please try again.')
      } else {
        toast.error('Could not sign in. Please try again.')
      }
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <h1 className="text-3xl sm:text-4xl font-bold font-display text-wave-100 mb-8">Sign in</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-5" noValidate>
        <FormField label="Email (required)" error={errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            {...register('email')}
            aria-invalid={errors.email ? 'true' : 'false'}
            className={inputClass}
          />
        </FormField>
        <FormField label="Password (required)" error={errors.password?.message}>
          <input
            type="password"
            autoComplete="current-password"
            {...register('password')}
            aria-invalid={errors.password ? 'true' : 'false'}
            className={inputClass}
          />
        </FormField>
        <Button type="submit" variant="primary" disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>
    </div>
  )
}
