import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useGetProfileQuery } from '../features/profile/profileApi.js'
import { useGetProjectsQuery } from '../features/projects/projectsApi.js'
import Button from '../components/ui/Button.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import StatusView from '../components/ui/StatusView.jsx'
import ProjectCard from '../components/projects/ProjectCard.jsx'

export default function Home() {
  const { data: profile, isLoading: profileLoading, isError: profileError, error: profileErr, refetch: refetchProfile } = useGetProfileQuery()
  const { data: projects, isLoading: projectsLoading, isError: projectsError, refetch: refetchProjects } = useGetProjectsQuery()

  const reduce = useReducedMotion()
  const profileNotFound = profileError && profileErr?.status === 404

  useEffect(() => {
    document.title = 'Pranshi Gupta | Portfolio'
  }, [])

  const name = profile?.name || 'Pranshi Gupta'
  const headline = profile?.headline || 'Building clean, accessible web experiences.'

  const featured = (projects || []).filter((p) => p.featured).slice(0, 3)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <motion.section
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={reduce ? {} : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl sm:text-6xl font-bold font-display text-wave-100">{name}</h1>
        <p className="text-wave-300 mt-4 max-w-2xl">{headline}</p>
        <div className="flex gap-4 mt-6">
          <Button as={Link} to="/projects" variant="primary">
            View projects
          </Button>
          <Button as={Link} to="/contact" variant="secondary">
            Get in touch
          </Button>
        </div>
      </motion.section>

      <section className="mt-16 sm:mt-24">
        <SectionHeading title="Featured work" />
        {projectsLoading ? (
          <StatusView state="loading" />
        ) : projectsError ? (
          <StatusView state="error" message="Couldn't load projects." onRetry={refetchProjects} />
        ) : featured.length === 0 ? (
          <StatusView state="empty" message="No featured projects yet." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <ProjectCard key={p._id} project={p} />
            ))}
          </div>
        )}
      </section>

      {profileLoading || profileNotFound ? null : profileError ? (
        <div className="mt-8">
          <StatusView state="error" message="Couldn't load profile." onRetry={refetchProfile} />
        </div>
      ) : null}
    </div>
  )
}
