import { MessageCircle } from 'lucide-react'

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/233509716156?text=Hello%2C%20I%20found%20your%20website%20and%20I%27d%20like%20to%20connect."
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle size={26} />
    </a>
  )
}
