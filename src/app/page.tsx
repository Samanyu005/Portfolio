'use client'

import { Suspense } from 'react'
import Navbar from '@/components/ui/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Experience from '@/components/sections/Experience'
import Projects from '@/components/sections/Projects'
import Education from '@/components/sections/Education'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/ui/Footer'
import Loader from '@/components/ui/Loader'
import ScrollToTop from '@/components/ui/ScrollToTop'

export default function Home() {
  return (
    <div className="relative z-0 bg-black-100">
      <Navbar />
      
      <main>
        <Suspense fallback={<Loader />}>
          <Hero />
        </Suspense>
        
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      
      <Footer />
      <ScrollToTop />
    </div>
  )
}
