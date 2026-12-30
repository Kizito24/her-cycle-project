import Image from 'next/image'

const heroImage =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BNJO9621.JPG-cQLoVZpjSyvNA6Pqja2VlwrNSDBV9f.jpeg'

export function HeroSection() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-inner page-shell">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Health education, with care
          </p>
          <h1>
            Health knowledge for <span>every body.</span>
          </h1>
          <p className="hero-description">
            Her Cycle Project makes health knowledge easier to find, understand, and share —
            from cycle and reproductive health to cancer awareness and community learning,
            for people of every gender and lived experience.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#topics">
              Explore health topics <span aria-hidden="true">→</span>
            </a>
            <a className="button button-quiet" href="#next-event">
              Community learning
            </a>
          </div>
          <div className="hero-note-row">
            <span className="hero-note-mark" aria-hidden="true">H</span>
            <p>
              A community-first space for honest conversations and informed choices.
            </p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo-frame">
            <Image
              src={heroImage}
              alt="A pink breast cancer awareness ribbon pinned to a warm knit sweater."
              fill
              priority
              sizes="(max-width: 760px) 90vw, 44vw"
              className="hero-photo"
            />
          </div>
          <span className="hero-orbit orbit-one" aria-hidden="true" />
          <span className="hero-orbit orbit-two" aria-hidden="true" />
        </div>
      </div>
      <div className="hero-bottom page-shell" aria-label="Our values">
        <span>Learn with confidence</span>
        <span>Ask without shame</span>
        <span>Pass knowledge on</span>
      </div>
    </section>
  )
}
