'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { personalInfo } from '@/constants'
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'

// Dynamic imports for Three.js canvas components to avoid SSR issues
const StarsCanvas = dynamic(() => import('@/components/3d/StarsCanvas'), { ssr: false })
const HeroCanvas = dynamic(() => import('@/components/3d/HeroCanvas'), { ssr: false })

export default function Hero() {
  const [currentTagline, setCurrentTagline] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)')
    setIsMobile(mediaQuery.matches)

    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches)
    }

    mediaQuery.addEventListener('change', handleMediaQueryChange)
    return () => mediaQuery.removeEventListener('change', handleMediaQueryChange)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % personalInfo.taglines.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative w-full h-screen mx-auto overflow-hidden">
      {/* Stars Background */}
      <div className="absolute inset-0 z-0">
        <StarsCanvas />
      </div>

      {/* Hero Content */}
      <div className="absolute inset-0 top-[120px] max-w-7xl mx-auto px-4 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-10 z-10">
        {/* Left Content */}
        <div className="flex flex-col items-center lg:items-start lg:w-1/2">
          {/* Decorative Line */}
          <div className="flex items-center gap-5 mb-8">
            <div className="flex flex-col justify-center items-center">
              <div className="w-5 h-5 rounded-full bg-primary animate-pulse" />
              <div className="w-1 sm:h-80 h-40 bg-gradient-to-b from-primary to-transparent" />
            </div>

            <div>
              <motion.h1
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="text-white font-black text-4xl sm:text-5xl lg:text-6xl"
              >
                Hi, I'm{' '}
                <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-4"
              >
                <p className="text-secondary text-lg sm:text-xl lg:text-2xl font-medium">
                  {personalInfo.role}
                </p>
                
                {/* Animated Tagline */}
                <div className="h-8 mt-2 overflow-hidden">
                  <motion.p
                    key={currentTagline}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="text-primary text-base sm:text-lg font-medium"
                  >
                    {personalInfo.taglines[currentTagline]}
                  </motion.p>
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex gap-4 mt-8"
              >
                <a
                  href="#contact"
                  className="glow-button px-6 py-3 rounded-xl text-white font-semibold flex items-center gap-2"
                >
                  <FaEnvelope />
                  Contact Me
                </a>
                <a
                  href="#projects"
                  className="px-6 py-3 rounded-xl border border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-all duration-300"
                >
                  View Work
                </a>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex gap-4 mt-6"
              >
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-secondary hover:text-primary hover:border-primary transition-all duration-300"
                >
                  <FaLinkedin size={20} />
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-secondary hover:text-primary hover:border-primary transition-all duration-300"
                >
                  <FaGithub size={20} />
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right - 3D Model */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full lg:w-1/2 h-[350px] lg:h-[500px]"
        >
          <HeroCanvas isMobile={isMobile} />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 w-full flex justify-center items-center z-10">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'loop',
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  )
}
