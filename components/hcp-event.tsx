import Image from 'next/image'

const classPoster =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FUPZ4675.JPG-4CBBU5jA2fOk14WZFElhqiPKMTfdAi.jpeg'
const instagramUrl = 'https://www.instagram.com/hercycleproject/'

export function CommunityEventSection() {
  return (
    <section className="event-section" id="next-event">
      <div className="event-inner page-shell">
        <div className="event-poster-wrap">
          <div className="event-poster">
            <Image
              src={classPoster}
              alt="Flyer for Her Cycle Project’s past online breast cancer class featuring Osunmakinwa Omolola and Shokabi Oluwaferanmi."
              fill
              sizes="(max-width: 760px) 82vw, 34vw"
              className="event-poster-image"
            />
          </div>
          <span className="poster-caption">Learn together, wherever you are.</span>
        </div>

        <div className="event-copy">
          <p className="eyebrow event-eyebrow">From our class archive</p>
          <h2>
            Learn together, <span>without judgment.</span>
          </h2>
          <p className="event-description">
            Her Cycle Project hosts accessible online conversations about health
            topics that are often difficult to discuss. A past class is shown below.
          </p>

          <div className="event-details" aria-label="Class details">
            <div>
              <span className="detail-label">Date</span>
              <strong>Friday, October 30, 2026</strong>
            </div>
            <div>
              <span className="detail-label">Status</span>
              <strong>Completed</strong>
            </div>
            <div>
              <span className="detail-label">Topic</span>
              <strong>Breast cancer</strong>
            </div>
          </div>

          <p className="event-hosts">
            Featuring Osunmakinwa Omolola, nurse/midwife and sexual &amp;
            reproductive health practitioner, with Shokabi Oluwaferanmi, Her
            Cycle Project founder and host.
          </p>
          <a className="button button-light" href={instagramUrl} target="_blank" rel="noopener noreferrer">
            Check for future classes <span aria-hidden="true">→</span>
          </a>
          <p className="event-follow-note">
            Follow the project&apos;s social page for announcements and access updates.
          </p>
        </div>
      </div>
    </section>
  )
}
