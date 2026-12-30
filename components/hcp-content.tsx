import Image from 'next/image'
import Link from 'next/link'
import { campaignPosts } from '@/lib/campaign-posts'
import { healthGuides } from '@/lib/health-guides'

const topics = [
  { title: 'Breast health', href: '/campaigns/recognize-the-signs', detail: 'Changes to notice and when to seek professional advice' },
  { title: 'Sexual health', href: '/resources/sexual-health-and-wellbeing', detail: 'Wellbeing, relationships, and access to respectful care' },
  { title: 'HIV', href: '/resources/hiv-testing-prevention-treatment', detail: 'Testing, prevention options, and treatment' },
  { title: 'STIs', href: '/resources/stis-testing-prevention-care', detail: 'Testing, prevention, and care' },
  { title: 'Contraception', href: '/resources/contraception-options', detail: 'Compare options and find questions to ask' },
  { title: 'Consent', href: '/resources/consent-and-respectful-relationships', detail: 'Boundaries, communication, and support' },
]

export function ApproachSection() {
  return (
    <section className="belief-section" id="approach">
      <div className="belief-inner page-shell">
        <div className="belief-heading">
          <p className="eyebrow">Our approach</p>
          <h2>
            Care begins with <span>clear information.</span>
          </h2>
        </div>
        <div className="belief-copy">
          <p>
            We make health knowledge easier to understand and share, so people
            can ask questions, find support, and make informed choices without
            shame or judgment.
          </p>
          <a className="text-link" href="#next-event">
            Learn with the community <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export function TopicDirectory() {
  return (
    <section
      className="topic-directory section-pad"
      id="topics"
      aria-labelledby="topic-directory-title"
    >
      <div className="page-shell">
        <div className="topic-directory-heading">
          <div>
            <p className="eyebrow">Start with what matters to you</p>
            <h2 id="topic-directory-title">What would you like to learn?</h2>
          </div>
          <p>Choose a topic to go straight to a practical guide or campaign resource.</p>
        </div>
        <div className="topic-grid">
          {topics.map((topic) => (
            <Link className="topic-card" href={topic.href} key={topic.title}>
              <h3>{topic.title}</h3>
              <p>{topic.detail}</p>
              <span aria-hidden="true">Explore →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TrustSection() {
  return (
    <section className="trust-section" aria-labelledby="trust-title">
      <div className="page-shell trust-inner">
        <div>
          <p className="eyebrow">How to use this library</p>
          <h2 id="trust-title">Useful information, with context.</h2>
        </div>
        <div className="trust-grid">
          <div>
            <strong>Source-based summaries</strong>
            <p>Health guides identify their source material and are not presented as official publications.</p>
          </div>
          <div>
            <strong>Education, not diagnosis</strong>
            <p>These materials cannot assess symptoms or replace care from a qualified professional.</p>
          </div>
          <div>
            <strong>Inclusive by design</strong>
            <p>Language welcomes people of diverse genders, bodies, cultures, and lived experiences.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ResourcesSection() {
  return (
    <section className="resources-section section-pad" id="resources">
      <div className="page-shell">
        <div className="section-heading resources-heading">
          <div>
            <p className="eyebrow">The resource library</p>
            <h2>
              Clear answers and <span>practical next steps.</span>
            </h2>
          </div>
          <p className="section-intro">
            Start with plain-language health guides, then explore campaign posts
            that make important conversations easier to share.
          </p>
        </div>

        <section className="health-guides-block" aria-labelledby="health-guides-title">
          <div className="health-guides-heading">
            <div>
              <p className="eyebrow">Plain-language health guides</p>
              <h3 id="health-guides-title">Clear information. Practical next steps.</h3>
            </div>
            <p>
              These plain-language summaries draw on World Health Organization sources. They are
              educational guides, not official WHO publications or personal medical advice.
            </p>
          </div>

          <div className="health-resource-grid">
            {healthGuides.map((guide, index) => (
              <article className="health-resource-card" key={guide.slug}>
                <div className="health-resource-card-meta">
                  <span className="health-resource-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="resource-category">{guide.category}</p>
                </div>
                <h4>{guide.title}</h4>
                <p className="health-resource-description">{guide.description}</p>
                <Link
                  className="resource-link"
                  href={`/resources/${guide.slug}`}
                  aria-label={`Read guide: ${guide.title}`}
                >
                  Read guide <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="campaign-library-block" aria-labelledby="campaign-library-title">
          <div className="campaign-library-heading">
            <div>
              <p className="eyebrow">From our campaigns</p>
              <h3 id="campaign-library-title">Awareness that starts a conversation.</h3>
            </div>
            <p>
              Community-created posts introduce important topics and point toward
              informed conversations with qualified health professionals.
            </p>
          </div>
          <div className="resource-grid">
            {campaignPosts.map((resource, index) => (
              <article className="resource-card" key={resource.slug}>
                <Link
                  className={`resource-image resource-image-${index + 1}`}
                  href={`/campaigns/${resource.slug}`}
                  aria-label={`Read the campaign post: ${resource.title}`}
                >
                  <Image
                    src={resource.image}
                    alt={resource.alt}
                    fill
                    sizes="(max-width: 700px) 88vw, (max-width: 1100px) 42vw, 23vw"
                    className="resource-image-content"
                  />
                  <span className="image-open" aria-hidden="true">→</span>
                </Link>
                <div className="resource-card-copy">
                  <p className="resource-category">{resource.category}</p>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                  <Link className="resource-link" href={`/campaigns/${resource.slug}`}>
                    Read campaign post <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <p className="health-note">
          These materials are for general education and are not a diagnosis or a
          substitute for care from a qualified health professional.
        </p>
      </div>
    </section>
  )
}
