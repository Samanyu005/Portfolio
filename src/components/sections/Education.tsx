'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { education } from '@/constants'
import { FaGraduationCap, FaMapMarkerAlt, FaCalendar, FaStar } from 'react-icons/fa'

export default function Education() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section
      id="education"
      className="relative py-20 px-4 sm:px-8 max-w-7xl mx-auto"
    >
      <span className="hash-span">&nbsp;</span>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="mb-16">
          <p className="text-secondary text-sm uppercase tracking-wider mb-2">
            My Academic Journey
          </p>
          <h2 className="text-white font-black text-4xl sm:text-5xl">
            <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -10 }}
              className="glass-card p-6 sm:p-8 cursor-pointer group relative overflow-hidden"
            >
              {/* Decorative Gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/20 to-transparent rounded-bl-full" />

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-primary/20 to-[#00CEF7]/20 flex items-center justify-center mb-6 group-hover:from-primary/40 group-hover:to-[#00CEF7]/40 transition-all">
                <FaGraduationCap className="text-primary text-2xl group-hover:scale-110 transition-transform" />
              </div>

              {/* Degree */}
              <h3 className="text-white font-bold text-lg sm:text-xl mb-2 group-hover:text-primary transition-colors">
                {edu.degree}
              </h3>

              {/* Institution */}
              <p className="text-secondary text-sm mb-4 flex items-center gap-2">
                <FaMapMarkerAlt className="text-primary" />
                {edu.institution}, {edu.location}
              </p>

              {/* Date & Grade */}
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="flex items-center gap-2 text-secondary">
                  <FaCalendar className="text-[#00CEF7]" />
                  {edu.date}
                </span>
                <span className="flex items-center gap-2 text-secondary">
                  <FaStar className="text-yellow-400" />
                  {edu.grade}
                </span>
              </div>

              {/* Hover Effect Line */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-[#00CEF7] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
