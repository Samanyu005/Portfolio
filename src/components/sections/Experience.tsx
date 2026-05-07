'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { experiences } from '@/constants'
import { FaBriefcase, FaMapMarkerAlt, FaCalendar } from 'react-icons/fa'

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="experience"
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
            What I have done so far
          </p>
          <h2 className="text-white font-black text-4xl sm:text-5xl">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-[#00CEF7] to-primary/20 rounded-full" />

          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-black-100 border-4 border-primary z-10 flex items-center justify-center">
                  <div
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: experience.color }}
                  />
                </div>

                {/* Card Content */}
                <div
                  className={`ml-8 md:ml-0 md:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="glass-card p-6 sm:p-8 cursor-pointer group"
                  >
                    {/* Company Badge */}
                    <div
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
                      style={{
                        backgroundColor: `${experience.color}20`,
                        border: `1px solid ${experience.color}40`,
                      }}
                    >
                      <FaBriefcase style={{ color: experience.color }} />
                      <span
                        className="text-sm font-medium"
                        style={{ color: experience.color }}
                      >
                        {experience.company}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-white font-bold text-xl sm:text-2xl mb-2 group-hover:text-primary transition-colors">
                      {experience.title}
                    </h3>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-4 mb-4 text-secondary text-sm">
                      <span className="flex items-center gap-1">
                        <FaMapMarkerAlt className="text-primary" />
                        {experience.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaCalendar className="text-primary" />
                        {experience.date}
                      </span>
                    </div>

                    {/* Points */}
                    <ul className="space-y-3">
                      {experience.points.map((point, pointIndex) => (
                        <motion.li
                          key={pointIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{
                            delay: index * 0.3 + pointIndex * 0.1 + 0.5,
                          }}
                          className="flex items-start gap-3 text-secondary text-sm leading-relaxed"
                        >
                          <span
                            className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                            style={{ backgroundColor: experience.color }}
                          />
                          {point}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Empty Space for Alternating */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
