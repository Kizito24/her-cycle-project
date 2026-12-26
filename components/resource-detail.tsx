import Link from 'next/link'
import { SiteFooter } from '@/components/hcp-footer'
import { SiteHeader } from '@/components/hcp-header'
import { campaignPosts, type CampaignPost } from '@/lib/campaign-posts'
import { healthGuides, type HealthGuide } from '@/lib/health-guides'

type LibraryResource = CampaignPost | HealthGuide

const libraryResources: LibraryResource[] = [...campaignPosts, ...healthGuides]

function getResourceHref(resource: LibraryResource) {
  return resource.kind === 'guide'
    ? `/resources/${resource.slug}`
    : `/campaigns/${resource.slug}`
}

export function ResourceDetail({ resource }: { resource: LibraryResource }) {
  const relatedResources = [
    ...libraryResources.filter(
      (item) => item.slug !== resource.slug && item.kind === resource.kind,
    ),
    ...libraryResources.filter(
      (item) => item.slug !== resource.slug && item.kind !== resource.kind,
    ),
  ].slice(0, 3)

  return (
    <>
      <SiteHeader homeHref="/" />
      <main className="campaign-page" id="top">
        <section className="campaign-detail-hero" aria-labelledby="campaign-title">
          <div className="page-shell">
            <nav className="campaign-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/#resources">Resources</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{resource.title}</span>
            </nav>

            <div className="campaign-detail-heading">
              <div className="campaign-detail-topline">
                <p className="eyebrow">{resource.category}</p>
                <span className="campaign-guide-label">
                  {resource.kind === 'guide' ? 'Health guide' : 'Campaign post'}
                </span>
              </div>
              <h1 className="campaign-detail-title" id="campaign-title">
                {resource.title}
              </h1>
              <p className="campaign-detail-intro" id="campaign-detail-intro">
                {resource.intro}
              </p>
              <div className="campaign-detail-meta">
                <span>Her Cycle Project resource library</span>
                <span>
                  {resource.kind === 'guide'
                    ? 'WHO sources, summarized in plain language'
                    : 'Health education, made clear'}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="campaign-detail-body section-pad">
          <div className="page-shell campaign-detail-grid">
            <article className="campaign-article" aria-labelledby="campaign-about-title">
              <p className="eyebrow">
                {resource.kind === 'guide' ? 'About this health guide' : 'About this campaign post'}
              </p>
              <h2 className="campaign-article-intro" id="campaign-about-title">
                {resource.description}
              </h2>

              {resource.sections.map((section) => (
                <section className="campaign-article-section" key={section.heading}>
                  <h3>{section.heading}</h3>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.points && (
                    <ul>
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {resource.kind === 'guide' && (
                <section className="campaign-sources" aria-labelledby="campaign-sources-title">
                  <p className="eyebrow">Sources</p>
                  <h3 id="campaign-sources-title">World Health Organization resources</h3>
                  <ul>
                    {resource.sources.map((source) => (
                      <li key={source.href}>
                        <a href={source.href} target="_blank" rel="noopener noreferrer">
                          {source.label}
                          <span aria-hidden="true"> ↗</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </article>

            <aside className="campaign-info-panel" aria-labelledby="campaign-highlights-title">
              <p className="eyebrow">At a glance</p>
              <h2 id="campaign-highlights-title">
                {resource.kind === 'guide' ? 'Key points' : 'What this post highlights'}
              </h2>
              <ul className="campaign-highlight-list">
                {resource.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="campaign-takeaway">
                <span>Keep in mind</span>
                <p>{resource.takeaway}</p>
              </div>
              <p className="campaign-health-note">
                {resource.kind === 'guide'
                  ? 'This is an independent, plain-language summary of the WHO sources linked below. It is educational information, not official WHO guidance or personal medical advice.'
                  : 'For general education only. This page is not a diagnosis or a substitute for advice, diagnosis, or treatment from a qualified health professional.'}
              </p>
            </aside>
          </div>
        </section>

        <section className="campaign-related section-pad" aria-labelledby="campaign-related-title">
          <div className="page-shell">
            <div className="campaign-related-heading">
              <div>
                <p className="eyebrow">Keep learning</p>
                <h2 id="campaign-related-title">More from the resource library.</h2>
              </div>
              <Link className="campaign-back-link" href="/#resources">
                Back to all resources <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="campaign-related-grid">
              {relatedResources.map((relatedResource, index) => (
                <article className="campaign-related-card" key={relatedResource.slug}>
                  <span className="campaign-related-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="resource-category">{relatedResource.category}</p>
                  <h3>{relatedResource.title}</h3>
                  <p>{relatedResource.description}</p>
                  <Link
                    href={getResourceHref(relatedResource)}
                    aria-label={`Read resource: ${relatedResource.title}`}
                  >
                    Read this resource <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter homeHref="/" />
    </>
  )
}
