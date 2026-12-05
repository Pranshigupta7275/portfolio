import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useGetSkillsQuery } from '../features/skills/skillsApi.js'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import StatusView from '../components/ui/StatusView.jsx'

export default function Skills() {
  const { data: skills, isLoading, isError, refetch } = useGetSkillsQuery()
  const reduce = useReducedMotion()

  useEffect(() => {
    document.title = 'Skills | Pranshi Gupta'
  }, [])

  if (isLoading) return <StatusView state="loading" />
  if (isError) return <StatusView state="error" message="Couldn't load skills." onRetry={refetch} />
  if (!skills || skills.length === 0) return <StatusView state="empty" message="No skills added yet." />

  // Single pass: categories keep their first-appearance order from the API response.
  const groups = []
  const index = {}
  for (const skill of skills) {
    if (index[skill.category] === undefined) {
      index[skill.category] = groups.length
      groups.push({ category: skill.category, items: [] })
    }
    groups[index[skill.category]].items.push(skill)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <h1 className="text-3xl sm:text-4xl font-bold font-display text-wave-100 mb-8">Skills</h1>
      <div className="space-y-8">
        {groups.map((group, i) => (
          <motion.section
            key={group.category}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={reduce ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.05 }}
          >
            <h2 className="text-2xl font-semibold text-wave-100 mb-4">{group.category}</h2>
            <ul className="flex flex-wrap gap-3">
              {group.items.map((skill) => (
                <li
                  key={skill._id}
                  className="bg-wave-800 border border-wave-600 rounded-full px-3 py-1 text-sm text-wave-300"
                >
                  {skill.name}
                  {skill.level ? <span className="text-wave-400 ml-2">{skill.level}</span> : null}
                </li>
              ))}
            </ul>
          </motion.section>
        ))}
      </div>
    </div>
  )
}
