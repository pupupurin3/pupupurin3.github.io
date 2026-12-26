import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../../content/profile'
import { findProject, type Project } from '../../content/projects'
import { SECTIONS } from '../../content/sections'
import { showcase } from '../../content/showcase'
import { ease } from '../../lib/motion'

const fade = (delay: number, y = 14) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
})

/** The name in capitals, one word per line, each letter fading up out of a soft blur. */
function Title() {
  let i = 0
  return (
    <h1 className="hero-title" aria-label={profile.name}>
      {profile.name.toUpperCase().split(' ').map((word) => (
        <span key={word} className="hero-word" aria-hidden="true">
          {[...word].map((ch) => (
            <motion.span
              key={i}
              className="hero-letter"
              initial={{ opacity: 0, y: '0.3em', filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 0.2 + i++ * 0.045, ease }}
            >
              {ch}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  )
}

/** Name and links on the left, a slanted panel with my 3D renders on the right. */
export function Hero({ onOpen }: { onOpen: (project: Project) => void }) {
  const [index, setIndex] = useState(0)
  const current = showcase[index]!
  const project = findProject(current.slug)
  const no = String(index + 1).padStart(2, '0')

  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <motion.p className="hero-kicker" {...fade(0.1, 6)}>
          <span>Portfolio</span>
          <span>{new Date().getFullYear()}</span>
        </motion.p>
        <Title />
        <div className="hero-sub">
          <motion.span className="hero-rule" aria-hidden="true" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.7, ease }} />
          <motion.p className="hero-kanji" lang="ja" {...fade(0.9, 0)}>{profile.nameJa}</motion.p>
        </div>
        <motion.p className="hero-roles" {...fade(1.0)}>{profile.roles.join(' / ')}</motion.p>
        <nav className="hero-links" aria-label="Main">
          {SECTIONS.map(([id, label], i) => (
            <motion.a key={id} href={`#${id}`} {...fade(1.1 + i * 0.07)}>
              <span className="hero-link-no">{String(i + 1).padStart(2, '0')}</span>
              {label}
            </motion.a>
          ))}
        </nav>
      </div>

      <motion.div
        className="hero-panel"
        initial={{ clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }}
        animate={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}
        transition={{ duration: 1.3, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="hero-panel-bg" aria-hidden="true" style={{ backgroundImage: `url(${profile.heroPhoto})` }} />
        <span className="hero-panel-no" aria-hidden="true">{no}</span>
        <AnimatePresence initial={false}>
          <motion.div
            key={current.slug}
            className={`hero-render ${current.blend ? 'blend' : ''}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <img src={current.image} alt={current.alt} />
          </motion.div>
        </AnimatePresence>
        <div className="hero-dots" role="group" aria-label="3D renders">
          {showcase.map((s, i) => (
            <button key={s.slug} aria-pressed={i === index} aria-label={s.name} className={i === index ? 'on' : ''} onClick={() => setIndex(i)}>
              <span />
            </button>
          ))}
        </div>
        {project && (
          <button className="hero-card" onClick={() => onOpen(project)}>
            <span className="hero-card-no">{no} / {String(showcase.length).padStart(2, '0')}</span>
            <strong>{current.name}</strong>
            <span>{current.tools} →</span>
          </button>
        )}
      </motion.div>
    </section>
  )
}
