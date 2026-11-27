// Vercel Serverless Function for Contact Form Submissions
// Uses Resend (https://resend.com) — requires RESEND_API_KEY and CONTACT_TO_EMAIL env vars in Vercel.

interface ContactPayload {
  fullName?: string
  email?: string
  businessName?: string
  projectType?: string
  projectDescription?: string
  budgetRange?: string
}

export default async function handler(req: { method?: string; body?: ContactPayload }, res: {
  status: (code: number) => { json: (data: unknown) => void }
}) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const {
    fullName = '',
    email = '',
    businessName = '',
    projectType = '',
    projectDescription = '',
    budgetRange = '',
  } = req.body || {}

  // Server-side validation
  if (!fullName.trim() || fullName.trim().length < 2) {
    return res.status(400).json({ error: 'Please provide your full name.' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!email.trim() || !emailRegex.test(email.trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' })
  }

  if (!projectType.trim()) {
    return res.status(400).json({ error: 'Please select a project type.' })
  }

  if (!projectDescription.trim() || projectDescription.trim().length < 20) {
    return res.status(400).json({ error: 'Please provide a project description of at least 20 characters.' })
  }

  const resendApiKey = process.env.RESEND_API_KEY
  const toEmail = process.env.CONTACT_TO_EMAIL || 'bassayiabraham@gmail.com'
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Enquiry <onboarding@resend.dev>'

  if (!resendApiKey) {
    return res.status(503).json({
      error: 'Email delivery is not configured yet (missing RESEND_API_KEY). Please email bassayiabraham@gmail.com directly or reach out via WhatsApp.',
    })
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email.trim(),
        subject: `New Project Enquiry: ${projectType} — ${fullName.trim()}`,
        text: [
          `Name: ${fullName.trim()}`,
          `Email: ${email.trim()}`,
          `Business: ${businessName.trim() || 'Not provided'}`,
          `Project Type: ${projectType}`,
          `Budget Range: ${budgetRange || 'Prefer to discuss'}`,
          '',
          'Project Description:',
          projectDescription.trim(),
        ].join('\n'),
      }),
    })

    if (!response.ok) {
      return res.status(502).json({ error: 'Failed to send email. Please try again or contact directly via email/WhatsApp.' })
    }

    return res.status(200).json({ ok: true })
  } catch {
    return res.status(500).json({ error: 'Unexpected server error while sending enquiry.' })
  }
}
