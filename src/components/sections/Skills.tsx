'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { skillCategories } from '@/constants'
import dynamic from 'next/dynamic'

const SkillsCanvas = dynamic(() => import('@/components/3d/SkillsCanvas'), { ssr: false })

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="skills" className="relative py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      <span className="hash-span">&nbsp;</span>

      {/* Background 3D Element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[300px] h-[300px] opacity-30 pointer-events-none hidden lg:block">
        <SkillsCanvas />
      </div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="mb-16">
          <p className="text-secondary text-sm uppercase tracking-wider mb-2">
            My Technical Arsenal
          </p>
          <h2 className="text-white font-black text-4xl sm:text-5xl">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="space-y-12">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="glass-card p-6 sm:p-8"
            >
              <h3 className="text-white font-semibold text-xl mb-6 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary" />
                {category.title}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      delay: catIndex * 0.2 + skillIndex * 0.1,
                      duration: 0.3,
                    }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="skill-card group"
                  >
                    <div className="bg-black-200/50 backdrop-blur-sm rounded-xl p-4 border border-transparent hover:border-primary/50 transition-all duration-300">
                      {/* Skill Icon */}
                      <div className="flex items-center justify-center mb-3">
                        {skill.icon ? (
                          <skill.icon className="text-3xl text-primary group-hover:text-[#00CEF7] transition-colors" />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-[#00CEF7] flex items-center justify-center">
                            <span className="text-white text-xs font-bold">
                              {skill.name.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Skill Name */}
                      <p className="text-center text-white text-sm font-medium mb-2">
                        {skill.name}
                      </p>

                      {/* Skill Level Bar */}
                      <div className="w-full h-1.5 bg-black-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : {}}
                          transition={{
                            delay: catIndex * 0.2 + skillIndex * 0.1 + 0.3,
                            duration: 0.8,
                            ease: 'easeOut',
                          }}
                          className="h-full bg-gradient-to-r from-primary to-[#00CEF7] rounded-full"
                        />
                      </div>
                      <p className="text-center text-secondary text-xs mt-1">
                        {skill.level}%
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
