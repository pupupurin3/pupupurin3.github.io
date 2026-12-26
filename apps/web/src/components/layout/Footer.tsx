import { profile } from '../../content/profile'
import { SocialLink } from '../ui/SocialIcon'

export function Footer() {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <div className="footer-links">
        <a className="btn" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <SocialLink name="github" href={profile.github} />
        {profile.linkedin && <SocialLink name="linkedin" href={profile.linkedin} />}
      </div>
    </footer>
  )
}
