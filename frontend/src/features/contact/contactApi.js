import { api } from '../../app/api.js'

export const contactApi = api.injectEndpoints({
  endpoints: (builder) => ({
    sendMessage: builder.mutation({
      query: (body) => ({
        url: '/contact',
        method: 'POST',
        body,
      }),
    }),
  }),
})

export const { useSendMessageMutation } = contactApi
