import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useGetExperienceQuery } from '../features/experience/experienceApi.js'
import { formatMonthYear } from '../utils/formatDate.js'
import StatusView from '../components/ui/StatusView.jsx'

export default function Experience() {
  const { data: entries, isLoading, isError, refetch } = useGetExperienceQuery()
  const reduce = useReducedMotion()

  useEffect(() => {
    document.title = 'Experience | Pranshi Gupta'
  }, [])

  if (isLoading) return <StatusView state="loading" />
  if (isError) return <StatusView state="error" message="Couldn't load experience." onRetry={refetch} />
  if (!entries || entries.length === 0) return <StatusView state="empty" message="No experience added yet." />

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <h1 className="text-3xl sm:text-4xl font-bold font-display text-wave-100 mb-8">Experience</h1>
      <div className="space-y-8">
        {entries.map((entry, i) => {
          const start = formatMonthYear(entry.startDate)
          const end = entry.endDate ? formatMonthYear(entry.endDate) : 'Present'
          const paragraphs = (entry.description || '').split('\n').filter((p) => p.trim() !== '')
          return (
            <motion.article
              key={entry._id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={reduce ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.05 }}
              className="bg-wave-800 border border-wave-700 rounded-2xl p-6"
            >
              <div className="flex flex-col md:flex-row md:items-baseline md:gap-4">
                <h2 className="text-wave-100 text-lg font-semibold">{entry.role}</h2>
                <p className="text-wave-300">{entry.company}</p>
                <p className="text-wave-400 text-sm md:ml-auto">
                  {start} — {end}
                </p>
              </div>
              {paragraphs.length > 0 ? (
                <div className="mt-3 space-y-2">
                  {paragraphs.map((p, j) => (
                    <p key={j} className="text-wave-300">
                      {p}
                    </p>
                  ))}
                </div>
              ) : null}
            </motion.article>
          )
        })}
      </div>
    </div>
  )
}
