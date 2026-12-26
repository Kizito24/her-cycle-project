import { BrandMark } from './hcp-header'

const instagramUrl = 'https://www.instagram.com/hercycleproject/'

export function CommunitySection() {
  return (
    <section className="community-section" id="community">
      <div className="community-inner page-shell">
        <p className="eyebrow">Keep the conversation going</p>
        <h2>
          One honest conversation can <span>change what comes next.</span>
        </h2>
        <p className="community-description">
          Follow Her Cycle Project for health education, campaign updates, and
          community learning sessions.
        </p>
        <a className="button button-dark" href={instagramUrl} target="_blank" rel="noopener noreferrer">
          Follow @hercycleproject <span aria-hidden="true">→</span>
        </a>
      </div>
      <span className="community-spark community-spark-one" aria-hidden="true" />
      <span className="community-spark community-spark-two" aria-hidden="true" />
    </section>
  )
}

export function SiteFooter({ homeHref = '' }: { homeHref?: string }) {
  const sectionHref = (href: string) => `${homeHref}${href}`

  return (
    <footer className="site-footer">
      <div className="footer-main page-shell">
        <div className="footer-brand-block">
          <BrandMark href={sectionHref('#top')} />
          <p>Health knowledge. Honest conversations. Stronger communities.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href={sectionHref('#approach')}>Our approach</a>
          <a href={sectionHref('#our-work')}>Our work</a>
          <a href={sectionHref('#resources')}>Resources</a>
          <a href={sectionHref('#next-event')}>Community class</a>
        </nav>
        <a className="footer-social" href={instagramUrl} target="_blank" rel="noopener noreferrer">
          Instagram <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="footer-bottom page-shell">
        <p>
          General health education only. This website does not provide medical
          advice, diagnosis, or treatment. If you have a concern, speak with a
          qualified health professional.
        </p>
        <span>© {new Date().getFullYear()} Her Cycle Project</span>
      </div>
    </footer>
  )
}
