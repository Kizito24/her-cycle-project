import Image from 'next/image'

const navigation = [
  { label: 'Topics', href: '#topics' },
  { label: 'Resources', href: '#resources' },
  { label: 'Our approach', href: '#approach' },
  { label: 'Community', href: '#community' },
]

export function BrandMark({ href = '#top' }: { href?: string }) {
  return (
    <a className="brand" href={href} aria-label="Her Cycle Project home">
      <Image
        className="brand-mark"
        src="/main-icon.png"
        alt=""
        aria-hidden="true"
        width={42}
        height={42}
      />
      <span className="brand-name">
        Her Cycle <strong>Project</strong>
      </span>
    </a>
  )
}

export function SiteHeader({ homeHref = '' }: { homeHref?: string }) {
  const sectionHref = (href: string) => `${homeHref}${href}`

  return (
    <header className="site-header">
      <div className="header-inner page-shell">
        <BrandMark href={sectionHref('#top')} />

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={sectionHref(item.href)}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-action" href={sectionHref('#next-event')}>
          Join a class <span aria-hidden="true">→</span>
        </a>

        <details className="mobile-nav">
          <summary aria-label="Open site navigation">Menu</summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a key={item.href} href={sectionHref(item.href)}>
                {item.label}
              </a>
            ))}
            <a href={sectionHref('#next-event')}>Join a class</a>
          </nav>
        </details>
      </div>
    </header>
  )
}
