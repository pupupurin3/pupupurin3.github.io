import { projects as catalogue, type Project } from '@portfolio/shared/projects'
import { asset } from '../lib/asset'

export type { Project }

/** The shared catalogue with image paths resolved for this build. */
export const projects: Project[] = catalogue.map((p: Project) => ({
  ...p,
  ...(p.image && { image: asset(p.image) }),
  ...(p.gallery && { gallery: p.gallery.map((g) => ({ ...g, src: asset(g.src) })) }),
}))

export const findProject = (slug: string) => projects.find((p) => p.slug === slug)

/** The small line under a title, e.g. "3D · Nov 2026". The "Projects" category says nothing here, so it is left out. */
export const projectKicker = (p: Project) => [p.category !== 'Projects' && p.category, p.status].filter(Boolean).join(' · ')
