import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function BackToProjectsButton() {
  const navigate = useNavigate()

  const handleBack = () => {
    const hasHistory = typeof window !== 'undefined' && window.history.state && window.history.state.idx > 0
    if (hasHistory) {
      navigate(-1)
    } else {
      navigate('/#projects')
    }
  }

  return (
    <button type="button" onClick={handleBack} className="btn btn--ghost">
      <ArrowLeft size={16} /> Back to Selected Work
    </button>
  )
}
