import { motion } from 'framer-motion'
import { skills } from '../utils/constants'
import { containerVariants, itemVariants } from '../utils/animations'

const Skills = () => {
  const progressVariants = {
    initial: { width: 0 },
    animate: { width: '100%' },
  }

  return (
    <section className="py-20 px-4 bg-gray-50 dark:bg-dark-900/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-pink-500 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skills.map((skill, index) => (
            <motion.div key={index} variants={itemVariants} className="glass-effect p-8 rounded-xl">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-3">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, i) => (
                    <motion.span
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="px-3 py-1 bg-blue-500/20 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Proficiency
                  </span>
                  <span className="text-sm font-bold text-blue-500">{skill.percentage}%</span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 to-pink-500 rounded-full"
                    variants={progressVariants}
                    initial="initial"
                    whileInView="animate"
                    transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                    viewport={{ once: true }}
                    style={{ width: 0 }}
                    custom={skill.percentage}
                    onAnimationComplete={() => {
                      // Animation complete
                    }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills Grid */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Tools & Technologies</h3>
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              'JavaScript',
              'TypeScript',
              'React',
              'Node.js',
              'Express',
              'MongoDB',
              'SQL',
              'Tailwind CSS',
              'Framer Motion',
              'Git',
              'Docker',
              'REST API',
            ].map((tech, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ translateY: -5, scale: 1.05 }}
                className="glass-effect p-4 rounded-lg text-center font-semibold cursor-pointer"
              >
                <span className="text-gray-700 dark:text-gray-300">{tech}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
