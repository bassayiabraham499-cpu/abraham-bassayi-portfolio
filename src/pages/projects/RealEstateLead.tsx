import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronRight } from 'lucide-react'

export default function RealEstateLead() {
  useEffect(() => {
    document.title = 'Real Estate Lead Response & AI Assistant | Abraham Bassayi'
  }, [])

  return (
    <main className="case-study">
      <section className="case-study__hero">
        <div className="container">
          <div className="case-study__hero-grid case-study__hero-grid--with-video">
            <div>
              <div className="case-study__breadcrumb">
                <Link to="/">Home</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <Link to="/#projects">Projects</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span style={{ color: '#CBD5E1' }}>Real Estate Lead Response</span>
              </div>
              <p className="case-study__category">Lead Management · AI Automation · Real Estate</p>
              <h1 className="case-study__title">Real Estate Lead Response & AI Assistant</h1>
              <p className="case-study__summary">
                A lead management and AI-powered customer communication system designed for real estate businesses.
              </p>
              <div className="case-study__meta">
                <div className="case-study__meta-item">
                  <span className="case-study__meta-label">Category</span>
                  <span className="case-study__meta-value">Lead Management</span>
                </div>
                <div className="case-study__meta-item">
                  <span className="case-study__meta-label">Type</span>
                  <span className="case-study__meta-value">Independent Project</span>
                </div>
                <div className="case-study__meta-item">
                  <span className="case-study__meta-label">Platform</span>
                  <span className="case-study__meta-value">n8n · Airtable · WhatsApp</span>
                </div>
              </div>
            </div>

            <div className="case-study__hero-video-wrap">
              <video
                className="case-study__hero-video"
                autoPlay
                muted
                loop
                controls
                playsInline
                preload="metadata"
                poster="/assets/projects/real-estate/n8n-workflow.png"
                aria-label="Real Estate Lead Response & AI Assistant demo video"
              >
                <source
                  src="https://ik.imagekit.io/abbasyl123/videos%20optional%20/REAL%20ESTATE.mp4?updatedAt=1795783452151"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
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
                This project is an automated lead management and AI-powered customer communication system designed specifically for real estate businesses. It addresses the common challenge of managing property enquiries efficiently and ensuring prospective buyers and renters receive timely, helpful responses.
              </p>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">The Business Problem</h2>
              <p>
                Real estate businesses receive enquiries from prospective buyers and renters through various channels. Managing these enquiries manually can make it difficult to:
              </p>
              <ul>
                <li>Respond to new enquiries quickly and consistently</li>
                <li>Keep track of prospect information and conversation history</li>
                <li>Provide property details outside of business hours</li>
                <li>Arrange viewings and follow-up conversations efficiently</li>
                <li>Identify which leads need immediate personal attention</li>
              </ul>
              <p>
                These challenges can lead to missed opportunities and a poor experience for potential customers.
              </p>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Project Objectives</h2>
              <ul>
                <li>Automate the capture and organization of incoming property enquiries</li>
                <li>Provide immediate automated responses to new leads</li>
                <li>Build an AI assistant capable of answering common property questions</li>
                <li>Support call-booking workflows for interested prospects</li>
                <li>Allow human intervention when enquiries require personal attention</li>
                <li>Centralize lead data for easy tracking and management</li>
              </ul>
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/real-estate/n8n-workflow.png"
                alt="n8n workflow showing intake, Airtable storage, AI lead qualification, human approval, and WhatsApp dispatch"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">How the Workflow Operates</h2>
              <p>The workflow follows a structured process from initial enquiry to customer engagement:</p>
              <ul>
                <li>
                  <strong>Lead Capture:</strong> Form submissions from the website are captured via webhooks and processed automatically.
                </li>
                <li>
                  <strong>Data Storage & Saving Lead Details:</strong> Lead details and conversation context are automatically saved and organized in Airtable, creating a centralized database of all enquiries.
                </li>
                <li>
                  <strong>Instant Notifications:</strong> The system sends initial notifications through email and WhatsApp to alert the business of new enquiries.
                </li>
                <li>
                  <strong>AI Lead Qualification & Assistant:</strong> A WhatsApp-based AI assistant qualifies prospects, captures key requirements, and responds to customer questions about properties, providing information on prices, locations, and details based on available information.
                </li>
                <li>
                  <strong>Call Booking:</strong> The system supports call-booking workflows when prospects are ready to schedule a conversation or viewing.
                </li>
                <li>
                  <strong>Human Handover:</strong> When an enquiry requires personal attention or falls outside the AI assistant's scope, the workflow allows human intervention.
                </li>
              </ul>
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/real-estate/screen-1.jpg"
                alt="Real estate lead response conversation and notification view"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Key Functionality</h2>
              <ul>
                <li>Automated form submission capture and webhook processing</li>
                <li>AI-assisted lead qualification to assess prospect intent and requirements</li>
                <li>Saving and organizing lead details in Airtable</li>
                <li>Email and WhatsApp notification system</li>
                <li>WhatsApp-based AI customer assistant</li>
                <li>Property information retrieval (prices, locations, details)</li>
                <li>Call-booking workflow support</li>
                <li>Human escalation and intervention capabilities</li>
              </ul>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Technologies Used</h2>
              <div className="case-study__tech-list">
                {['n8n', 'Airtable', 'WhatsApp Integration', 'AI Model Integration', 'Webhooks', 'Email Integration'].map(tech => (
                  <span key={tech} className="case-study__tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Development Notes & Limitations</h2>
              <div className="case-study__note">
                <p className="case-study__note-label">Project Context</p>
                <p>
                  This is an independently developed project. No conversion rates, lead response improvements, customer counts, or revenue results are claimed. The system demonstrates the technical capability to build automated lead management workflows for real estate businesses.
                </p>
              </div>
              <p>
                The AI assistant's responses are based on available property data and are designed to handle common questions. Complex or unusual enquiries are escalated to human agents. Integration with WhatsApp depends on third-party API configuration and account permissions.
              </p>
            </div>

            <div className="case-study__cta">
              <h3>Need a Similar System?</h3>
              <p>If your business struggles with managing enquiries and following up with leads, let's discuss how automation can help.</p>
              <Link to="/#contact" className="btn btn--primary btn--lg">Discuss Your Project</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
