import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronRight } from 'lucide-react'

export default function MetaAdsReporting() {
  useEffect(() => {
    document.title = 'Meta Ads Performance Audit & Alert System | Abraham Bassayi'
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
            <span style={{ color: '#CBD5E1' }}>Meta Ads Audit & Alert System</span>
          </div>
          <p className="case-study__category">Marketing Automation · Reporting · AI Integration</p>
          <h1 className="case-study__title">Meta Ads Performance Audit & Alert System</h1>
          <p className="case-study__summary">
            An automated multi-client monitoring system that audits Meta ad accounts against configured CPA and ROAS targets, spots unusual performance shifts early, explains the evidence, and delivers concise reviews to media buyers via Slack, Gmail, and Google Docs.
          </p>
          <div className="case-study__meta">
            <div className="case-study__meta-item">
              <span className="case-study__meta-label">Category</span>
              <span className="case-study__meta-value">Marketing Automation</span>
            </div>
            <div className="case-study__meta-item">
              <span className="case-study__meta-label">Type</span>
              <span className="case-study__meta-value">Independent Project</span>
            </div>
            <div className="case-study__meta-item">
              <span className="case-study__meta-label">Workflows</span>
              <span className="case-study__meta-value">Weekly Audit + Daily Performance Monitor</span>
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
                Built as a two-part system inside n8n, this solution monitors multiple Meta advertising accounts from a single centralized Google Sheets client setup. Rather than building separate workflows per client, it loops through active client accounts, pulls ad-level data from the Meta Graph API, calculates performance metrics in code, and uses AI strictly to explain what the numbers show.
              </p>
              <div className="case-study__note">
                <p className="case-study__note-label">Core Principle</p>
                <p>
                  <strong>Code = Mathematics · AI = Interpretation · Human = Final Decision.</strong><br />
                  A flagged change is never treated as an automatic decision. AI never calculates numbers or tells a media buyer to blindly pause an ad—it highlights the evidence, confidence level, and what to review next.
                </p>
              </div>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">The Business Problem</h2>
              <p>
                Media buyers managing multiple client ad accounts spend hours every week opening accounts, pulling numbers, comparing periods, and watching for rising acquisition costs or ad fatigue. Without automated monitoring, performance drops can go unnoticed between Monday reviews, while naive automation risks reacting to incomplete same-day data or small sample sizes.
              </p>
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/meta-ads/weekly-workflow.png"
                alt="n8n canvas showing both the Weekly Performance Audit & Reporting workflow and the Daily Performance Monitoring workflow"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Workflow 1: Weekly Performance Audit & Reporting</h2>
              <p>
                Runs automatically every Monday at 7:00 AM to audit every active client in the portfolio:
              </p>
              <ul>
                <li>
                  <strong>Centralized Client Setup (Google Sheets):</strong> Reads each client's Meta account ID, target CPA, target ROAS, primary conversion event, currency, Slack channel, email recipient, Google Drive folder, and active status.
                </li>
                <li>
                  <strong>Completed Period Comparison:</strong> Compares the last 7 complete days (Day -7 to Day -1) against the preceding 7 days (Day -14 to Day -8), deliberately excluding incomplete today data.
                </li>
                <li>
                  <strong>Ad-Level Meta Graph API Fetch:</strong> Pulls spend, impressions, clicks, reach, CPC, CPM, CTR, conversions, conversion value, and video metrics for each individual ad.
                </li>
                <li>
                  <strong>Automated Metric & Funnel Calculations:</strong> JavaScript code computes CPA, ROAS (only where meaningful for purchase conversions), CTR, CPM, frequency, video Hook Rate and Hold Rate, Landing Page View drop-off, and minimum spend thresholds before flagging any ad for action.
                </li>
                <li>
                  <strong>Grounded AI Insights:</strong> Produces structured sections covering Account Health, Funnel Bottleneck Diagnosis, Performance Recommendations, and Creative Learnings—explicitly stating when there is not enough data to draw a conclusion.
                </li>
                <li>
                  <strong>Multi-Channel Delivery:</strong> Posts a summary to the agency's Slack channel, emails an Executive Digest via Gmail, and creates a formatted Google Doc inside each client's Drive folder.
                </li>
              </ul>
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/meta-ads/weekly-gmail-report.png"
                alt="Automated weekly Meta Ads executive digest sent via Gmail"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/meta-ads/weekly-document.png"
                alt="Automatically generated Google Doc performance report saved in the client's Drive folder"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Workflow 2: Daily Performance Monitoring & Alerts</h2>
              <p>
                Designed so media buyers do not have to wait until Monday to catch rising costs or performance drops:
              </p>
              <ul>
                <li>
                  <strong>Rolling 7-Day Baseline Comparison:</strong> Checks rolling 7-full-day performance against the preceding 7-day baseline rather than noisy single-day swings, matching ads by <code>ad_id</code> so new ads without history are never forced into a fake comparison.
                </li>
                <li>
                  <strong>Performance & Fatigue Warning Flags:</strong> Flags rising CPA, CPA above target (for ads that have met minimum spend), CTR drops, high frequency, possible creative fatigue patterns (high frequency + CTR drop), and low conversion sample warnings.
                </li>
                <li>
                  <strong>Alert-Triggered AI Review:</strong> An IF gate ensures AI only runs when an issue worth reviewing is detected. When triggered, the AI explains why the ad was flagged, the observed evidence, confidence level, and what the media buyer should check.
                </li>
                <li>
                  <strong>Slack CPA Spike Alert:</strong> Pings the team in Slack with current CPA, previous CPA, percentage change, spend, conversions, ROAS, and review notes.
                </li>
              </ul>
            </div>

            <div className="case-study__screenshot">
              <img
                src="/assets/projects/meta-ads/daily-slack-alert.png"
                alt="Automated daily Meta Ads CPA spike and performance alert posted to Slack"
                className="case-study__screenshot-img"
                loading="lazy"
              />
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Technologies Used</h2>
              <div className="case-study__tech-list">
                {['n8n', 'JavaScript', 'Meta Graph API', 'Google Sheets', 'Google Docs', 'AI Model Integration', 'Slack', 'Gmail'].map(tech => (
                  <span key={tech} className="case-study__tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Development Notes & Limitations</h2>
              <div className="case-study__note">
                <p className="case-study__note-label">Project Context</p>
                <p>
                  This is an independently developed automation project. No campaign performance improvements or financial results are claimed. The system demonstrates multi-client agency workflow architecture, code-driven metric calculation, and disciplined AI integration.
                </p>
              </div>
            </div>

            <div className="case-study__cta">
              <h3>Want to Automate Your Ad Monitoring & Reporting?</h3>
              <p>If your team manages multiple ad accounts and wants automated audits, performance alerts, and client-ready summaries, let's discuss a tailored system.</p>
              <Link to="/#contact" className="btn btn--primary btn--lg">Discuss Your Project</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
