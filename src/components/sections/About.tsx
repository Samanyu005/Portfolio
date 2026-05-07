'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { personalInfo, certifications } from '@/constants'
import { FaAward, FaCode, FaServer, FaCloud } from 'react-icons/fa'

const services = [
  {
    title: 'AI Infrastructure',
    icon: FaCode,
    description: 'Building production-grade RAG systems and LLM orchestration pipelines',
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Scalable Python backends with FastAPI and microservices architecture',
  },
  {
    title: 'Cloud Architecture',
    icon: FaCloud,
    description: 'AWS solutions with containerized deployments using Docker & Kubernetes',
  },
  {
    title: 'Data Engineering',
    icon: FaAward,
    description: 'ETL pipelines and data optimization for analytics and ML workflows',
  },
]

export default function About() {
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="about" className="relative py-20 px-4 sm:px-8 max-w-7xl mx-auto">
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
            Introduction
          </p>
          <h2 className="text-white font-black text-4xl sm:text-5xl">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        {/* About Content */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Summary */}
          <motion.div variants={itemVariants} className="lg:w-1/2">
            <p className="text-secondary text-lg leading-relaxed">
              {personalInfo.summary}
            </p>

            {/* Certifications */}
            <div className="mt-8">
              <h3 className="text-white font-semibold text-xl mb-4">
                Certifications
              </h3>
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert, index) => (
                  <motion.span
                    key={cert}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="px-4 py-2 glass-card text-sm text-secondary hover:text-white hover:border-primary transition-all cursor-default"
                  >
                    {cert}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Service Cards */}
          <motion.div
            variants={containerVariants}
            className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="glass-card p-6 cursor-pointer group"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary/20 to-[#00CEF7]/20 flex items-center justify-center mb-4 group-hover:from-primary/40 group-hover:to-[#00CEF7]/40 transition-all">
                  <service.icon className="text-primary text-2xl group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {service.title}
                </h3>
                <p className="text-secondary text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
