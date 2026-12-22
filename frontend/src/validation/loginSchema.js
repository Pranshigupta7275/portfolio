import * as yup from 'yup'

export const loginSchema = yup.object({
  email: yup
    .string()
    .required('Email is required')
    .max(254, 'Email must be at most 254 characters')
    .email('Enter a valid email'),
  password: yup.string().required('Password is required'),
})
