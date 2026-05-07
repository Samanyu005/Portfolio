'use client'

import { motion } from 'framer-motion'
import { personalInfo } from '@/constants'
import { FaHeart, FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-12 px-4 sm:px-8 border-t border-primary/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-[#00CEF7] flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <div>
              <p className="text-white font-semibold">{personalInfo.name}</p>
              <p className="text-secondary text-sm">{personalInfo.role}</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <motion.a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -3 }}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-secondary hover:text-primary hover:border-primary transition-all"
            >
              <FaLinkedin size={18} />
            </motion.a>
            <motion.a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -3 }}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-secondary hover:text-primary hover:border-primary transition-all"
            >
              <FaGithub size={18} />
            </motion.a>
            <motion.a
              href={`mailto:${personalInfo.email}`}
              whileHover={{ scale: 1.1, y: -3 }}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-secondary hover:text-primary hover:border-primary transition-all"
            >
              <FaEnvelope size={18} />
            </motion.a>
          </div>

          {/* Copyright */}
          <p className="text-secondary text-sm flex items-center gap-1">
            © {currentYear} Made with{' '}
            <FaHeart className="text-red-500 animate-pulse" /> by{' '}
            <span className="text-primary">{personalInfo.name.split(' ')[0]}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
