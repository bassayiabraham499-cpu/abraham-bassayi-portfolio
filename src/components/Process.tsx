import { useScrollReveal } from '../hooks/useScrollReveal'

const steps = [
  {
    number: '01',
    title: 'Understand',
    text: 'I first understand your current process, identify the challenges and establish what the system needs to achieve.',
  },
  {
    number: '02',
    title: 'Plan',
    text: 'I map out the workflow, identify the required integrations and choose an appropriate technical approach.',
  },
  {
    number: '03',
    title: 'Build',
    text: 'I develop the automation or software solution around the requirements, integrating the necessary tools and services.',
  },
  {
    number: '04',
    title: 'Test & Deliver',
    text: 'I test the workflow, handle errors and refine the system before delivery.',
  },
]

export default function Process() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section className="section section--white" id="process">
      <div className="container">
        <div ref={ref} className={`text-center mx-auto fade-up${isVisible ? ' is-visible' : ''}`}>
          <p className="section-label" style={{ textAlign: 'center' }}>How I Work</p>
          <h2 className="section-heading mx-auto" style={{ textAlign: 'center', maxWidth: '580px' }}>
            From Business Problem to Working System
          </h2>
          <p className="section-subheading mx-auto" style={{ textAlign: 'center', maxWidth: '560px' }}>
            A straightforward process focused on understanding your needs and delivering a practical solution.
          </p>
        </div>

        <div className="process__grid">
          {steps.map((step, i) => (
            <div key={i} className={`process__step fade-up${isVisible ? ' is-visible' : ''}`} style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="process__number" aria-hidden="true">{step.number}</div>
              <div className="process__step-content">
                <h3 className="process__title">{step.title}</h3>
                <p className="process__text">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
