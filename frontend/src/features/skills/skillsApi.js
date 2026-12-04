import { api } from '../../app/api.js'

export const skillsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getSkills: builder.query({
      query: () => '/skills',
      transformResponse: (response) => response.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ _id }) => ({ type: 'Skill', id: _id })),
              { type: 'Skill', id: 'LIST' },
            ]
          : [{ type: 'Skill', id: 'LIST' }],
    }),
  }),
})

export const { useGetSkillsQuery } = skillsApi
