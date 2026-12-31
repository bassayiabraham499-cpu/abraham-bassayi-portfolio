import { useScrollReveal } from '../hooks/useScrollReveal'

export default function About() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="section section--white" id="about">
      <div className="container">
        <div ref={ref} className={`about__container fade-up${isVisible ? ' is-visible' : ''}`}>
          <div className="about__photo">
            <img
              src="/assets/abraham-bassayi.png"
              alt="Abraham Bassayi, AI Automation & Business Systems Developer"
              className="about__photo-img"
              loading="lazy"
            />
          </div>

          <div className="about__content">
            <p className="section-label">About</p>
            <h2 className="section-heading">Built for Reliability, Not Hype</h2>

            <p className="about__text">
              I'm Abraham Bassayi, an AI Automation & Business Systems Developer based in Cape Coast, Ghana, working remotely with businesses worldwide. I combine automation platforms, APIs, AI integrations, and modern web development to reduce repetitive work and improve how businesses handle customer enquiries.
            </p>
            <p className="about__text">
              My work spans automated lead management systems, AI-powered customer assistants, multi-channel messaging platforms, ad monitoring workflows, and custom internal applications.
            </p>
            <p className="about__text">
              My approach is straightforward: understand the existing business process first, choose the right technology for the job, build a reliable system, and test it properly before delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
