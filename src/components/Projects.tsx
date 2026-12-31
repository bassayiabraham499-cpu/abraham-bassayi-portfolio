import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { n8nSystems } from '../data/n8nSystems'

const featuredProjects = [
  {
    slug: 'real-estate-lead-response',
    category: 'Lead Management · WhatsApp AI · Real Estate',
    title: 'Real Estate Lead Response & AI Assistant',
    description: 'Captures property enquiries, qualifies prospects, saves lead details in Airtable, and uses a WhatsApp AI assistant to answer pricing questions and arrange calls.',
    tech: ['WhatsApp AI', 'Airtable', 'Lead Qualification', 'n8n', 'Webhooks'],
    image: '/assets/projects/real-estate/screen-2.jpg',
    imageAlt: 'WhatsApp AI assistant responding to a property enquiry with pricing details and a property photo',
  },
  {
    slug: 'whatsapp-sales-checkout',
    category: 'Sales Automation · WhatsApp AI · Payments',
    title: '24/7 WhatsApp AI Sales Assistant & Automated Checkout',
    description: 'Turns WhatsApp product enquiries into paid orders 24/7 with voice note support, local delivery pricing, payment checkout links, stock updates, and 30-minute cart recovery.',
    tech: ['WhatsApp API', 'Gemini AI', 'PostgreSQL', 'Payment Checkout', 'n8n'],
    image: '/assets/projects/wf1/whatsapp.png',
    imageAlt: 'WhatsApp AI sales assistant answering product questions and sending a checkout link',
  },
  {
    slug: 'appointment-booking-system',
    category: 'Booking Automation · Calendar Sync · Deposits',
    title: 'WhatsApp Appointment Booking & Commitment Deposit System',
    description: 'Checks live Google Calendar availability, locks chosen slots for 30 minutes to prevent double booking, collects booking deposits, and sends 24h and 2h reminders.',
    tech: ['Google Calendar', 'PostgreSQL', 'WhatsApp API', 'Deposits', 'n8n'],
    image: '/assets/projects/wf3/whatsapp.png',
    imageAlt: 'WhatsApp appointment booking conversation showing available time slots',
  },
  {
    slug: 'admind-os',
    category: 'Custom Software · AI Research · Chrome Extension',
    title: 'AdMind OS: Competitor Intelligence & Creative Strategy Platform',
    description: 'Captures live ads and landing pages from Meta Ads Library via Chrome extension, stores media in ImageKit, runs Gemini AI teardowns, and exports Excel and Word dossiers.',
    tech: ['React', 'Firestore', 'Cloudflare Workers', 'Gemini AI', 'Chrome Extension'],
    image: '/assets/projects/admind-os/the-vault.png',
    imageAlt: 'AdMind OS Vault interface showing saved ad creatives and AI analysis controls',
  },
]

const additionalProjects = [
  {
    slug: 'bank-transfer-verifier',
    category: 'AI Vision · Fraud Prevention · Finance',
    title: 'Automated Bank Transfer & Receipt Fraud Verifier',
    description: 'Protects businesses from fake or reused payment screenshots by extracting receipt details with AI Vision, blocking duplicate IDs, and cross-checking real bank credits.',
    tech: ['Gemini Vision', 'PostgreSQL', 'Google Drive', 'WhatsApp API'],
    image: '/assets/projects/wf2/whatsapp.jpg',
    imageAlt: 'WhatsApp receipt verification flow checking a bank transfer screenshot',
  },
  {
    slug: 'meta-ads-reporting',
    category: 'Marketing Automation · Reporting · AI Insights',
    title: 'Meta Ads Performance Audit & Alert System',
    description: 'Monitors multi-client Meta ad accounts against CPA and ROAS targets, flags unusual performance shifts, and sends AI-assisted reviews via Slack, Gmail, and Google Docs.',
    tech: ['Meta Graph API', 'JavaScript', 'Google Docs', 'Slack', 'Gmail'],
    image: '/assets/projects/meta-ads/weekly-gmail-report.png',
    imageAlt: 'Automated weekly Meta Ads executive performance report delivered via Gmail',
  },
  {
    slug: 'invoice-chaser-receipts',
    category: 'Billing Automation · PDF Generation · Email & WhatsApp',
    title: 'Automated Invoice Chaser & Instant PDF Receipt Generator',
    description: 'Runs a 5-stage overdue reminder schedule via WhatsApp and email, checks live balances before sending, and delivers branded Google Docs PDF receipts upon payment.',
    tech: ['Google Docs', 'Gmail', 'WhatsApp API', 'PostgreSQL'],
    image: '/assets/projects/wf5/gmail-paid.jpg',
    imageAlt: 'Automated paid invoice confirmation email with branded PDF receipt attachment',
  },
  {
    slug: 'automated-quoting-pdf',
    category: 'Quoting Automation · PDF Proposals · WhatsApp',
    title: 'WhatsApp Instant Quotation & PDF Proposal Generator',
    description: 'Collects customer requirements by text or voice note, calculates accurate equipment and pricing using verified rules, sends complex jobs to your team, and delivers a ready-to-sign PDF quote.',
    tech: ['JavaScript', 'Google Docs', 'WhatsApp API', 'Gemini AI'],
    image: '/assets/projects/wf6/whatsapp.jpg',
    imageAlt: 'WhatsApp quoting conversation delivering an automated PDF proposal',
  },
  {
    slug: 'lead-generation-outreach',
    category: 'Lead Generation · Custom Software · B2B Outreach',
    title: 'AI Lead Discovery & Outreach Dashboard',
    description: 'Discovers businesses actively running Meta ads, organizes decision-maker contacts, and prepares tailored outreach drafts across LinkedIn, WhatsApp, and email.',
    tech: ['AI Research', 'Web Dashboard', 'Meta Ad Library', 'Cold Email'],
    image: '/assets/projects/lead-generation/dashboard.png',
    imageAlt: 'AI Lead Discovery and Outreach Dashboard displaying verified businesses, decision-maker targets, and outreach drafts',
  },
  {
    slug: 'multi-channel-messaging',
    category: 'Custom Software · Messaging Automation',
    title: 'Smooth Reply — Multi-Channel Messaging Platform',
    description: 'Automates comment and keyword replies across Instagram, Facebook, YouTube, and Threads, featuring follow-gated offers, per-post rules, and a custom AI agent.',
    tech: ['React', 'Vite', 'Meta APIs', 'Webhooks', 'AI Agent'],
    image: '/assets/projects/messaging/manychat-3.png',
    imageAlt: 'Smooth Reply Leads & Audience CRM showing leads captured across Instagram, Threads, YouTube, and Facebook',
  },
  {
    slug: 'instagram-whatsapp-funnel',
    category: 'Social Automation · Lead Capture · WhatsApp',
    title: 'Self-Hosted Instagram Comment-to-WhatsApp Lead Funnel',
    description: 'Monitors Instagram comments for trigger keywords, replies publicly, sends an instant DM with a WhatsApp handoff link, and qualifies DM replies into Google Sheets.',
    tech: ['Meta Graph API', 'PostgreSQL', 'Gemini AI', 'Google Sheets'],
    image: '/assets/projects/wf4/insta-2.png',
    imageAlt: 'Instagram DM automation sending a pre-filled WhatsApp link after a comment trigger',
  },
]

