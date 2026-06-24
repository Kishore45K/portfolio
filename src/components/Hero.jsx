import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDown } from 'react-icons/fi'
import { slideInUp, slideInDown } from '../utils/animations'
import { typingText } from '../utils/constants'

const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentText = typingText[textIndex]
    const speed = isDeleting ? 50 : 100

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentText.length) {
          setDisplayText(currentText.substring(0, charIndex + 1))
          setCharIndex(charIndex + 1)
        } else {
          setTimeout(() => setIsDeleting(true), 1500)
        }
      } else {
        if (charIndex > 0) {
          setDisplayText(currentText.substring(0, charIndex - 1))
          setCharIndex(charIndex - 1)
        } else {
          setIsDeleting(false)
          setTextIndex((prev) => (prev + 1) % typingText.length)
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [charIndex, isDeleting, textIndex])

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="text-center max-w-4xl">
        <motion.div initial="initial" animate="animate" variants={slideInDown}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Hey, I'm Kishore</span>
          </h1>
        </motion.div>

        <motion.div
          initial="initial"
          animate="animate"
          variants={slideInUp}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="h-16 md:h-20 flex items-center justify-center">
            <p className="text-3xl md:text-5xl font-semibold text-blue-500">
              {displayText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="ml-1"
              >
                |
              </motion.span>
            </p>
          </div>
        </motion.div>

        <motion.p
          initial="initial"
          animate="animate"
          variants={slideInUp}
          transition={{ delay: 0.4 }}
          className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed"
        >
          Crafting beautiful, functional web experiences with React, Node.js, and MongoDB.
          Passionate about creating engaging user interfaces and scalable backend solutions.
        </motion.p>

        <motion.div
          initial="initial"
          animate="animate"
          variants={slideInUp}
          transition={{ delay: 0.6 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            View My Work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-blue-500 text-blue-500 rounded-lg font-semibold hover:bg-blue-500 hover:text-white transition-colors"
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="mt-16 flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <FiArrowDown className="text-blue-500" size={32} />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
