import { useScrollReveal } from '../hooks/useScrollReveal'

const categories = [
  {
    title: 'Automation',
    items: ['n8n', 'Make.com'],
  },
  {
    title: 'Development',
    items: ['JavaScript', 'React', 'Vite', 'Chrome Extensions'],
  },
  {
    title: 'Databases & Cloud',
    items: ['PostgreSQL', 'Supabase', 'Firebase / Firestore', 'Airtable', 'Cloudflare Workers'],
  },
  {
    title: 'Integrations',
    items: ['REST APIs & Webhooks', 'WhatsApp Cloud API', 'Meta Graph API', 'Google Workspace', 'Payment Webhooks'],
  },
  {
    title: 'AI',
    items: ['Gemini & Gemini Vision', 'OpenAI / Claude', 'Voice Note Transcription', 'AI Agents & Guardrails'],
  },
]

export default function TechStack() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="section" id="technologies">
      <div className="container">
        <div ref={ref} className={`fade-up${isVisible ? ' is-visible' : ''}`}>
          <p className="section-label">Toolkit</p>
          <h2 className="section-heading">Tools & Technologies</h2>
          <p className="section-subheading">
            The technologies I use to build automation workflows, AI-powered systems and custom business applications.
          </p>
        </div>

        <div className="tech__categories">
          {categories.map((cat, i) => (
            <div
              key={cat.title}
              className={`card tech__category fade-up${isVisible ? ' is-visible' : ''}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <h3 className="tech__category-title">{cat.title}</h3>
              <ul className="tech__list">
                {cat.items.map(item => (
                  <li key={item} className="tech__item">
                    <span className="tech__item-dot" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
