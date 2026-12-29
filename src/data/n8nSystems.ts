export interface N8nSystem {
  slug: string
  breadcrumbLabel: string
  metaCategory: string
  category: string
  title: string
  shortDescription: string
  cardImage: string
  cardImageAlt: string
  demoVideo?: string
  stackLabel: string
  overview: string
  problem: string
  capabilities: { label: string; detail: string }[]
  safeguards: string[]
  tech: string[]
  screenshots: { src: string; alt: string; caption: string; isMobile?: boolean }[]
}

export const n8nSystems: N8nSystem[] = [
  {
    slug: 'whatsapp-sales-checkout',
    breadcrumbLabel: 'WhatsApp AI Sales & Checkout',
    metaCategory: 'Sales Automation',
    category: 'WhatsApp AI · E-Commerce · Payments',
    title: '24/7 WhatsApp AI Sales Assistant & Automated Checkout',
    shortDescription:
      'Turns WhatsApp product enquiries into paid orders 24/7 with voice note support, local delivery pricing, payment checkout links, stock updates, and 30-minute cart recovery.',
    cardImage: '/assets/projects/wf1/whatsapp.png',
    cardImageAlt: 'WhatsApp AI sales assistant answering product questions and sending a checkout link',
    demoVideo: 'https://ik.imagekit.io/abbasyl123/videos%20optional%20/1.mp4',
    stackLabel: 'n8n · WhatsApp API · PostgreSQL · Payment Gateway',
    overview:
      'Built for businesses selling directly through WhatsApp chat. Instead of losing after-hours buyers or manually checking stock and delivery rates, the system answers product questions, calculates delivery fees, generates payment links, updates inventory on payment, and nudges unpaid carts.',
    problem:
      'Online stores taking orders on WhatsApp lose sales when replies are slow, staff manually calculate delivery fees, or customers request a payment link and forget to complete checkout.',
    capabilities: [
      {
        label: 'Text & Voice Note Support',
        detail: 'Answers product, variant, stock, and FAQ questions on WhatsApp, transcribes customer voice notes, and sends product photos on request.',
      },
      {
        label: 'Neighborhood Delivery Pricing',
        detail: 'Matches customer locations to configured delivery zones and fees automatically without requiring paid mapping APIs.',
      },
      {
        label: 'Verified Checkout & Stock Control',
        detail: 'Deterministic code checks live stock before creating an order, calculates subtotal plus delivery, generates a payment checkout link, and logs the pending order.',
      },
      {
        label: 'Automated Payment Fulfillment',
        detail: 'Verifies payment webhooks server-side, marks the order paid, deducts stock automatically, confirms with the buyer, and alerts the dispatch team.',
      },
      {
        label: '30-Minute Abandoned Cart Follow Up',
        detail: 'Checks unpaid orders inside the 24-hour window and sends one polite reminder with the checkout link without spamming.',
      },
    ],
    safeguards: [
      'PostgreSQL message debouncing merges rapid multi-line WhatsApp messages into a single prompt.',
      'Duplicate-message and payment locks prevent double order processing.',
      'Numeric price guard ensures AI only sends verified catalog prices.',
      'Human handover flag lets staff pause AI on any conversation immediately.',
    ],
    tech: ['n8n', 'WhatsApp Cloud API', 'Gemini AI', 'PostgreSQL', 'Google Sheets', 'Payment Webhooks', 'Telegram'],
    screenshots: [
      {
        src: '/assets/projects/wf1/whatsapp.png',
        alt: 'WhatsApp conversation showing AI product answers and checkout summary',
        caption: 'WhatsApp sales conversation and automated checkout flow',
        isMobile: true,
      },
      {
        src: '/assets/projects/wf1/canvas.png',
        alt: 'Full n8n workflow canvas for WhatsApp AI sales and checkout',
        caption: 'Complete n8n workflow architecture',
      },
      {
        src: '/assets/projects/wf1/sheet.png',
        alt: 'Google Sheets inventory and orders tracking',
        caption: 'Live product catalog, stock, and order tracking sheet',
      },
      {
        src: '/assets/projects/wf1/telegram.png',
        alt: 'Telegram dispatch alert after verified payment',
        caption: 'Automated dispatch alert sent after payment confirmation',
      },
    ],
  },
  {
    slug: 'bank-transfer-verifier',
    breadcrumbLabel: 'Bank Transfer Verifier',
    metaCategory: 'Fraud Prevention',
    category: 'AI Vision · Fraud Prevention · Finance',
    title: 'Automated Bank Transfer & Receipt Fraud Verifier',
    shortDescription:
      'Protects businesses from fake or reused payment screenshots by extracting receipt details with AI Vision, blocking duplicate IDs, and cross-checking real bank credits.',
    cardImage: '/assets/projects/wf2/whatsapp.jpg',
    cardImageAlt: 'WhatsApp receipt verification flow checking a bank transfer screenshot',
    stackLabel: 'n8n · Gemini Vision · PostgreSQL · Google Drive',
    overview:
      'Built for businesses that accept bank transfers and mobile money and lose revenue to edited or reused transfer screenshots. The workflow archives every receipt to Google Drive, extracts transaction details with AI Vision, blocks reused reference IDs, and reconciles against actual incoming bank credits.',
    problem:
      'Checking transfer screenshots manually slows down order fulfillment and leaves staff vulnerable to forged receipts or customers reusing the same genuine receipt twice.',
    capabilities: [
      {
        label: 'Receipt OCR & Drive Archiving',
        detail: 'When a customer sends a receipt on WhatsApp, the image is archived in Google Drive and AI Vision extracts the bank, amount, sender, date, and transaction reference.',
      },
      {
        label: 'Duplicate Receipt Lock',
        detail: 'Stores every transaction ID in PostgreSQL and immediately blocks any attempt to reuse the same receipt, sending a high-risk alert with the Drive link.',
      },
      {
        label: 'Multi-Source Bank Reconciliation',
        detail: 'Never trusts a screenshot alone; matches extracted details against real credits logged from bank email alerts, payment webhooks, and SMS forwarders.',
      },
      {
        label: 'Conditional Order Release',
        detail: 'Only marks an order paid and confirms with the customer when an unclaimed matching credit exists in the ledger; otherwise holds it for staff review.',
      },
    ],
    safeguards: [
      'PostgreSQL unique locks prevent the same bank receipt reference from being claimed twice.',
      'Permanent Google Drive and Google Sheets audit trail for every submitted screenshot.',
      'Instant Telegram alerts when a suspicious or unmatched receipt arrives.',
    ],
    tech: ['n8n', 'Gemini Vision', 'WhatsApp Cloud API', 'PostgreSQL', 'Google Drive', 'Google Sheets', 'Gmail'],
    screenshots: [
      {
        src: '/assets/projects/wf2/whatsapp.jpg',
        alt: 'WhatsApp receipt upload and automated verification message',
        caption: 'WhatsApp receipt submission and verification response',
        isMobile: true,
      },
      {
        src: '/assets/projects/wf2/canvas.png',
        alt: 'Full n8n workflow for bank transfer verification',
        caption: 'Complete n8n verification and reconciliation workflow',
      },
      {
        src: '/assets/projects/wf2/sheet.png',
        alt: 'Google Sheets bank ledger and receipt audit log',
        caption: 'Bank ledger and receipt audit log in Google Sheets',
      },
      {
        src: '/assets/projects/wf2/telegram.jpg',
        alt: 'Telegram staff alert for receipt verification',
        caption: 'Automated staff alert for unmatched or high-risk receipts',
        isMobile: true,
      },
    ],
  },
  {
    slug: 'appointment-booking-system',
    breadcrumbLabel: 'Appointment Booking & Deposits',
    metaCategory: 'Booking Automation',
    category: 'Booking Automation · Calendar Sync · Deposits',
    title: 'WhatsApp Appointment Booking & Commitment Deposit System',
    shortDescription:
      'Checks live Google Calendar availability, locks chosen slots for 30 minutes to prevent double booking, collects booking deposits, and sends 24h and 2h reminders.',
    cardImage: '/assets/projects/wf3/whatsapp.png',
    cardImageAlt: 'WhatsApp appointment booking conversation showing available time slots',
    demoVideo: 'https://ik.imagekit.io/abbasyl123/videos%20optional%20/3.mp4',
    stackLabel: 'n8n · Google Calendar · PostgreSQL · WhatsApp API',
    overview:
      'Designed for clinics, salons, and service businesses tired of back-and-forth scheduling, double bookings, and client no-shows. Customers pick open slots directly in WhatsApp, pay a commitment deposit to lock their time, and receive automated reminders.',
    problem:
      'Manual appointment scheduling wastes staff time and often leads to double-booked calendars or lost revenue from clients who book and never show up.',
    capabilities: [
      {
        label: 'Live Calendar Availability',
        detail: 'Reads service durations, busy Google Calendar events, and active database holds so clients only see genuinely open time slots.',
      },
      {
        label: '30-Minute Atomic Slot Lock',
        detail: 'Locks the selected time range in PostgreSQL with an overlap constraint, adds a temporary hold to Google Calendar, and sends a deposit payment link.',
      },
      {
        label: 'Deposit Confirmation & Late-Payment Guard',
        detail: 'Valid payments turn the hold into a confirmed appointment. If someone pays after the 30-minute hold expired, the system prevents double booking and alerts staff to reschedule or refund.',
      },
      {
        label: 'Auto-Cleanup & 24h / 2h Reminders',
        detail: 'Removes expired unpaid holds every 15 minutes to reopen slots automatically and sends scheduled reminders before each confirmed visit.',
      },
    ],
    safeguards: [
      'PostgreSQL time-range overlap constraints make double booking impossible.',
      'Scheduled 15-minute cleanup releases unpaid holds automatically.',
      'Late-payment protection flags expired-hold payments instead of overwriting another client.',
    ],
    tech: ['n8n', 'Google Calendar API', 'PostgreSQL', 'WhatsApp Cloud API', 'Gemini AI', 'Payment Webhooks', 'Google Sheets'],
    screenshots: [
      {
        src: '/assets/projects/wf3/whatsapp.png',
        alt: 'WhatsApp appointment booking chat showing slot selection and deposit link',
        caption: 'WhatsApp slot selection and booking confirmation',
        isMobile: true,
      },
      {
        src: '/assets/projects/wf3/canvas.png',
        alt: 'Full n8n workflow for appointment booking and deposit confirmation',
        caption: 'Complete n8n booking and calendar hold workflow',
      },
      {
        src: '/assets/projects/wf3/calendar.png',
        alt: 'Google Calendar showing hold and confirmed appointment events',
        caption: 'Live Google Calendar hold and confirmed booking events',
      },
      {
        src: '/assets/projects/wf3/sheet.png',
        alt: 'Appointments tracking sheet',
        caption: 'Centralized appointments log in Google Sheets',
      },
    ],
  },
  {
    slug: 'instagram-whatsapp-funnel',
    breadcrumbLabel: 'Instagram-to-WhatsApp Funnel',
    metaCategory: 'Social Automation',
    category: 'Meta Graph API · Lead Capture · WhatsApp',
    title: 'Self-Hosted Instagram Comment-to-WhatsApp Lead Funnel',
    shortDescription:
      'Monitors Instagram comments for trigger keywords, replies publicly, sends an instant DM with a WhatsApp handoff link, and qualifies DM replies into Google Sheets.',
    cardImage: '/assets/projects/wf4/insta-2.png',
    cardImageAlt: 'Instagram DM automation sending a pre-filled WhatsApp link after a comment trigger',
    demoVideo: 'https://ik.imagekit.io/abbasyl123/videos%20optional%20/4.mp4',
    stackLabel: 'n8n · Meta Graph API · PostgreSQL · Gemini AI',
    overview:
      'A self-hosted Instagram-to-WhatsApp lead funnel built in n8n so businesses can capture post and Reel enquiries automatically without paying recurring monthly SaaS fees. Keyword comments trigger an immediate DM with a pre-filled WhatsApp link, followed by AI qualification for users who reply in DMs.',
    problem:
      'High-intent prospects commenting on Reels often wait hours for a reply, or businesses pay steep monthly subscriptions for basic comment-to-DM tools.',
    capabilities: [
      {
        label: 'Keyword Comment-to-DM Triggers',
        detail: 'Watches Instagram comments for configured keywords per post or across all campaigns, deduplicates repeat commenters, and sends an instant DM with a pre-filled WhatsApp link.',
      },
      {
        label: 'Randomized Public Replies',
        detail: 'Posts a natural public comment reply after sending the DM while filtering out self-comments to prevent automation loops.',
      },
      {
        label: 'AI DM Lead Qualification',
        detail: 'When prospects reply in Instagram DM, AI extracts structured fields including budget, timeline, location interest, and intent into Google Sheets and alerts sales reps on Telegram.',
      },
      {
        label: 'Automatic Token Refresh',
        detail: 'Scheduled 45-day refresh keeps long-lived Meta API tokens active automatically without manual intervention.',
      },
    ],
    safeguards: [
      'Webhook signature verification ensures only authentic Meta events are processed.',
      'Commenter deduplication prevents spamming the same user on the same post.',
      'Self-comment filter prevents infinite reply loops.',
    ],
    tech: ['n8n', 'Meta Instagram Graph API', 'PostgreSQL', 'Google Sheets', 'Gemini AI', 'Telegram'],
    screenshots: [
      {
        src: '/assets/projects/wf4/insta-2.png',
        alt: 'Instagram DM delivering an instant reply and WhatsApp link',
        caption: 'Automated Instagram DM with pre-filled WhatsApp link',
        isMobile: true,
      },
      {
        src: '/assets/projects/wf4/insta-1.jpg',
        alt: 'Instagram post comment trigger and public reply',
        caption: 'Keyword comment trigger and public reply on Instagram',
        isMobile: true,
      },
      {
        src: '/assets/projects/wf4/canvas.png',
        alt: 'n8n workflow canvas for Instagram comment-to-WhatsApp funnel',
        caption: 'Complete n8n workflow architecture',
      },
      {
        src: '/assets/projects/wf4/sheet.png',
        alt: 'Google Sheets campaign triggers and captured Instagram leads',
        caption: 'Campaign triggers and qualified leads in Google Sheets',
      },
    ],
  },
  {
    slug: 'invoice-chaser-receipts',
    breadcrumbLabel: 'Invoice Chaser & PDF Receipts',
    metaCategory: 'Billing Automation',
    category: 'Billing Automation · PDF Generation · Email & WhatsApp',
    title: 'Automated Invoice Chaser & Instant PDF Receipt Generator',
    shortDescription:
      'Runs a 5-stage overdue reminder schedule via WhatsApp and email, checks live balances before sending, and delivers branded Google Docs PDF receipts upon payment.',
    cardImage: '/assets/projects/wf5/gmail-paid.jpg',
    cardImageAlt: 'Automated paid invoice confirmation email with branded PDF receipt attachment',
    demoVideo: 'https://ik.imagekit.io/abbasyl123/videos%20optional%20/5.mp4',
    stackLabel: 'n8n · Google Docs · Gmail · WhatsApp API',
    overview:
      'Built for agencies, schools, property managers, and subscription businesses that spend too much time chasing late invoices and manually issuing receipts. The system checks balances live before every reminder and generates a branded PDF receipt the moment payment clears.',
    problem:
      'Manual invoice follow-ups are awkward and easy to forget, while chasing a client who already paid hurts trust.',
    capabilities: [
      {
        label: '5-Stage Overdue Reminder Engine',
        detail: 'Runs Monday through Saturday, sending courtesy, due-today, gentle, and urgent reminders across WhatsApp and Gmail based on exact days overdue.',
      },
      {
        label: 'Live Balance Re-Check',
        detail: 'Processes one client at a time and re-reads the live Receivables sheet right before sending so anyone who just paid is never contacted.',
      },
      {
        label: 'Safe 14+ Day Escalation',
        detail: 'At 14 days overdue, pauses automated client reminders and alerts the accounts manager on Telegram for personal follow-up.',
      },
      {
        label: 'Instant Branded PDF Receipts',
        detail: 'Upon payment, updates full or partial balances, fills a branded Google Doc receipt template, exports it as a PDF, and sends it via both Gmail and WhatsApp.',
      },
    ],
    safeguards: [
      'AI only writes polite greetings and closings; all invoice amounts and balances are calculated in code.',
      'Live sheet re-read right before dispatch prevents chasing recently paid accounts.',
      'Payment webhook deduplication ensures receipts are never issued twice.',
    ],
    tech: ['n8n', 'Google Sheets', 'Google Docs API', 'Gmail', 'WhatsApp Templates', 'Payment Webhooks', 'PostgreSQL'],
    screenshots: [
      {
        src: '/assets/projects/wf5/gmail-paid.jpg',
        alt: 'Payment confirmation email with attached PDF receipt',
        caption: 'Automated payment confirmation with branded PDF receipt',
      },
      {
        src: '/assets/projects/wf5/gmail-reminder.jpg',
        alt: 'Automated overdue invoice reminder email with payment link',
        caption: 'Automated invoice reminder with payment link',
      },
      {
        src: '/assets/projects/wf5/canvas.png',
        alt: 'Full n8n workflow for invoice reminders and PDF receipt generation',
        caption: 'Complete n8n billing and receipt workflow',
      },
      {
        src: '/assets/projects/wf5/sheet.png',
        alt: 'Receivables tracking spreadsheet',
        caption: 'Live receivables and payment status sheet',
      },
    ],
  },
  {
    slug: 'automated-quoting-pdf',
    breadcrumbLabel: 'Instant Quotation & PDF Proposal',
    metaCategory: 'Quoting Automation',
    category: 'Quoting Automation · PDF Proposals · WhatsApp',
    title: 'WhatsApp Instant Quotation & PDF Proposal Generator',
    shortDescription:
      'Collects customer requirements by text or voice note, calculates accurate equipment and pricing using verified rules, sends complex jobs to your team, and delivers a ready-to-sign PDF quote.',
    cardImage: '/assets/projects/wf6/whatsapp.jpg',
    cardImageAlt: 'WhatsApp quoting conversation delivering an automated PDF proposal',
    demoVideo: 'https://ik.imagekit.io/abbasyl123/videos%20optional%20/6.mp4',
    stackLabel: 'n8n · JavaScript · Google Docs · WhatsApp API',
    overview:
      'Built for businesses that create custom technical quotes (such as solar, HVAC, or construction). Instead of making prospects wait days for a manual quote, the system gathers their requirements in WhatsApp, computes exact equipment and pricing in code, and delivers a clean PDF proposal right in the chat.',
    problem:
      'Custom quotes take hours of back-and-forth calculations, and letting an AI model guess prices or equipment specs creates costly quoting errors.',
    capabilities: [
      {
        label: 'Text & Voice Scoping in WhatsApp',
        detail: 'Collects customer requirements through natural text or voice notes while blocking AI from guessing early prices before all inputs are confirmed.',
      },
      {
        label: 'Rule-Based Pricing & Equipment Logic',
        detail: 'JavaScript calculates exact load, equipment tiers, and logistics fees from verified price sheets with zero AI math.',
      },
      {
        label: 'Complex Job Handover',
        detail: 'Automatically routes large or non-standard commercial requests straight to a specialist on Telegram instead of auto-quoting.',
      },
      {
        label: 'Instant Branded PDF Delivery',
        detail: 'Populates a Google Docs proposal template, exports it as a PDF, sends it directly inside WhatsApp with an inspection booking link, and logs the quote to the CRM.',
      },
    ],
    safeguards: [
      'Numeric output guard blocks unverified prices or specs from reaching the customer.',
      'All engineering and pricing calculations happen strictly in code, never in the LLM.',
      'Large commercial jobs are automatically escalated for human specialist review.',
    ],
    tech: ['n8n', 'JavaScript', 'WhatsApp Cloud API', 'Gemini AI', 'Google Docs API', 'Google Sheets', 'PostgreSQL'],
    screenshots: [
      {
        src: '/assets/projects/wf6/whatsapp.jpg',
        alt: 'WhatsApp chat showing automated scoping and PDF quote delivery',
        caption: 'WhatsApp scoping chat and instant PDF proposal delivery',
        isMobile: true,
      },
      {
        src: '/assets/projects/wf6/canvas.png',
        alt: 'Full n8n workflow for automated quoting and PDF generation',
        caption: 'Complete n8n quoting and PDF proposal workflow',
      },
      {
        src: '/assets/projects/wf6/sheet.png',
        alt: 'Pricing rules and quotes CRM spreadsheet',
        caption: 'Verified pricing catalog and quotes CRM sheet',
      },
      {
        src: '/assets/projects/wf6/telegram.jpg',
        alt: 'Telegram alert for specialist review on complex quotes',
        caption: 'Sales engineer alert for generated quotes and complex jobs',
        isMobile: true,
      },
    ],
  },
]
