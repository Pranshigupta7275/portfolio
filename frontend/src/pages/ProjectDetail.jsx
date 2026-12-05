import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useGetProjectBySlugQuery } from '../features/projects/projectsApi.js'
import Button from '../components/ui/Button.jsx'
import StatusView from '../components/ui/StatusView.jsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { data: project, isLoading, isError, error, refetch } = useGetProjectBySlugQuery(slug)
  const [imageFailed, setImageFailed] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    document.title = project ? `${project.title} | Pranshi Gupta` : 'Project | Pranshi Gupta'
  }, [project])

  if (isLoading) return <StatusView state="loading" />
  if (isError) {
    if (error?.status === 404) {
      return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <p className="text-wave-300">Project not found.</p>
          <Link to="/projects" className="text-wave-400 underline mt-4 inline-block">
            Back to projects
          </Link>
        </div>
      )
    }
    return <StatusView state="error" message="Couldn't load project." onRetry={refetch} />
  }

  const paragraphs = (project.description || '').split('\n').filter((p) => p.trim() !== '')

  return (
    <motion.main
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={reduce ? {} : { opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24"
    >
      <Link to="/projects" className="text-wave-400 hover:underline">
        Back to projects
      </Link>
      <h1 className="text-3xl sm:text-4xl font-bold font-display text-wave-100 mt-4">{project.title}</h1>
      <div className="max-w-2xl mt-4 space-y-3">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-wave-300">
            {p}
          </p>
        ))}
      </div>
      {project.techStack && project.techStack.length > 0 ? (
        <ul className="flex flex-wrap gap-2 mt-6">
          {project.techStack.map((t) => (
            <li key={t} className="bg-wave-800 border border-wave-600 rounded-full px-3 py-1 text-sm text-wave-300">
              {t}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="flex gap-4 mt-6">
        {project.liveUrl ? (
          <Button as="a" href={project.liveUrl} target="_blank" rel="noreferrer" variant="primary">
            Live demo (opens in new tab)
          </Button>
        ) : null}
        {project.repoUrl ? (
          <Button as="a" href={project.repoUrl} target="_blank" rel="noreferrer" variant="secondary">
            Source code (opens in new tab)
          </Button>
        ) : null}
      </div>
      {project.imageUrl && !imageFailed ? (
        <img
          src={project.imageUrl}
          alt={project.title}
          width={800}
          height={450}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="mt-8 rounded-2xl border border-wave-700 w-full max-w-3xl aspect-video object-cover"
        />
      ) : null}
    </motion.main>
  )
}
