import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projectLinks } from '@portfolio/shared/projects'
import { projectKicker, type Project } from '../../content/projects'
import { useModal } from '../../hooks/useModal'
import { ease } from '../../lib/motion'
import { SocialIcon } from '../ui/SocialIcon'
import { Tags } from '../ui/Tags'
import { Cover } from './Cover'

// The card expands into this dialog through shared layout ids, so the image
// and title morph from the grid into place.
export function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const id = project.slug
  useModal(onClose)
  const gallery = project.gallery ?? []
  // -1 is the video; 0.. are the screenshots.
  const [shot, setShot] = useState(project.video ? -1 : 0)
  const image = gallery[shot]

  return (
    <>
      <motion.div className="backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <div className="detail-wrap" onClick={onClose}>
        <motion.div
          className="detail"
          layoutId={`card-${id}`}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          onClick={(e) => e.stopPropagation()}
          transition={{ duration: 0.5, ease }}
        >
          <motion.div className="detail-media" layoutId={`media-${id}`}>
            {project.video && shot < 0 ? (
              <iframe
                className="detail-video"
                src={`https://www.youtube-nocookie.com/embed/${project.video}?rel=0&playsinline=1`}
                title={`${project.title} video`}
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                loading="lazy"
              />
            ) : image ? (
              <AnimatePresence initial={false} mode="popLayout">
                <motion.img key={shot} className="detail-shot" src={image.src} alt={image.alt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
              </AnimatePresence>
            ) : (
              <Cover project={project} />
            )}
          </motion.div>
          {gallery.length + (project.video ? 1 : 0) > 1 && (
            <div className="detail-thumbs" role="group" aria-label="Screenshots">
              {project.video && (
                <button aria-pressed={shot < 0} className={`thumb-video ${shot < 0 ? 'on' : ''}`} onClick={() => setShot(-1)}>
                  Video
                </button>
              )}
              {gallery.map((g, i) => (
                <button key={g.src} aria-pressed={i === shot} aria-label={g.alt} className={i === shot ? 'on' : ''} onClick={() => setShot(i)}>
                  <img src={g.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
          <div className="detail-body">
            <motion.h3 layoutId={`title-${id}`}>{project.title}</motion.h3>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.2 }}>
              <p className="card-meta">{projectKicker(project)}</p>
              <p>{project.blurb}</p>
              <Tags items={project.tags} />
              <div className="links">
                {projectLinks(project).map(({ label, url }) => (
                  <a key={url} href={url} target="_blank" rel="noreferrer" className="btn primary">
                    {url.startsWith('https://github.com/') ? <><SocialIcon name="github" size={18} /> Source</> : `${label} ↗`}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
          <button className="icon-btn detail-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </motion.div>
      </div>
    </>
  )
}
