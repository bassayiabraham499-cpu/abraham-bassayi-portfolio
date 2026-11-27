import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronRight } from 'lucide-react'

export default function LeadGenerationOutreach() {
  useEffect(() => {
    document.title = 'AI Lead Discovery & Outreach Dashboard | Abraham Bassayi'
  }, [])

  return (
    <main className="case-study">
      <section className="case-study__hero">
        <div className="container">
          <div className="case-study__breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/#projects">Projects</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span style={{ color: '#CBD5E1' }}>AI Lead Discovery & Outreach</span>
          </div>
          <p className="case-study__category">Lead Generation · Custom Software · AI Automation</p>
          <h1 className="case-study__title">AI Lead Discovery & Outreach Dashboard</h1>
          <p className="case-study__summary">
            An AI-assisted B2B prospecting and outreach system that discovers businesses actively running Meta ads, organizes decision-maker contacts, and prepares tailored outreach messages across LinkedIn, WhatsApp, and email inside a clean dashboard.
          </p>
          <div className="case-study__meta">
            <div className="case-study__meta-item">
              <span className="case-study__meta-label">Category</span>
              <span className="case-study__meta-value">Lead Generation & Outreach</span>
            </div>
            <div className="case-study__meta-item">
              <span className="case-study__meta-label">Type</span>
              <span className="case-study__meta-value">Independent Project</span>
            </div>
            <div className="case-study__meta-item">
              <span className="case-study__meta-label">Channels</span>
              <span className="case-study__meta-value">LinkedIn · WhatsApp · Email</span>
            </div>
          </div>
        </div>
      </section>

      <section className="case-study__body">
        <div className="container">
          <div className="case-study__content">
            <div style={{ marginBottom: '2rem' }}>
              <Link to="/#projects" className="btn btn--ghost">
                <ArrowLeft size={16} /> Back to Selected Work
              </Link>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Project Overview</h2>
              <p>
                This system streamlines B2B prospecting by combining AI-assisted lead research with a clean, actionable outreach dashboard. Instead of manually searching ad libraries, copying contact details into spreadsheets, and writing every cold message from scratch, it identifies businesses actively running Meta ads, verifies their active offers and decision-maker contacts, and prepares channel-specific outreach drafts ready for one-click review and sending.
              </p>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">The Business Problem</h2>
              <p>
                Finding qualified B2B prospects who are actively spending money on marketing—and reaching the right decision-maker with a relevant message—takes hours of manual research across ad libraries, company websites, and LinkedIn. Generic cold outreach gets ignored, while personalized research is slow to do manually.
              </p>
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/lead-generation/dashboard.png"
                alt="Lead Discovery & Outreach Dashboard showing verified businesses, decision-maker targets, WhatsApp numbers, and multi-channel pitch drafts"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">How the System Operates</h2>
              <ul>
                <li>
                  <strong>AI-Assisted Lead Discovery:</strong> Searches for target businesses actively running Meta ads, gathering their active ad context, featured offers/listings, website, WhatsApp line, and decision-maker details.
                </li>
                <li>
                  <strong>Meta Ad Verification:</strong> Links directly to the prospect's live Meta Ad Library entry so the sender can verify the exact campaign before reaching out.
                </li>
                <li>
                  <strong>Multi-Channel Outreach Drafts:</strong> Generates tailored, editable pitches for five formats—LinkedIn Connection Note (with character counter), InMail / Full DM, WhatsApp Direct, Team / Assistant, and Cold Email.
                </li>
                <li>
                  <strong>Actionable Outreach Workspace:</strong> Provides one-click actions to open LinkedIn, inspect Meta ads, copy messages, open email drafts, edit pitches, and mark prospects as sent.
                </li>
              </ul>
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/lead-generation/cold-email.png"
                alt="Tailored cold email pitch tab with decision-maker details, verified WhatsApp line, and one-click Email Team action"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/lead-generation/meta-ad-verification.png"
                alt="Live Meta Ad Library verification showing the prospect's active sponsored campaign"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/lead-generation/agent-discovery.png"
                alt="AI agent workflow discovering verified businesses running Meta ads and pushing them into the outreach dashboard"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Technologies Used</h2>
              <div className="case-study__tech-list">
                {['AI Agent Research', 'Web Dashboard', 'Meta Ad Library', 'LinkedIn & WhatsApp Workflows', 'Email Outreach'].map(tech => (
                  <span key={tech} className="case-study__tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Development Notes</h2>
              <div className="case-study__note">
                <p className="case-study__note-label">Project Context</p>
                <p>
                  This is an independently developed system designed to support human-reviewed B2B outreach. No reply rates or conversion guarantees are claimed—messages are prepared for review, editing, and manual dispatch by the operator.
                </p>
              </div>
            </div>

            <div className="case-study__cta">
              <h3>Need a Custom Lead Research & Outreach System?</h3>
              <p>If your team wants a faster, more organized way to find qualified prospects and manage personalized outreach, let's discuss what you need.</p>
              <Link to="/#contact" className="btn btn--primary btn--lg">Discuss Your Project</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
