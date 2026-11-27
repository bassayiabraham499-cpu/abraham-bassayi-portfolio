import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const faqs = [
  {
    question: 'What types of businesses do you work with?',
    answer:
      'I work with businesses that want to improve their operations through automation, AI integrations and custom software. This includes businesses managing customer enquiries, marketing leads and repetitive workflows.',
  },
  {
    question: 'What types of systems can you build?',
    answer:
      'I build lead management systems, CRM automations, WhatsApp communication workflows, AI-powered assistants, reporting systems and custom internal applications.',
  },
  {
    question: 'Do you work with businesses outside Ghana?',
    answer:
      "Yes. I'm based in Ghana and available to work remotely with businesses internationally.",
  },
  {
    question: 'Can you integrate with my existing tools?',
    answer:
      'Where supported, I can connect existing business applications through APIs, webhooks and available integrations. The specific approach depends on the tools and requirements.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Start by contacting me and explaining the business problem you want to solve. We can discuss the requirements and determine an appropriate technical approach.',
  },
  {
    question: 'Do you only build AI-powered solutions?',
    answer:
      'No. I also build conventional automation workflows, integrations, dashboards and custom software. I recommend technology based on the actual business requirement.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { ref, isVisible } = useScrollReveal()

  const toggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index))
  }

  return (
    <section className="section" id="faq">
      <div className="container">
        <div ref={ref} className={`text-center mx-auto fade-up${isVisible ? ' is-visible' : ''}`}>
          <p className="section-label" style={{ textAlign: 'center' }}>FAQ</p>
          <h2 className="section-heading mx-auto" style={{ textAlign: 'center', maxWidth: '580px' }}>
            Frequently Asked Questions
          </h2>
          <p className="section-subheading mx-auto" style={{ textAlign: 'center', maxWidth: '540px' }}>
            Common questions about how I work, what I build and how we can get started.
          </p>
        </div>

        <div className="faq__list">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={i} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="faq__question"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-question-${i}`}
                >
                  <span>{item.question}</span>
                  <Plus size={20} className="faq__question-icon" aria-hidden="true" />
                </button>
                <div
                  id={`faq-answer-${i}`}
                  className="faq__answer"
                  role="region"
                  aria-labelledby={`faq-question-${i}`}
                >
                  <p className="faq__answer-text">{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
