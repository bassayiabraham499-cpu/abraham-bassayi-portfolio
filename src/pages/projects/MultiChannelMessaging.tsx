import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronRight } from 'lucide-react'

export default function MultiChannelMessaging() {
  useEffect(() => {
    document.title = 'Smooth Reply — Multi-Channel Messaging Platform | Abraham Bassayi'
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
            <span style={{ color: '#CBD5E1' }}>Multi-Channel Messaging Platform</span>
          </div>
          <p className="case-study__category">Custom Software · Messaging Automation</p>
          <h1 className="case-study__title">Smooth Reply — Custom Multi-Channel Messaging Platform</h1>
          <p className="case-study__summary">
            A custom ManyChat-style messaging and comment automation platform built for Facebook, Instagram, YouTube, and Threads—featuring keyword triggers, follow-gated offers, rotating public replies, and a business-trained AI agent.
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
              <span className="case-study__meta-label">Supported Channels</span>
              <span className="case-study__meta-value">Instagram · Facebook · YouTube · Threads</span>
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
                Smooth Reply is a custom messaging automation platform inspired by tools like ManyChat, built to automate comment replies, DM delivery, and customer conversations across Facebook, Instagram, YouTube, and Threads.
              </p>
              <p>
                Instead of manually replying to hundreds of comments like <em>"guide"</em>, <em>"send now"</em>, or <em>"how"</em>, businesses and creators can set automated rules—either globally across all posts and reels or targeted to a specific post—to reply publicly, deliver offers via DM, and hand off ongoing conversations to a custom AI agent when they are unavailable.
              </p>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Problem Being Addressed</h2>
              <p>
                Businesses running content and campaigns across social platforms often lose leads in their comment sections and DMs. Manually checking comments for keywords, verifying whether someone follows the page before sending a freebie or link, and answering follow-up questions outside working hours takes hours of repetitive work and causes delayed responses.
              </p>
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/messaging/manychat-1.png"
                alt="Smooth Reply Rules Engine showing comment, DM, and story automation rules with keyword triggers and Follow Required badges"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Core Automation Capabilities</h2>
              <ul>
                <li>
                  <strong>Keyword & Comment Triggers:</strong> Automatically responds to specific keywords (such as <em>"guide"</em>, <em>"start now"</em>, or custom prompts) across comments, DMs, and Stories.
                </li>
                <li>
                  <strong>Global or Per-Post Rules:</strong> Apply a rule across all posts and reels or target a single specific post/reel (e.g., a dedicated comment-for-guide campaign).
                </li>
                <li>
                  <strong>Follow-Gate Before Sending Offers:</strong> Checks whether a commenter is already following the account—if not, prompts them to follow first before delivering the offer, link, or freebie.
                </li>
                <li>
                  <strong>Flexible Flow Direction & Public Reply Rotation:</strong> Supports <em>Reply + DM</em>, <em>Reply Only</em>, or <em>DM Only</em> flows, rotating multiple public comment phrases (e.g., <em>"Sent you a DM!"</em>, <em>"Check your inbox!"</em>) so replies look natural.
                </li>
                <li>
                  <strong>Rich DM Payloads:</strong> Supports text-only messages, link/card attachments, rich media, and quick-reply chips with live mobile preview.
                </li>
                <li>
                  <strong>Custom Business-Trained AI Agent:</strong> Includes an AI agent trained on the business's specific details and offers to handle follow-up conversations when the owner is inactive.
                </li>
                <li>
                  <strong>Leads & Audience CRM:</strong> Tracks captured leads across Instagram, Facebook, Threads, and YouTube—storing source keywords, follower/unlock tags, interaction counts, and lead status in one searchable table.
                </li>
              </ul>
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/messaging/manychat-2.png"
                alt="Updated Smooth Reply target post and reel selector with interactive mobile preview"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/messaging/manychat-3.png"
                alt="Smooth Reply Leads & Audience CRM showing captured leads across Instagram, Threads, YouTube, and Facebook"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Live Comment & DM Automation Proof</h2>
              <p>
                Real examples of an automated keyword comment reply followed by the follow-gated DM delivery and AI assistant conversation:
              </p>
              <div className="case-study__mobile-grid">
                <div className="case-study__mobile-card">
                  <img
                    src="/assets/projects/messaging/comment-reply.jpg"
                    alt="Automated public reply to a keyword comment on a post"
                    className="case-study__mobile-img"
                    loading="lazy"
                  />
                  <p className="case-study__mobile-caption">Automated public reply to a keyword comment</p>
                </div>
                <div className="case-study__mobile-card">
                  <img
                    src="/assets/projects/messaging/dm-chat.jpg"
                    alt="Automated follow-gate check, DM offer delivery, and AI assistant answering a service question"
                    className="case-study__mobile-img"
                    loading="lazy"
                  />
                  <p className="case-study__mobile-caption">Follow-gate unlock, DM delivery, and AI assistant reply</p>
                </div>
              </div>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Technologies</h2>
              <div className="case-study__tech-list">
                {['React', 'Vite', 'JavaScript', 'APIs', 'Webhooks', 'AI Agent Integration', 'Firebase'].map(tech => (
                  <span key={tech} className="case-study__tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Channel Capabilities & Current Limitations</h2>
              <div className="case-study__note">
                <p className="case-study__note-label">Platform Scope & Roadmap</p>
                <p>
                  <strong>Instagram & Facebook:</strong> Support comment replies, keyword triggers, follow-gated DM delivery, DMs, and Stories workflows.<br />
                  <strong>YouTube & Threads:</strong> Currently limited to <strong>comment replies only</strong> due to platform messaging constraints.<br />
                  <strong>In Progress:</strong> Ongoing development to expand support to additional platforms such as TikTok.
                </p>
              </div>
            </div>

            <div className="case-study__cta">
              <h3>Interested in Custom Messaging Workflows?</h3>
              <p>If your business needs automated comment-to-DM funnels, keyword triggers, or custom messaging software, let's discuss your requirements.</p>
              <Link to="/#contact" className="btn btn--primary btn--lg">Discuss Your Project</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
