import * as yup from 'yup'

export const contactSchema = yup.object({
  name: yup.string().trim().required('Name is required').max(80, 'Name must be at most 80 characters'),
  email: yup.string().trim().required('Email is required').email('Email must be valid').max(254, 'Email must be at most 254 characters'),
  message: yup.string().trim().required('Message is required').min(10, 'Message must be at least 10 characters').max(2000, 'Message must be at most 2000 characters'),
})
