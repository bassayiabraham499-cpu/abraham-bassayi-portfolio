import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Inbox, Database, MessageSquare, UserCheck, Check } from 'lucide-react'

const flowSteps = [
  {
    icon: Inbox,
    tone: 'blue',
    title: 'New Enquiry Received',
    detail: 'Website form · WhatsApp · Ad campaign',
    status: 'Captured',
  },
  {
    icon: Database,
    tone: 'light-blue',
    title: 'Lead Saved & Qualified',
    detail: 'Details organized in CRM · Requirements tagged',
    status: 'Logged',
  },
  {
    icon: MessageSquare,
    tone: 'emerald',
    title: 'Instant WhatsApp AI Reply',
    detail: 'Answers questions · Shares pricing & details',
    status: 'Replied',
  },
  {
    icon: UserCheck,
    tone: 'emerald',
    title: 'Ready for Your Team',
    detail: 'Qualified prospect escalated for human follow-up',
    status: 'Handed Over',
  },
]

export default function Hero() {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const timer = window.setInterval(() => {
      setActiveStep(prev => (prev + 1) % flowSteps.length)
    }, 2400)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="hero" id="home">
      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            AI Automation & Business Systems Developer
          </div>

          <h1 className="hero__heading">
            Stop Losing Leads to <em>Slow Responses</em> and Manual Busywork.
          </h1>

          <p className="hero__description">
            I build practical AI assistants, WhatsApp workflows, and custom business systems that capture enquiries, automate bookings and payments, and replace hours of repetitive manual work.
          </p>

          <div className="hero__actions">
            <Link
              to="/#contact"
              className="btn btn--primary btn--lg"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Discuss Your Project <ArrowRight size={18} />
            </Link>
            <Link
              to="/#projects"
              className="btn btn--secondary btn--lg"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Explore My Work
            </Link>
          </div>

          <p className="hero__location">
            <MapPin size={15} />
            Based in Ghana · Available for Remote Projects Worldwide
          </p>
        </div>

        <div className="hero__visual">
          <div className="hero__sim" aria-label="Automated lead handling flow preview">
            <div className="hero__sim-header">
              <div className="hero__sim-title-group">
                <span className="hero__sim-live-dot" aria-hidden="true" />
                <span className="hero__sim-title">Lead Response System</span>
              </div>
              <span className="hero__sim-tag">Automated Flow</span>
            </div>

            <div className="hero__sim-enquiry">
              <p className="hero__sim-enquiry-label">Incoming Enquiry</p>
              <p className="hero__sim-enquiry-text">
                “Hi, is this still available? Looking for pricing and next steps.”
              </p>
            </div>

            <div className="hero__sim-steps">
              {flowSteps.map((step, index) => {
                const isActive = index === activeStep
                const isDone = index < activeStep
                const Icon = step.icon

                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={`hero__sim-step${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
                  >
                    <div className={`hero__workflow-icon hero__workflow-icon--${step.tone}`} aria-hidden="true">
                      <Icon size={18} />
                    </div>
                    <div className="hero__sim-step-body">
                      <p className="hero__workflow-label">{step.title}</p>
                      <p className="hero__workflow-sublabel">{step.detail}</p>
                    </div>
                    <span className="hero__sim-status">
                      {isDone && <Check size={12} aria-hidden="true" />}
                      {step.status}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
