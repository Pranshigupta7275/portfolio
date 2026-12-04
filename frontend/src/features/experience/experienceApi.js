import { api } from '../../app/api.js'

export const experienceApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getExperience: builder.query({
      query: () => '/experience',
      transformResponse: (response) => response.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ _id }) => ({ type: 'Experience', id: _id })),
              { type: 'Experience', id: 'LIST' },
            ]
          : [{ type: 'Experience', id: 'LIST' }],
    }),
  }),
})

export const { useGetExperienceQuery } = experienceApi
