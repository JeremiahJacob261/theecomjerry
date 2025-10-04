"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

const skills = [
  {
    name: "Figma",
    percentage: 95,
    icon: "🎨",
    color: "from-purple-500 to-pink-500",
    description: "UI/UX Design & Prototyping",
  },
  {
    name: "Shopify",
    percentage: 94,
    icon: "🛍️",
    color: "from-green-500 to-emerald-500",
    description: "E-commerce Development",
  },
  {
    name: "WordPress",
    percentage: 84,
    icon: "📝",
    color: "from-blue-600 to-blue-700",
    description: "CMS & Website Development",
  },
  // {
  //   name: "Next.js",
  //   percentage: 88,
  //   icon: "⚡",
  //   color: "from-gray-800 to-black",
  //   description: "React Framework",
  // },
  {
    name: "React",
    percentage: 90,
    icon: "⚛️",
    color: "from-cyan-400 to-blue-500",
    description: "Frontend Development",
  },
  {
    name: "Python",
    percentage: 82,
    icon: "🐍",
    color: "from-yellow-400 to-yellow-600",
    description: "Backend & Automation",
  },
  // {
  //   name: "Flutter",
  //   percentage: 78,
  //   icon: "📱",
  //   color: "from-blue-400 to-cyan-400",
  //   description: "Mobile App Development",
  // },
  {
    name: "Canva",
    percentage: 92,
    icon: "🎭",
    color: "from-indigo-500 to-purple-600",
    description: "Graphic Design",
  },
]

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedPercentages, setAnimatedPercentages] = useState<number[]>(new Array(skills.length).fill(0))

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Animate percentages
          skills.forEach((skill, index) => {
            setTimeout(() => {
              let current = 0
              const increment = skill.percentage / 50
              const timer = setInterval(() => {
                current += increment
                if (current >= skill.percentage) {
                  current = skill.percentage
                  clearInterval(timer)
                }
                setAnimatedPercentages((prev) => {
                  const newPercentages = [...prev]
                  newPercentages[index] = Math.round(current)
                  return newPercentages
                })
              }, 20)
            }, index * 100)
          })
        }
      },
      { threshold: 0.3 },
    )

    const element = document.getElementById("skills-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-[#0f172a] dark:to-[#1e293b]"
    >
      <div className="container">
        <div id="skills-section" className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <p className="text-[#0b66c2] font-medium text-sm uppercase tracking-wider">My Skills</p>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
                Let's Explore Popular{" "}
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Skills & Experience
                </span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Specializing in data-driven marketing strategies, I leverage cutting-edge technology to enhance brand
                visibility and drive measurable results. With expertise in eCommerce platforms, web development, and
                digital marketing, I help businesses thrive in the digital landscape.
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Learn More →
            </motion.button>
          </motion.div>

          {/* Right Skills Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm border border-white/20 dark:border-gray-700/50 rounded-2xl p-6 h-full transition-all duration-300 hover:bg-white/20 dark:hover:bg-gray-700/50">
                  {/* Skill Icon */}
                  <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {skill.icon}
                  </div>

                  {/* Skill Name */}
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{skill.name}</h3>

                  {/* Skill Description */}
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{skill.description}</p>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Proficiency</span>
                      <span className="text-lg font-bold text-[#0b66c2]">{animatedPercentages[index]}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isVisible ? { width: `${animatedPercentages[index]}%` } : {}}
                        transition={{ duration: 1.5, delay: index * 0.1 }}
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
