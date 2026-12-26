import { profile } from '../../content/profile'
import { SECTIONS } from '../../content/sections'
import { useActiveSection } from '../../hooks/useActiveSection'

const IDS = ['home', ...SECTIONS.map(([id]) => id)]

/**
 * The site's navbar: a vertical rail on wide screens, a top bar on small ones.
 * Its links stay hidden over the hero, which has its own.
 */
export function Nav() {
  const active = useActiveSection(IDS)
  const pastHero = active !== '' && active !== 'home'
  return (
    <header className={`nav ${pastHero ? 'past-hero' : ''}`}>
      <a href="#home" className="nav-name" aria-label={`${profile.name}, back to top`}>
        {profile.name}
      </a>
      <nav aria-label="Sections">
        {SECTIONS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} aria-current={active === id ? 'true' : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}
