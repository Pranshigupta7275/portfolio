import { useEffect } from 'react'
import { useGetProjectsQuery } from '../features/projects/projectsApi.js'
import StatusView from '../components/ui/StatusView.jsx'
import ProjectCard from '../components/projects/ProjectCard.jsx'

export default function Projects() {
  const { data: projects, isLoading, isError, refetch } = useGetProjectsQuery()

  useEffect(() => {
    document.title = 'Projects | Pranshi Gupta'
  }, [])

  if (isLoading) return <StatusView state="loading" />
  if (isError) return <StatusView state="error" message="Couldn't load projects." onRetry={refetch} />
  if (!projects || projects.length === 0) {
    return <StatusView state="empty" message="No projects yet. Check back soon." />
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <h1 className="text-3xl sm:text-4xl font-bold font-display text-wave-100 mb-8">Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project._id} project={project} />
        ))}
      </div>
    </div>
  )
}
