import { Navbar } from '@/components/Navbar/Navbar'
import { Hero } from '@/components/Hero/Hero'
import { About } from '@/components/About/About'
import { Services } from '@/components/Services/Services'
import { Portfolio } from '@/components/Portfolio/Portfolio'
import { Testimonials } from '@/components/Testimonials/Testimonials'
import { CTA } from '@/components/CTA/CTA'
import { Footer } from '@/components/Footer/Footer'
import { MouseGlow } from '@/components/UI/MouseGlow'
import '@/styles/globals.css'

export default function App() {
  return (
    <>
      <MouseGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
