'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { projects } from '@/constants'
import { FaGithub, FaExternalLinkAlt, FaCheck } from 'react-icons/fa'
import { useState } from 'react'

export default function Projects() {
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
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="projects"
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
            My Recent Work
          </p>
          <h2 className="text-white font-black text-4xl sm:text-5xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-secondary mt-4 max-w-2xl">
            Following projects showcase my skills and experience through real-world
            examples of my work. Each project reflects my ability to solve complex
            problems and work with different technologies.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.name}
              project={project}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </motion.div>
    </section>
  )
}

interface ProjectCardProps {
  project: (typeof projects)[0]
  index: number
  inView: boolean
}

function ProjectCard({ project, index, inView }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group"
    >
      <div
        className="glass-card overflow-hidden cursor-pointer transform transition-all duration-500"
        style={{
          transform: isHovered ? 'translateY(-10px)' : 'translateY(0)',
        }}
      >
        {/* Project Image/Banner */}
        <div
          className="relative h-48 sm:h-56 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${project.color}40 0%, ${project.color}10 100%)`,
          }}
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black-100 to-transparent z-10" />

          {/* Decorative Elements */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={isHovered ? { scale: 1.1, rotate: 180 } : { scale: 1, rotate: 0 }}
              transition={{ duration: 0.6 }}
              className="w-32 h-32 rounded-full border-2 opacity-30"
              style={{ borderColor: project.color }}
            />
            <motion.div
              animate={isHovered ? { scale: 1.2, rotate: -180 } : { scale: 1, rotate: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute w-24 h-24 rounded-full border-2 opacity-20"
              style={{ borderColor: project.color }}
            />
            <motion.div
              animate={isHovered ? { scale: 1.3 } : { scale: 1 }}
              transition={{ duration: 0.5 }}
              className="absolute text-4xl font-bold opacity-20"
              style={{ color: project.color }}
            >
              {project.name.charAt(0)}
            </motion.div>
          </div>

          {/* Action Buttons */}
          <div className="absolute top-4 right-4 z-20 flex gap-2">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full bg-black-100/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary transition-colors"
            >
              <FaGithub size={18} />
            </motion.a>
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full bg-black-100/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary transition-colors"
            >
              <FaExternalLinkAlt size={16} />
            </motion.a>
          </div>
        </div>

        {/* Project Content */}
        <div className="p-6 sm:p-8">
          {/* Title & Description */}
          <h3 className="text-white font-bold text-xl sm:text-2xl mb-2 group-hover:text-primary transition-colors">
            {project.name}
          </h3>
          <p className="text-secondary text-sm mb-4">{project.description}</p>
          <p className="text-secondary/80 text-sm leading-relaxed mb-6">
            {project.longDescription}
          </p>

          {/* Highlights */}
          <div className="mb-6">
            <h4 className="text-white text-sm font-semibold mb-3">
              Key Achievements
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((highlight, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.2 + i * 0.1 + 0.5 }}
                  className="flex items-start gap-2 text-secondary text-sm"
                >
                  <FaCheck
                    className="mt-1 flex-shrink-0"
                    style={{ color: project.color }}
                  />
                  {highlight}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs rounded-full font-medium"
                style={{
                  backgroundColor: `${project.color}20`,
                  color: project.color,
                  border: `1px solid ${project.color}40`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
