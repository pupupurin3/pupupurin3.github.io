// What a project looks like. Kept apart from the catalogue so the site can
// import the catalogue without bundling zod.

import { z } from 'zod'

export const CATEGORIES = ['Projects', 'Simulations', 'Apps', '3D'] as const
export type Category = (typeof CATEGORIES)[number]

export const ProjectLinkSchema = z.object({
  label: z.string(),
  url: z.url(),
})
export type ProjectLink = z.infer<typeof ProjectLinkSchema>

export const ProjectSchema = z.object({
  /** URL-safe id, used by the API and in links. Never change it once live. */
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string(),
  category: z.enum(CATEGORIES),
  featured: z.boolean().optional(),
  status: z.string().optional(),
  /** Path under the site's public/ folder, e.g. `img/blackjack.jpg`. */
  image: z.string().optional(),
  /** More screenshots (paths under public/) shown in the project's detail view. */
  gallery: z.array(z.object({ src: z.string(), alt: z.string() })).optional(),
  /** Accent colour for the generated cover when there is no image. */
  color: z.string().regex(/^#[0-9a-f]{6}$/i),
  tags: z.array(z.string()),
  blurb: z.string(),
  /** Repository name under the owner's GitHub account. */
  repo: z.string().optional(),
  links: z.array(ProjectLinkSchema).optional(),
  /** YouTube video id, shown in the project's detail view. */
  video: z.string().regex(/^[\w-]{11}$/).optional(),
}).meta({ id: 'Project' })
export type Project = z.infer<typeof ProjectSchema>
