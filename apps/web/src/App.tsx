import { useCallback, useState } from 'react'
import { AnimatePresence, LayoutGroup } from 'framer-motion'
import { About } from './components/about/About'
import { Hero } from './components/hero/Hero'
import { Footer } from './components/layout/Footer'
import { Nav } from './components/layout/Nav'
import { ProjectDetail } from './components/projects/ProjectDetail'
import { Projects } from './components/projects/Projects'
import { SectionHeader } from './components/ui/SectionHeader'
import type { Project } from './content/projects'

export default function App() {
  const [open, setOpen] = useState<Project | null>(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    // The group lets a project card morph into its detail dialog.
    <LayoutGroup>
      <Nav />
      <main>
        <Hero onOpen={setOpen} />
        <section id="projects" className="section">
          <SectionHeader index="01" title="Projects" lede="Games, tools and 3D work. Open one for details and source." />
          <Projects onOpen={setOpen} />
        </section>
        <section id="about" className="section">
          <SectionHeader index="02" title="About" />
          <About />
        </section>
      </main>
      <Footer />
      <AnimatePresence>{open && <ProjectDetail key={open.slug} project={open} onClose={close} />}</AnimatePresence>
    </LayoutGroup>
  )
}
