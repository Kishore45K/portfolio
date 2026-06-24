import { motion } from 'framer-motion'
import { slideInLeft, slideInRight, containerVariants, itemVariants } from '../utils/animations'
import { FiCode, FiDatabase, FiServer } from 'react-icons/fi'

const About = () => {
  const features = [
    {
      icon: FiCode,
      title: 'Frontend Development',
      description: 'Building responsive, interactive UIs with React and modern CSS frameworks',
    },
    {
      icon: FiServer,
      title: 'Backend Development',
      description: 'Creating scalable APIs and server-side logic with Node.js and Express',
    },
    {
      icon: FiDatabase,
      title: 'Database Design',
      description: 'Designing efficient database schemas and queries with MongoDB and SQL',
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-pink-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Left side - Image/Illustration */}
          <motion.div
            variants={slideInLeft}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <motion.div
              className="relative w-72 h-72 rounded-2xl overflow-hidden glass-effect"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-pink-500 opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl font-bold gradient-text">K</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Text */}
          <motion.div
            variants={slideInRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              I'm a passionate full-stack developer with 2+ years of experience building web applications.
              I specialize in the MERN stack (MongoDB, Express, React, Node.js) and love creating elegant
              solutions to complex problems.
            </p>

            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              My journey in web development started with a curiosity about how things work on the internet.
              Now, I'm focused on building scalable, user-friendly applications that make a real impact.
            </p>

            <motion.div
              className="flex gap-4 flex-wrap"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {['React', 'Node.js', 'MongoDB', 'Tailwind CSS'].map((skill) => (
                <motion.span
                  key={skill}
                  variants={itemVariants}
                  className="px-4 py-2 bg-blue-500/20 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full font-semibold text-sm"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Features */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-effect p-8 rounded-xl hover:shadow-lg transition-shadow text-center"
                whileHover={{ y: -5 }}
              >
                <motion.div
                  className="inline-flex p-3 bg-blue-500/20 dark:bg-blue-500/10 rounded-lg mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Icon className="text-blue-500 dark:text-blue-400" size={32} />
                </motion.div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default About
