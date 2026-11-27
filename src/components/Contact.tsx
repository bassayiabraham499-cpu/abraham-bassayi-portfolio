import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Globe, MessageCircle, Linkedin, Github, CheckCircle2, AlertCircle, Loader2, ExternalLink, Instagram } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

interface FormData {
  fullName: string
  email: string
  businessName: string
  projectType: string
  projectDescription: string
  budgetRange: string
  website: string // honeypot field for spam protection
}

interface FormErrors {
  fullName?: string
  email?: string
  projectType?: string
  projectDescription?: string
}

export default function Contact() {
  const { ref, isVisible } = useScrollReveal()

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    businessName: '',
    projectType: '',
    projectDescription: '',
    budgetRange: '',
    website: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [serverMessage, setServerMessage] = useState('')

  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.'
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!formData.projectType) {
      newErrors.projectType = 'Please select a project type.'
    }

    if (!formData.projectDescription.trim() || formData.projectDescription.trim().length < 20) {
      newErrors.projectDescription = 'Please describe your project or business process (at least 20 characters).'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    // Honeypot spam check
    if (formData.website) {
      return
    }

    if (!validate()) return

    setStatus('submitting')
    setServerMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          businessName: formData.businessName.trim(),
          projectType: formData.projectType,
          projectDescription: formData.projectDescription.trim(),
          budgetRange: formData.budgetRange,
        }),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        setStatus('error')
        setServerMessage(
          data?.error ||
            'The contact form backend is not configured with email delivery credentials yet. Please reach out directly via email or WhatsApp.'
        )
        return
      }

      setStatus('success')
      setFormData({
        fullName: '',
        email: '',
        businessName: '',
        projectType: '',
        projectDescription: '',
        budgetRange: '',
        website: '',
      })
    } catch {
      setStatus('error')
      setServerMessage(
        'Email delivery endpoint is currently unavailable in this preview. Please contact me directly at bassayiabraham@gmail.com or on WhatsApp.'
      )
    }
  }

  return (
    <section className="section section--white" id="contact">
      <div className="container">
        <div ref={ref} className={`contact__container fade-up${isVisible ? ' is-visible' : ''}`}>
          <div className="contact__info">
            <p className="section-label">Get in Touch</p>
            <h2 className="section-heading">Have a Business Process You Want to Improve?</h2>
            <p className="contact__info-text">
              Tell me what you're trying to automate, what challenges you're experiencing or what system you want to build. I'll review your requirements and we can discuss a suitable approach.
            </p>

            <div className="contact__details">
              <div className="contact__detail">
                <div className="contact__detail-icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="contact__detail-label">Email</p>
                  <p className="contact__detail-value">
                    <a href="mailto:bassayiabraham@gmail.com">bassayiabraham@gmail.com</a>
                  </p>
                </div>
              </div>

              <div className="contact__detail">
                <div className="contact__detail-icon" aria-hidden="true">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <p className="contact__detail-label">WhatsApp</p>
                  <p className="contact__detail-value">
                    <a
                      href="https://wa.me/233509716156?text=Hello%2C%20I%20found%20your%20website%20and%20I%27d%20like%20to%20connect."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Message on WhatsApp
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact__detail">
                <div className="contact__detail-icon" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="contact__detail-label">Location</p>
                  <p className="contact__detail-value">Cape Coast, Ghana</p>
                </div>
              </div>

              <div className="contact__detail">
                <div className="contact__detail-icon" aria-hidden="true">
                  <Globe size={18} />
                </div>
                <div>
                  <p className="contact__detail-label">Availability</p>
                  <p className="contact__detail-value">Available for remote projects worldwide</p>
                </div>
              </div>

              <div className="contact__detail">
                <div className="contact__detail-icon" aria-hidden="true">
                  <Linkedin size={18} />
                </div>
                <div>
                  <p className="contact__detail-label">LinkedIn</p>
                  <p className="contact__detail-value">
                    <a
                      href="https://www.linkedin.com/in/bassayi-abraham-56b548387"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      linkedin.com/in/bassayi-abraham
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact__detail">
                <div className="contact__detail-icon" aria-hidden="true">
                  <Github size={18} />
                </div>
                <div>
                  <p className="contact__detail-label">GitHub</p>
                  <p className="contact__detail-value">
                    <a
                      href="https://github.com/bassayiabraham499-cpu"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      github.com/bassayiabraham499-cpu
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact__detail">
                <div className="contact__detail-icon" aria-hidden="true">
                  <ExternalLink size={18} />
                </div>
                <div>
                  <p className="contact__detail-label">Upwork</p>
                  <p className="contact__detail-value">
                    <a
                      href="https://upwork.com/freelancers/~01c5bd92e3d4fb3c2b?mp_source=share&viewMode=1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Upwork Profile
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact__detail">
                <div className="contact__detail-icon" aria-hidden="true">
                  <ExternalLink size={18} />
                </div>
                <div>
                  <p className="contact__detail-label">X (Twitter)</p>
                  <p className="contact__detail-value">
                    <a
                      href="https://x.com/ab_automate?s=11"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @ab_automate
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact__detail">
                <div className="contact__detail-icon" aria-hidden="true">
                  <Instagram size={18} />
                </div>
                <div>
                  <p className="contact__detail-label">Instagram</p>
                  <p className="contact__detail-value">
                    <a
                      href="https://www.instagram.com/bassayi_automations?evlk=MW9ncHI1dXk5OHFsdQ%3D%3D&utm_source=qr"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @bassayi_automations
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact__form-wrapper">
            {status === 'success' ? (
              <div className="form__success" role="status">
                <div className="form__success-icon">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="form__success-title">Message Sent</h3>
                <p className="form__success-text">
                  Thank you for reaching out. I've received your project details and will review them shortly.
                </p>
                <button
                  type="button"
                  className="btn btn--outline"
                  style={{ marginTop: '1.5rem' }}
                  onClick={() => setStatus('idle')}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Project enquiry form">
                {/* Honeypot field for spam protection */}
                <div style={{ position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={e => setFormData({ ...formData, website: e.target.value })}
                  />
                </div>

                <div className="form__row">
                  <div className="form__group">
                    <label htmlFor="fullName" className="form__label">Full Name</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      className="form__input"
                      placeholder="Your full name"
                      required
                      value={formData.fullName}
                      onChange={e => {
                        setFormData({ ...formData, fullName: e.target.value })
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined })
                      }}
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    />
                    {errors.fullName && (
                      <p id="fullName-error" className="form__error" role="alert">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="form__group">
                    <label htmlFor="email" className="form__label">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form__input"
                      placeholder="you@company.com"
                      required
                      value={formData.email}
                      onChange={e => {
                        setFormData({ ...formData, email: e.target.value })
                        if (errors.email) setErrors({ ...errors, email: undefined })
                      }}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="form__error" role="alert">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="form__row">
                  <div className="form__group">
                    <label htmlFor="businessName" className="form__label form__label--optional">Business Name</label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      className="form__input"
                      placeholder="Your company or organization"
                      value={formData.businessName}
                      onChange={e => setFormData({ ...formData, businessName: e.target.value })}
                    />
                  </div>

                  <div className="form__group">
                    <label htmlFor="projectType" className="form__label">Project Type</label>
                    <select
                      id="projectType"
                      name="projectType"
                      className="form__select"
                      required
                      value={formData.projectType}
                      onChange={e => {
                        setFormData({ ...formData, projectType: e.target.value })
                        if (errors.projectType) setErrors({ ...errors, projectType: undefined })
                      }}
                      aria-invalid={!!errors.projectType}
                      aria-describedby={errors.projectType ? 'projectType-error' : undefined}
                    >
                      <option value="">Select a project type</option>
                      <option value="Lead Management & CRM Automation">Lead Management & CRM Automation</option>
                      <option value="WhatsApp & Messaging Automation">WhatsApp & Messaging Automation</option>
                      <option value="AI Agent & Intelligent Workflow">AI Agent & Intelligent Workflow</option>
                      <option value="Custom Business Software / Dashboard">Custom Business Software / Dashboard</option>
                      <option value="Other Automation / Integration">Other Automation / Integration</option>
                    </select>
                    {errors.projectType && (
                      <p id="projectType-error" className="form__error" role="alert">{errors.projectType}</p>
                    )}
                  </div>
                </div>

                <div className="form__group">
                  <label htmlFor="projectDescription" className="form__label">Project Description</label>
                  <textarea
                    id="projectDescription"
                    name="projectDescription"
                    className="form__textarea"
                    placeholder="Describe the business problem, current process, or system you'd like to build..."
                    required
                    value={formData.projectDescription}
                    onChange={e => {
                      setFormData({ ...formData, projectDescription: e.target.value })
                      if (errors.projectDescription) setErrors({ ...errors, projectDescription: undefined })
                    }}
                    aria-invalid={!!errors.projectDescription}
                    aria-describedby={errors.projectDescription ? 'projectDescription-error' : undefined}
                  />
                  {errors.projectDescription && (
                    <p id="projectDescription-error" className="form__error" role="alert">{errors.projectDescription}</p>
                  )}
                </div>

                <div className="form__group">
                  <label htmlFor="budgetRange" className="form__label form__label--optional">Budget Range</label>
                  <select
                    id="budgetRange"
                    name="budgetRange"
                    className="form__select"
                    value={formData.budgetRange}
                    onChange={e => setFormData({ ...formData, budgetRange: e.target.value })}
                  >
                    <option value="">Prefer to discuss</option>
                    <option value="Under $500">Under $500</option>
                    <option value="$500 - $1,500">$500 – $1,500</option>
                    <option value="$1,500 - $3,000">$1,500 – $3,000</option>
                    <option value="$3,000+">$3,000+</option>
                  </select>
                </div>

                {status === 'error' && serverMessage && (
                  <div
                    role="alert"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.625rem',
                      padding: '0.875rem 1rem',
                      backgroundColor: 'rgba(239, 68, 68, 0.06)',
                      border: '1px solid rgba(239, 68, 68, 0.2)',
                      borderRadius: '8px',
                      color: '#B91C1C',
                      fontSize: '0.875rem',
                      marginBottom: '1.25rem',
                    }}
                  >
                    <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{serverMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn--primary btn--lg form__submit"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
                      Sending Enquiry...
                    </>
                  ) : (
                    'Send Enquiry'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
