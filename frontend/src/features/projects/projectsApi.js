import { api } from '../../app/api.js'

export const projectsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProjects: builder.query({
      query: () => '/projects',
      transformResponse: (response) => response.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ _id }) => ({ type: 'Project', id: _id })),
              { type: 'Project', id: 'LIST' },
            ]
          : [{ type: 'Project', id: 'LIST' }],
    }),
    getProjectBySlug: builder.query({
      query: (slug) => `/projects/${slug}`,
      transformResponse: (response) => response.data,
      providesTags: (result) =>
        result ? [{ type: 'Project', id: result._id }] : [],
    }),
  }),
})

export const { useGetProjectsQuery, useGetProjectBySlugQuery } = projectsApi
