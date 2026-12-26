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
              alt="Flyer for Her Cycle Project’s online breast cancer class featuring Osunmakinwa Omolola and Shokabi Oluwaferanmi, scheduled for October 30, 2026."
              fill
              sizes="(max-width: 760px) 82vw, 34vw"
              className="event-poster-image"
            />
          </div>
          <span className="poster-caption">Learn together, wherever you are.</span>
        </div>

        <div className="event-copy">
          <p className="eyebrow event-eyebrow">
            <span className="event-live-dot" aria-hidden="true" />
            Monthly online class
          </p>
          <h2>
            Let&apos;s learn about <span>breast cancer.</span>
          </h2>
          <p className="event-description">
            Join Her Cycle Project for a community learning session on breast
            cancer — the fundamentals, the signs, and the questions worth asking.
          </p>

          <div className="event-details" aria-label="Class details">
            <div>
              <span className="detail-label">When</span>
              <strong>Friday, October 30, 2026</strong>
            </div>
            <div>
              <span className="detail-label">Time</span>
              <strong>8:00 pm prompt</strong>
            </div>
            <div>
              <span className="detail-label">Where</span>
              <strong>Live on Google Meet</strong>
            </div>
          </div>

          <p className="event-hosts">
            Featuring Osunmakinwa Omolola, nurse/midwife and sexual &amp;
            reproductive health practitioner, with Shokabi Oluwaferanmi, Her
            Cycle Project founder and host.
          </p>
          <a className="button button-light" href={instagramUrl} target="_blank" rel="noopener noreferrer">
            Follow @hercycleproject <span aria-hidden="true">→</span>
          </a>
          <p className="event-follow-note">
            Check the project&apos;s social page for class access updates.
          </p>
        </div>
      </div>
    </section>
  )
}
