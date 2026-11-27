import { Database, MessageCircle, Bot, Code2 } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const services = [
  {
    icon: Database,
    iconColor: 'blue',
    title: 'Lead Management & CRM Automation',
    description: 'Capture enquiries from forms, ads, and messaging channels, organize lead records, and automate initial responses and follow-ups.',
    tags: ['Lead Capture & Routing', 'CRM Sync', 'Lead Qualification', 'Follow-Up Automation', 'Status Tracking'],
  },
  {
    icon: MessageCircle,
    iconColor: 'emerald',
    title: 'WhatsApp & Customer Communication Automation',
    description: 'Build structured messaging workflows that handle common enquiries, book calls, and escalate to your team when needed.',
    tags: ['WhatsApp API Workflows', 'Automated Replies', 'Appointment Booking', 'Human Handover', 'Multi-Channel Routing'],
  },
  {
    icon: Bot,
    iconColor: 'light-blue',
    title: 'AI Agents & Intelligent Business Workflows',
    description: 'Integrate AI into business processes to answer customer questions from your data, qualify leads, and reduce repetitive manual work.',
    tags: ['AI Customer Assistants', 'Knowledge-Base Q&A', 'AI Lead Qualification', 'Workflow Agents', 'Human Escalation'],
  },
  {
    icon: Code2,
    iconColor: 'navy',
    title: 'Custom Business Software & Internal Tools',
    description: 'Develop custom web applications, dashboards, and reporting tools tailored to your specific operational requirements.',
    tags: ['Internal Dashboards', 'Custom Web Apps', 'Reporting Tools', 'API Integrations', 'Data Management'],
  },
]

export default function Services() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="section section--white" id="services">
      <div className="container">
        <div ref={ref} className={`fade-up${isVisible ? ' is-visible' : ''}`}>
          <p className="section-label">What I Build</p>
          <h2 className="section-heading">Practical Systems for Better Business Operations</h2>
          <p className="section-subheading">
            Focused systems designed around real operational bottlenecks — from lead response to custom internal tools.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, i) => (
            <div key={i} className={`card service-card fade-up${isVisible ? ' is-visible' : ''}`} style={{ transitionDelay: `${i * 100}ms` }}>
              <div className={`service-card__icon service-card__icon--${service.iconColor}`} aria-hidden="true">
                <service.icon size={24} />
              </div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__description">{service.description}</p>
              <div className="service-card__capabilities">
                {service.tags.map(tag => (
                  <span key={tag} className="service-card__tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