// Ensure n8nSystems reference stays valid for route generation
void n8nSystems

export default function Projects() {
  const { ref, isVisible } = useScrollReveal()
  const [showAll, setShowAll] = useState(() => {
    try {
      return sessionStorage.getItem('portfolio_show_all_projects') === 'true'
    } catch {
      return false
    }
  })

  const saveScrollPosition = () => {
    try {
      sessionStorage.setItem('portfolio_home_scroll', String(window.scrollY))
    } catch {
      // Ignore storage errors
    }
  }

  const toggleShowAll = () => {
    setShowAll(prev => {
      const next = !prev
      try {
        sessionStorage.setItem('portfolio_show_all_projects', String(next))
      } catch {
        // Ignore storage errors
      }
      return next
    })
  }

  return (
    <section className="section" id="projects">
      <div className="container">
        <div ref={ref} className={`fade-up${isVisible ? ' is-visible' : ''}`}>
          <p className="section-label">Portfolio</p>
          <h2 className="section-heading">Production Systems Built for Real Businesses</h2>
          <p className="section-subheading">
            Practical systems built to capture more leads, eliminate repetitive manual work, and replace expensive monthly tools.
          </p>
        </div>

        <div className="projects__grid">
          {featuredProjects.map((project, i) => (
            <div
              key={project.slug}
              className={`project-card${i === 0 ? ' project-card--featured' : ''} fade-up${isVisible ? ' is-visible' : ''}`}
              style={{ transitionDelay: `${i * 100}ms` }}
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

                <Link
                  to={`/projects/${project.slug}`}
                  className="project-card__link"
                  onClick={saveScrollPosition}
                >
                  View Case Study <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="n8n-section" id="n8n-systems">
          <div className="n8n-section__toggle-bar">
            <div>
              <h3 className="n8n-section__title">More Automation &amp; Software Systems</h3>
              <p className="n8n-section__subtitle">
                Explore {additionalProjects.length} more systems covering fraud prevention, ad reporting, invoicing, quoting, and outreach.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--outline"
              onClick={toggleShowAll}
              aria-expanded={showAll}
              aria-controls="more-projects-grid"
            >
              {showAll ? (
                <>Show Fewer Systems <ChevronUp size={16} /></>
              ) : (
                <>View All {featuredProjects.length + additionalProjects.length} Systems <ChevronDown size={16} /></>
              )}
            </button>
          </div>

          {showAll && (
            <div className="n8n-grid" id="more-projects-grid">
              {additionalProjects.map(system => (
                <article key={system.slug} className="n8n-card">
                  <div className="n8n-card__media">
                    <img
                      src={system.image}
                      alt={system.imageAlt}
                      className="n8n-card__img"
                      loading="lazy"
                    />
                  </div>
                  <div className="n8n-card__body">
                    <div className="n8n-card__meta">
                      <span className="n8n-card__category">{system.category}</span>
                    </div>
                    <h4 className="n8n-card__title">{system.title}</h4>
                    <p className="n8n-card__desc">{system.description}</p>
                    <div className="n8n-card__footer">
                      <div className="project-card__tech" style={{ marginBottom: '1rem' }}>
                        {system.tech.slice(0, 4).map(t => (
                          <span key={t} className="project-card__tech-tag">{t}</span>
                        ))}
                      </div>
                      <Link
                        to={`/projects/${system.slug}`}
                        className="project-card__link"
                        onClick={saveScrollPosition}
                      >
                        View Case Study <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
