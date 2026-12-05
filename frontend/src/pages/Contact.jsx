import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { toast } from 'react-toastify'
import { useSendMessageMutation } from '../features/contact/contactApi.js'
import { contactSchema } from '../validation/contactSchema.js'
import FormField, { inputClass } from '../components/ui/FormField.jsx'
import Button from '../components/ui/Button.jsx'

export default function Contact() {
  const [sendMessage, { isLoading }] = useSendMessageMutation()
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(contactSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: { name: '', email: '', message: '' },
  })

  useEffect(() => {
    document.title = 'Contact | Pranshi Gupta'
  }, [])

  async function onSubmit(values) {
    try {
      const result = await sendMessage(values).unwrap()
      toast.success(result.message || 'Thanks! I will get back to you soon.')
      reset()
    } catch (err) {
      const status = err?.status
      const message = err?.data?.message || 'Could not send your message. Please try again.'
      if (status === 429) {
        toast.error('Rate limit reached. Please try again later.')
        return
      }
      if (status === 422) {
        toast.error(message)
        if (/name/i.test(message)) setError('name', { message })
        else if (/email/i.test(message)) setError('email', { message })
        else if (/message/i.test(message)) setError('message', { message })
        return
      }
      toast.error('Could not send your message. Please try again.')
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <h1 className="text-3xl sm:text-4xl font-bold font-display text-wave-100 mb-4">Contact</h1>
      <p className="text-wave-300 max-w-2xl mb-8">
        Have a question or a project in mind? Send me a message and I will get back to you.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-5" noValidate>
        <FormField label="Name (required)" error={errors.name?.message}>
          <input
            {...register('name')}
            aria-invalid={errors.name ? 'true' : 'false'}
            className={inputClass}
          />
        </FormField>
        <FormField label="Email (required)" error={errors.email?.message}>
          <input
            type="email"
            {...register('email')}
            aria-invalid={errors.email ? 'true' : 'false'}
            className={inputClass}
          />
        </FormField>
        <FormField label="Message (required)" error={errors.message?.message}>
          <textarea
            rows={6}
            {...register('message')}
            aria-invalid={errors.message ? 'true' : 'false'}
            className={inputClass}
          />
        </FormField>
        <Button type="submit" variant="primary" disabled={isLoading}>
          {isLoading ? 'Sending...' : 'Send message'}
        </Button>
      </form>
    </div>
  )
}
