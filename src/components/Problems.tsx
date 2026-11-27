import { Clock, Shuffle, UserX, RefreshCw, Search, FileSpreadsheet } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const problems = [
  {
    icon: Clock,
    title: 'Slow Enquiry Response Times',
    text: 'New leads wait hours or days for a response, reducing the chance of conversion.',
  },
  {
    icon: Shuffle,
    title: 'Scattered Lead Information',
    text: 'Enquiries arrive through WhatsApp, email, website forms and spreadsheets with no central system.',
  },
  {
    icon: UserX,
    title: 'Missed Follow-Ups',
    text: 'Potential customers who showed interest never receive a follow-up message or call.',
  },
  {
    icon: RefreshCw,
    title: 'Repetitive Communication',
    text: 'Staff spend time answering the same customer questions repeatedly instead of focusing on qualified leads.',
  },
  {
    icon: Search,
    title: 'Difficulty Tracking Leads',
    text: 'No easy way to see which enquiries are new, in progress or need attention.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Manual Reporting',
    text: 'Business insights require manual data collection from disconnected sources and tools.',
  },
]

export default function Problems() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="section" id="problems">
      <div className="container">
        <div ref={ref} className={`fade-up${isVisible ? ' is-visible' : ''}`}>
          <p className="section-label">Common Challenges</p>
          <h2 className="section-heading">Where Businesses Lose Time and Potential Customers</h2>
          <p className="section-subheading">
            These are the operational problems that lead to lost revenue, frustrated teams and missed business opportunities.
          </p>
        </div>

        <div className="problems__grid">
          {problems.map((item, i) => (
            <div key={i} className={`card problems__card fade-up${isVisible ? ' is-visible' : ''}`} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="problems__icon" aria-hidden="true">
                <item.icon size={22} />
              </div>
              <h3 className="problems__title">{item.title}</h3>
              <p className="problems__text">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
