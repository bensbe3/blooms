import { useEffect } from 'react'
import Hero       from './components/Hero'
import Lineup     from './components/Lineup'
import Experience from './components/Experience'
import Shop       from './components/Shop'
import Footer     from './components/Footer'

export default function App() {
  /* scroll-reveal */
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('on')
      }),
      { threshold: 0.06 }
    )
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Hero />
      <div className="section-rule" />
      <Shop />
      <div className="section-rule" />
      <Lineup />
      <div className="section-rule" />
      <Experience />
      <Footer />
    </>
  )
}
