import { api } from '../../app/api.js'

export const profileApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => '/profile',
      transformResponse: (response) => response.data,
      providesTags: [{ type: 'Profile', id: 'SINGLE' }],
    }),
  }),
})

export const { useGetProfileQuery } = profileApi
