import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { n8nSystems } from '../../data/n8nSystems'
import NotFound from '../NotFound'

interface Props {
  slug: string
}

export default function N8nSystemCaseStudy({ slug }: Props) {
  const system = n8nSystems.find(item => item.slug === slug)

  useEffect(() => {
    if (system) {
      document.title = `${system.title} | Abraham Bassayi`
    }
  }, [system])

  if (!system) {
    return <NotFound />
  }

  return (
    <main className="case-study">
      <section className="case-study__hero">
        <div className="container">
          <div className={`case-study__hero-grid${system.demoVideo ? ' case-study__hero-grid--with-video' : ''}`}>
            <div>
              <div className="case-study__breadcrumb">
                <Link to="/">Home</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <Link to="/#projects">Projects</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span style={{ color: '#CBD5E1' }}>{system.breadcrumbLabel}</span>
              </div>
              <p className="case-study__category">{system.category}</p>
              <h1 className="case-study__title">{system.title}</h1>
              <p className="case-study__summary">{system.shortDescription}</p>
              <div className="case-study__meta">
                <div className="case-study__meta-item">
                  <span className="case-study__meta-label">Category</span>
                  <span className="case-study__meta-value">{system.metaCategory}</span>
                </div>
                <div className="case-study__meta-item">
                  <span className="case-study__meta-label">Type</span>
                  <span className="case-study__meta-value">Independent Project</span>
                </div>
                <div className="case-study__meta-item">
                  <span className="case-study__meta-label">Stack</span>
                  <span className="case-study__meta-value">{system.stackLabel}</span>
                </div>
              </div>
            </div>

            {system.demoVideo && (
              <div className="case-study__hero-video-wrap">
                <video
                  className="case-study__hero-video"
                  autoPlay
                  muted
                  loop
                  controls
                  playsInline
                  preload="metadata"
                  poster={system.cardImage}
                  aria-label={`${system.title} demo video`}
                >
                  <source src={system.demoVideo} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="case-study__body">
        <div className="container">
          <div className="case-study__content">
            <div style={{ marginBottom: '2rem' }}>
              <Link to="/#n8n-systems" className="btn btn--ghost">
                <ArrowLeft size={16} /> Back to Production n8n Systems
              </Link>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Project Overview</h2>
              <p>{system.overview}</p>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">The Business Problem</h2>
              <p>{system.problem}</p>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">How the System Operates</h2>
              <ul>
                {system.capabilities.map(cap => (
                  <li key={cap.label}>
                    <strong>{cap.label}:</strong> {cap.detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">System Screenshots</h2>
              {system.screenshots.map(shot => (
                <div
                  key={shot.src}
                  className={shot.isMobile ? 'case-study__mobile-card' : 'case-study__screenshot'}
                  style={shot.isMobile ? { maxWidth: '420px', margin: '1.5rem auto' } : undefined}
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className={shot.isMobile ? 'case-study__mobile-img' : 'case-study__screenshot-img'}
                    loading="lazy"
                  />
                  {shot.isMobile && <p className="case-study__mobile-caption">{shot.caption}</p>}
                </div>
              ))}
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Built-In Reliability Safeguards</h2>
              <ul>
                {system.safeguards.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Technologies Used</h2>
              <div className="case-study__tech-list">
                {system.tech.map(tech => (
                  <span key={tech} className="case-study__tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            <div className="case-study__section">
              <h2 className="case-study__section-title">Development Notes</h2>
              <div className="case-study__note">
                <p className="case-study__note-label">Project Context</p>
                <p>
                  This is an independently developed production-grade workflow in n8n. No client revenue figures or conversion percentages are claimed.
                </p>
              </div>
            </div>

            <div className="case-study__cta">
              <h3>Want a Similar System for Your Business?</h3>
              <p>Tell me what process you want to automate, and I will map out a reliable n8n workflow around your tools.</p>
              <Link to="/#contact" className="btn btn--primary btn--lg">Discuss Your Project</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
