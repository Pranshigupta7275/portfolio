import { motion, useReducedMotion } from 'framer-motion'

export default function ProjectCard({ project }) {
  const reduce = useReducedMotion()
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={reduce ? {} : { opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-wave-800 border border-wave-700 hover:border-wave-500 rounded-2xl p-6"
    >
      <h3 className="text-wave-100 text-lg font-semibold">{project.title}</h3>
      <p className="text-wave-300 mt-1">{project.description}</p>
      {project.techStack && project.techStack.length > 0 ? (
        <ul className="flex flex-wrap gap-2 mt-3">
          {project.techStack.map((t) => (
            <li key={t} className="bg-wave-600 text-wave-100 text-xs px-2 py-1 rounded">
              {t}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="flex gap-4 mt-3">
        {project.liveUrl ? (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-wave-400">
            Live
          </a>
        ) : null}
        {project.repoUrl ? (
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-wave-400">
            Source
          </a>
        ) : null}
      </div>
    </motion.article>
  )
}
