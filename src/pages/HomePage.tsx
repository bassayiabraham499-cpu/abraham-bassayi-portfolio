import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Services from '../components/Services'
import Process from '../components/Process'
import About from '../components/About'
import Contact from '../components/Contact'

export default function HomePage() {
  const { hash } = useLocation()

  useEffect(() => {
    document.title = 'Abraham Bassayi | AI Automation & Business Systems Developer'
  }, [])

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' })
        }, 50)
      }
    }
  }, [hash])

  return (
    <main>
      <Hero />
      <Projects />
      <Services />
      <Process />
      <About />
      <Contact />
    </main>
  )
}
