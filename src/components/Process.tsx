import { useScrollReveal } from '../hooks/useScrollReveal'

const steps = [
  {
    number: '01',
    title: 'Understand',
    text: 'I map your current workflow, spot where leads or hours are slipping away, and define clear goals before writing any logic.',
  },
  {
    number: '02',
    title: 'Design With Guardrails',
    text: 'I separate AI conversation from strict code rules so prices, stock, and calendar slots are never guessed or double booked.',
  },
  {
    number: '03',
    title: 'Build & Connect',
    text: 'I integrate your forms, WhatsApp, CRM, calendar, and payment links with duplicate protection and clean human handover.',
  },
  {
    number: '04',
    title: 'Test & Monitor',
    text: 'I test real edge cases, add automated error alerts so nothing fails silently, and hand over clear documentation.',
  },
]

export default function Process() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="section section--white" id="process">
      <div className="container">
        <div ref={ref} className={`text-center mx-auto fade-up${isVisible ? ' is-visible' : ''}`}>
          <p className="section-label" style={{ textAlign: 'center' }}>How I Work</p>
          <h2 className="section-heading mx-auto" style={{ textAlign: 'center', maxWidth: '580px' }}>
            From Business Bottleneck to Reliable System
          </h2>
          <p className="section-subheading mx-auto" style={{ textAlign: 'center', maxWidth: '560px' }}>
            Built for daily reliability, with strict data checks, error alerts, and human handover where it matters.
          </p>
        </div>

        <div className="process__grid">
          {steps.map((step, i) => (
            <div key={i} className={`process__step fade-up${isVisible ? ' is-visible' : ''}`} style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="process__number" aria-hidden="true">{step.number}</div>
              <div className="process__step-content">
                <h3 className="process__title">{step.title}</h3>
                <p className="process__text">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
