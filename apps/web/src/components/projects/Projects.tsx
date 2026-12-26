import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects, type Project } from '../../content/projects'
import { ProjectCard } from './ProjectCard'

/** The project grid: featured ones first, the rest behind a button. */
export function Projects({ onOpen }: { onOpen: (project: Project) => void }) {
  const [showAll, setShowAll] = useState(false)
  const shown = showAll ? projects : projects.filter((p) => p.featured)

  return (
    <>
      <motion.ul layout className="card-grid">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <ProjectCard key={p.slug} project={p} onOpen={onOpen} />
          ))}
        </AnimatePresence>
      </motion.ul>
      <div className="more">
        <button className="btn" onClick={() => setShowAll((v) => !v)}>
          {showAll ? 'Show featured only' : `Show all ${projects.length} projects`}
        </button>
      </div>
    </>
  )
}
