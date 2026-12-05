import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useGetProfileQuery } from '../features/profile/profileApi.js'
import StatusView from '../components/ui/StatusView.jsx'

export default function About() {
  const { data: profile, isLoading, isError, error, refetch } = useGetProfileQuery()
  const [photoFailed, setPhotoFailed] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    document.title = profile?.name ? `About | ${profile.name}` : 'About | Pranshi Gupta'
  }, [profile])

  if (isLoading) return <StatusView state="loading" />
  if (isError) {
    if (error?.status === 404) {
      return <StatusView state="empty" message="Profile not set up yet." />
    }
    return <StatusView state="error" message="Couldn't load profile." onRetry={refetch} />
  }

  const bioParagraphs = (profile.bio || '').split('\n').filter((p) => p.trim() !== '')

  return (
    <motion.main
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={reduce ? {} : { opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24"
    >
      <h1 className="text-3xl sm:text-4xl font-bold font-display text-wave-100">{profile.name}</h1>
      <p className="text-wave-300 mt-2">{profile.headline}</p>
      {profile.location ? (
        <p className="text-wave-400 text-sm mt-1">Based in {profile.location}</p>
      ) : null}
      <div className="max-w-2xl mt-6 space-y-4">
        {bioParagraphs.map((p, i) => (
          <p key={i} className="text-wave-300 leading-relaxed">
            {p}
          </p>
        ))}
      </div>
      {profile.photoUrl && !photoFailed ? (
        <img
          src={profile.photoUrl}
          alt={profile.name}
          width={400}
          height={400}
          loading="lazy"
          onError={() => setPhotoFailed(true)}
          className="mt-8 rounded-2xl border border-wave-700 w-full max-w-sm aspect-square object-cover"
        />
      ) : null}
    </motion.main>
  )
}
