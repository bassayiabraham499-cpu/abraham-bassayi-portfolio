import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronRight } from 'lucide-react'

export default function AdMindOS() {
  useEffect(() => {
    document.title = 'AdMind OS: Competitor Intelligence & Creative Strategy Platform | Abraham Bassayi'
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
                <span style={{ color: '#CBD5E1' }}>AdMind OS</span>
              </div>
              <p className="case-study__category">Custom Software · AI-Powered Research Tools</p>
              <h1 className="case-study__title">AdMind OS: Competitor Intelligence & Creative Strategy Platform</h1>
              <p className="case-study__summary">
                An end-to-end competitor intelligence and creative strategy system for media buyers, agencies, and marketers—turning Meta Ad Library research into organized creative vaults, AI offer teardowns, remixed angles, and client-ready dossiers.
              </p>
              <div className="case-study__meta">
                <div className="case-study__meta-item">
                  <span className="case-study__meta-label">Category</span>
                  <span className="case-study__meta-value">Custom Software</span>
                </div>
                <div className="case-study__meta-item">
                  <span className="case-study__meta-label">Type</span>
                  <span className="case-study__meta-value">Independent Project</span>
                </div>
                <div className="case-study__meta-item">
                  <span className="case-study__meta-label">Stack</span>
                  <span className="case-study__meta-value">React · Firestore · Cloudflare Workers · Gemini · ImageKit</span>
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
                poster="/assets/projects/admind-os/the-vault.png"
                aria-label="AdMind OS product demo video"
              >
                <source
                  src="https://ik.imagekit.io/abbasyl123/videos%20optional%20/ADMINDOS%201.mp4?updatedAt=1795784226247"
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
              <h2 className="case-study__section-title">Product Concept & Original Problem</h2>
              <p>
                Media buyers and creative teams spend hours manually screenshotting competitor ads, copying ad text into spreadsheets, and losing track of landing pages. AdMind OS originated from an internal workflow for collecting advertising references and evolved into a four-layer platform: capture live ads in one click, archive full-resolution media in the Creative Vault, run AI teardowns and remixes, and export polished deliverables.
              </p>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Step 1: Capture Engine (Chrome Extension)</h2>
              <p>
                An in-DOM scraper operating directly on Meta's Ad Library (<code>facebook.com/ads/library/*</code>):
              </p>
              <ul>
                <li>
                  <strong>One-Click Saving:</strong> Injects a <em>"Save to AdMind"</em> button onto ad cards so marketers can capture ads without leaving the library.
                </li>
                <li>
                  <strong>Auto-Expansion & Full Extraction:</strong> Programmatically clicks collapsed <em>"See More"</em> buttons before parsing advertiser name, page ID, body copy, headline, description, CTA label, Library ID, and permalink.
                </li>
                <li>
                  <strong>Carousels & Landing Page Capture:</strong> Scans multi-slide carousel ads sequentially and captures a screenshot of the destination sales page alongside the ad creative.
                </li>
                <li>
                  <strong>Real-Time Cloud Sync:</strong> Streams media to ImageKit and structured ad records to Cloud Firestore via the extension's background service worker.
                </li>
              </ul>
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/admind-os/ads-library-extension.png"
                alt="AdMind OS Chrome extension capturing live competitor ads directly from Meta Ads Library"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Step 2: The Creative Vault (React + Firestore + ImageKit)</h2>
              <p>
                A real-time React 19 and Vite workspace that organizes captured ads and funnels:
              </p>
              <ul>
                <li>
                  <strong>Live Snapshot Feed:</strong> Ads saved in the Chrome extension appear immediately in the web dashboard via Firestore snapshot listeners.
                </li>
                <li>
                  <strong>Media Inspector & 1-Click Download:</strong> Interactive carousel player, ImageKit-hosted video/image playback, fullscreen lightbox, landing page toggle, and 1-click high-resolution downloads.
                </li>
                <li>
                  <strong>Organization & Filtering:</strong> Custom folders, batch move/delete actions, keyword and advertiser search, format filters (images vs. videos), and active/inactive status filters.
                </li>
              </ul>
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/admind-os/the-vault.png"
                alt="AdMind OS Vault displaying saved ad creatives, landing page toggle, copy fields, 1-Click Remix, and Analyze with AI controls"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Step 3: AI Strategy Engine (Cloudflare Workers + Gemini)</h2>
              <p>
                Serverless Cloudflare Edge Workers connected to Google Gemini turn saved references into structured creative strategy:
              </p>
              <ul>
                <li>
                  <strong>1-Click Ad Remix:</strong> Analyzes a saved ad's hook, angle, and CTA to generate three variations: Direct Response, Problem-Agitate-Solve (PAS), and Curiosity/Contrarian hooks.
                </li>
                <li>
                  <strong>Side-by-Side Offer Teardown:</strong> Compares a competitor's ad and landing page against your own offer to surface competitor vulnerabilities, positioning gaps, disruption angles, and visual/script direction.
                </li>
                <li>
                  <strong>Creative Director AI Assistant:</strong> Interactive chat connected to your ad library for drafting UGC video scripts, visual prompts, and offer angles.
                </li>
              </ul>
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/admind-os/ai-analysis.png"
                alt="AdMind OS AI-powered ad teardown and creative analysis view"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Step 4: Client Management & Production Export</h2>
              <ul>
                <li>
                  <strong>Multi-Format Exports:</strong> Generates formatted Excel (<code>.xlsx</code>) sheets with embedded <code>=IMAGE(...)</code> creative previews, polished Word (<code>.docx</code>) campaign briefs, plus CSV and TXT exports.
                </li>
                <li>
                  <strong>Client Hub & Pulse Feed:</strong> Manages client ad account profiles, budgets, and CPA/CTR warning thresholds across multiple currencies (<code>$</code>, <code>€</code>, <code>£</code>, <code>GH₵</code>, <code>₦</code>).
                </li>
                <li>
                  <strong>Scratchpad Studio:</strong> Rich-text copywriting workspace with voice-to-text dictation for drafting scripts and hooks.
                </li>
              </ul>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Technologies Used</h2>
              <div className="case-study__tech-list">
                {['React', 'Vite', 'Firebase Authentication', 'Cloud Firestore', 'Cloudflare Workers', 'Gemini AI', 'ImageKit', 'Chrome Extension'].map(tech => (
                  <span key={tech} className="case-study__tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Development Notes</h2>
              <div className="case-study__note">
                <p className="case-study__note-label">Project Context</p>
                <p>
                  This is an independently developed software project. All captured media assets are currently hosted via ImageKit rather than Google Drive (which was only used during early prototyping).
                </p>
              </div>
            </div>

            <div className="case-study__cta">
              <h3>Need Custom Internal Software?</h3>
              <p>If your business needs a custom web application, Chrome extension, or AI-powered internal tool, let's discuss what you want to build.</p>
              <Link to="/#contact" className="btn btn--primary btn--lg">Discuss Your Project</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
