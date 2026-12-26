import Image from 'next/image'
import Link from 'next/link'
import { campaignPosts } from '@/lib/campaign-posts'
import { healthGuides } from '@/lib/health-guides'

const focusAreas = [
  {
    number: '01',
    title: 'Cycle health',
    text: 'Welcoming conversations about periods, body literacy, and the changes that can happen across a cycle.',
  },
  {
    number: '02',
    title: 'Cancer awareness',
    text: 'Accessible education that encourages awareness and timely conversations with health professionals.',
  },
  {
    number: '03',
    title: 'Reproductive wellbeing',
    text: 'A supportive place to learn about sexual and reproductive health without shame or judgment.',
  },
  {
    number: '04',
    title: 'Community learning',
    text: 'Online classes and shareable resources that make useful health information easier to pass on.',
  },
]

export function ApproachSection() {
  return (
    <section className="belief-section" id="approach">
      <div className="belief-inner page-shell">
        <div className="belief-heading">
          <p className="eyebrow">Our belief</p>
          <h2>
            Care begins when we can <span>talk about it.</span>
          </h2>
        </div>
        <div className="belief-copy">
          <p>
            Bodies are not mysteries to be feared. With clear information and a
            community that listens, people can ask better questions and make
            choices that feel right for them.
          </p>
          <a className="text-link" href="#our-work">
            Get to know our work <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <div className="belief-ticker" aria-hidden="true">
        <span>Knowledge is care</span><i /><span>Health without hush</span><i /><span>Share what you know</span>
      </div>
    </section>
  )
}

export function FocusAreasSection() {
  return (
    <section className="focus-section section-pad" id="our-work">
      <div className="page-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">How we show up</p>
            <h2>
              Useful health education, <span>built around real life.</span>
            </h2>
          </div>
          <p className="section-intro">
            We create room for people to learn, talk, and look out for one another —
            one clear conversation at a time.
          </p>
        </div>

        <div className="focus-grid">
          {focusAreas.map((area, index) => (
            <article className={`focus-card focus-card-${index + 1}`} key={area.number}>
              <span className="focus-number">{area.number}</span>
              <div>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </div>
              <span className="focus-arrow" aria-hidden="true">→</span>
            </article>
          ))}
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
            <p className="eyebrow">A few things to know</p>
            <h2>
              Health knowledge is better <span>when it travels.</span>
            </h2>
          </div>
          <p className="section-intro">
            Explore campaign posts and practical sexual health guides. Each guide
            uses clear, non-judgmental language and links to its source material.
          </p>
        </div>

        <div className="resource-grid">
          {campaignPosts.map((resource, index) => (
            <article className="resource-card" key={resource.slug}>
              <Link
                className={`resource-image resource-image-${index + 1}`}
                href={`/campaigns/${resource.slug}`}
                aria-label={`Read the campaign guide: ${resource.title}`}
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
                  View campaign post <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <section className="health-guides-block" aria-labelledby="health-guides-title">
          <div className="health-guides-heading">
            <div>
              <p className="eyebrow">Sexual and reproductive health</p>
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

        <p className="health-note">
          These materials are for general education and are not a diagnosis or a
          substitute for care from a qualified health professional.
        </p>
      </div>
    </section>
  )
}
