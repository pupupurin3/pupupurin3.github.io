import { existsSync } from 'node:fs'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { ProjectDetail } from '../src/components/projects/ProjectDetail'
import { findProject, projectKicker, projects } from '../src/content/projects'
import { showcase } from '../src/content/showcase'

beforeAll(() => {
  // jsdom has no IntersectionObserver.
  vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} })
})

describe('content', () => {
  it('only references images that exist in public/', () => {
    const images = [...projects.flatMap((p) => [p.image, ...(p.gallery ?? []).map((g) => g.src)]), ...showcase.map((s) => s.image)]
    for (const src of images) if (src) expect(existsSync(`public${src}`), src).toBe(true)
  })

  it('links every hero render to a project', () => {
    for (const s of showcase) expect(findProject(s.slug), s.slug).toBeDefined()
  })

  it('leaves the generic category out of the kicker', () => {
    expect(projectKicker(findProject('renderlab')!)).toBe('2024 – present')
    expect(projectKicker(findProject('diorama-render')!)).toBe('3D · Nov 2026')
  })
})

describe('page', () => {
  it('shows featured projects until expanded', () => {
    render(<App />)
    const count = () => document.querySelectorAll('.card').length
    expect(count()).toBe(projects.filter((p) => p.featured).length)
    fireEvent.click(screen.getByRole('button', { name: `Show all ${projects.length} projects` }))
    expect(count()).toBe(projects.length)
  })

  it('opens a project with its source link', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /^SCAMBIO/ }))
    const dialog = screen.getByRole('dialog', { name: 'SCAMBIO' })
    expect(within(dialog).getByRole('link', { name: 'Source' })).toHaveAttribute('href', expect.stringContaining('github.com'))
  })

  // Tested on the dialog alone: its shared-layout exit animation never finishes in jsdom.
  it('asks to close on Escape', () => {
    const onClose = vi.fn()
    render(<ProjectDetail project={findProject('scambio')!} onClose={onClose} />)
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('opens the project behind the render picked in the hero', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Street Corner' }))
    fireEvent.click(document.querySelector('.hero-card')!)
    expect(screen.getByRole('dialog', { name: 'Street Corner' })).toBeInTheDocument()
  })
})
