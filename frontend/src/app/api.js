import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { setAccessToken, setCredentials, logout } from '../features/auth/authSlice.js'

const rawBaseQuery = fetchBaseQuery({
  baseUrl: '/api',
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.accessToken
    if (token) headers.set('Authorization', `Bearer ${token}`)
    return headers
  },
})

export const api = createApi({
  reducerPath: 'api',
  baseQuery: async (args, apiCtx, extraOptions) => {
    let result = await rawBaseQuery(args, apiCtx, extraOptions)

    const url = typeof args === 'string' ? args : args?.url || ''
    const isAuthEndpoint =
      url.startsWith('/auth/login') ||
      url.startsWith('/auth/refresh') ||
      url.startsWith('/auth/logout')

    if (result.error && result.error.status === 401 && !isAuthEndpoint) {
      const refreshResult = await rawBaseQuery('/auth/refresh', apiCtx, extraOptions)
      if (refreshResult.data?.accessToken) {
        apiCtx.dispatch(setAccessToken(refreshResult.data.accessToken))
        if (refreshResult.data.user) {
          apiCtx.dispatch(
            setCredentials({
              user: refreshResult.data.user,
              accessToken: refreshResult.data.accessToken,
            })
          )
        }
        result = await rawBaseQuery(args, apiCtx, extraOptions)
      } else {
        apiCtx.dispatch(logout())
      }
    }

    return result
  },
  tagTypes: ['Project', 'Profile', 'Skill', 'Experience', 'Message'],
  endpoints: () => ({}),
})
