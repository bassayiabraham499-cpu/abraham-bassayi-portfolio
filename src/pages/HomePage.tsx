import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import Problems from '../components/Problems'
import Services from '../components/Services'
import Projects from '../components/Projects'
import Process from '../components/Process'
import TechStack from '../components/TechStack'
import About from '../components/About'
import FAQ from '../components/FAQ'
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
      <Problems />
      <Services />
      <Projects />
      <Process />
      <TechStack />
      <About />
      <FAQ />
      <Contact />
    </main>
  )
}
