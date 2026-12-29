import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { n8nSystems } from '../data/n8nSystems'

const projects = [
  {
    slug: 'real-estate-lead-response',
    category: 'Lead Management · AI Automation · Real Estate',
    title: 'Real Estate Lead Response & AI Assistant',
    description: 'Captures property enquiries, qualifies prospects, saves lead details in Airtable, and uses a WhatsApp AI assistant to answer property questions and arrange calls.',
    tech: ['n8n', 'Airtable', 'WhatsApp', 'AI Integration', 'Webhooks'],
    image: '/assets/projects/real-estate/screen-2.jpg',
    imageAlt: 'WhatsApp AI assistant responding to a property enquiry with pricing details and a property photo',
    featured: true,
  },
  {
    slug: 'multi-channel-messaging',
    category: 'Custom Software · Messaging Automation',
    title: 'Smooth Reply — Multi-Channel Messaging Platform',
    description: 'Automates comment and keyword replies across Instagram, Facebook, YouTube, and Threads—featuring follow-gated offers, per-post rules, and a custom AI agent.',
    tech: ['React', 'Vite', 'APIs', 'Webhooks', 'AI Agent'],
    image: '/assets/projects/messaging/manychat-3.png',
    imageAlt: 'Smooth Reply Leads & Audience CRM showing leads captured across Instagram, Threads, YouTube, and Facebook',
    featured: false,
  },
  {
    slug: 'meta-ads-reporting',
    category: 'Marketing Automation · Reporting · AI Integration',
    title: 'Meta Ads Performance Audit & Alert System',
    description: 'Monitors multi-client Meta ad accounts against CPA and ROAS targets, flags unusual performance shifts, and sends AI-assisted reviews via Slack, Gmail, and Google Docs.',
    tech: ['n8n', 'JavaScript', 'Meta Graph API', 'Slack', 'Gmail'],
    image: '/assets/projects/meta-ads/weekly-gmail-report.png',
    imageAlt: 'Automated weekly Meta Ads executive performance report delivered via Gmail',
    featured: false,
  },
  {
    slug: 'admind-os',
    category: 'Custom Software · AI-Powered Research Tools',
    title: 'AdMind OS: Competitor Intelligence & Creative Strategy Platform',
    description: 'Captures live ads and landing pages from Meta Ads Library via Chrome extension, stores media in ImageKit, runs Gemini AI teardowns, and exports Excel and Word dossiers.',
    tech: ['React', 'Firestore', 'Cloudflare Workers', 'Gemini AI', 'ImageKit'],
    image: '/assets/projects/admind-os/the-vault.png',
    imageAlt: 'AdMind OS Vault interface showing saved ad creatives and AI analysis controls',
    featured: false,
  },
  {
    slug: 'lead-generation-outreach',
    category: 'Lead Generation · Custom Software · AI Automation',
    title: 'AI Lead Discovery & Outreach Dashboard',
    description: 'Discovers businesses actively running Meta ads, organizes decision-maker contacts, and prepares tailored outreach drafts across LinkedIn, WhatsApp, and email.',
    tech: ['AI Research', 'Web Dashboard', 'Meta Ad Library', 'WhatsApp', 'Cold Email'],
    image: '/assets/projects/lead-generation/dashboard.png',
    imageAlt: 'AI Lead Discovery and Outreach Dashboard displaying verified businesses, decision-maker targets, and outreach drafts',
    featured: false,
  },
]

export default function Projects() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="section" id="projects">
      <div className="container">
        <div ref={ref} className={`fade-up${isVisible ? ' is-visible' : ''}`}>
          <p className="section-label">Portfolio</p>
          <h2 className="section-heading">Selected Work</h2>
          <p className="section-subheading">
            A selection of automation systems, AI-powered workflows and custom software projects I've developed.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <div
              key={project.slug}
              className={`project-card${project.featured ? ' project-card--featured' : ''} fade-up${isVisible ? ' is-visible' : ''}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="project-card__image">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="project-card__img"
                  loading="lazy"
                />
              </div>

              <div className="project-card__content">
                <p className="project-card__category">{project.category}</p>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">{project.description}</p>

                <div className="project-card__tech">
                  {project.tech.map(t => (
                    <span key={t} className="project-card__tech-tag">{t}</span>
                  ))}
                </div>

                <Link to={`/projects/${project.slug}`} className="project-card__link">
                  View Case Study <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="n8n-section" id="n8n-systems">
          <div className="n8n-section__header">
            <p className="section-label">Automation Library</p>
            <h3 className="n8n-section__title">Production n8n Systems</h3>
            <p className="n8n-section__subtitle">
              Six end-to-end n8n workflows built with PostgreSQL idempotency, strict pricing guards, and automated error alerts.
            </p>
          </div>

          <div className="n8n-grid">
            {n8nSystems.map(system => (
              <article key={system.slug} className="n8n-card">
                <div className="n8n-card__media">
                  <img
                    src={system.cardImage}
                    alt={system.cardImageAlt}
                    className="n8n-card__img"
                    loading="lazy"
                  />
                </div>
                <div className="n8n-card__body">
                  <div className="n8n-card__meta">
                    <span className="n8n-card__category">{system.category}</span>
                    <span className="n8n-card__code">{system.code}</span>
                  </div>
                  <h4 className="n8n-card__title">{system.title}</h4>
                  <p className="n8n-card__desc">{system.shortDescription}</p>
                  <div className="n8n-card__footer">
                    <div className="project-card__tech" style={{ marginBottom: '1rem' }}>
                      {system.tech.slice(0, 4).map(t => (
                        <span key={t} className="project-card__tech-tag">{t}</span>
                      ))}
                    </div>
                    <Link to={`/projects/${system.slug}`} className="project-card__link">
                      View Case Study <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
