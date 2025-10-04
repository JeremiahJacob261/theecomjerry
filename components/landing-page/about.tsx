"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    const element = document.getElementById("about-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white to-gray-50 dark:from-[#111111] dark:to-[#0f172a]">
      <div className="container">
        <div id="about-section" className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Image and What I Stand For */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Workspace Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/modern-workspace-with-multiple-monitors-showing-ec.jpg"
                alt="theEcomjerry workspace"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-sm font-medium uppercase tracking-wider mb-2 text-white-300">WHAT I STAND FOR</p>
                <h3 className="text-2xl font-bold mb-4">
                  Smart Design. Real Results. Work With theEcomjerry For Digital Solutions That Deliver.
                </h3>
                <p className="text-gray-200 mb-6 max-w-md">
                  I combine creative design with strategic thinking to deliver digital solutions that drive growth and
                  results. Let's build something impactful together.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  LEARN MORE
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Vision and Mission Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Vision Card */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="relative bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-8 text-white shadow-xl overflow-hidden"
            >
              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 bg-pink-400 rounded-full"></div>

              <div className="relative z-10">
                <p className="text-sm font-medium uppercase tracking-wider mb-4 text-purple-200">MY VISION</p>
                <h3 className="text-2xl font-bold mb-4">To be a trusted partner for businesses</h3>
                <p className="text-purple-100 leading-relaxed">
                  I see theEcomjerry growing into a name people trust for digital experiences that don't just look
                  good—but actually get results. I'm always learning, evolving, and keeping up with what's new in the
                  industry so I can be the person businesses turn to when they want to make a real impact online.
                </p>
              </div>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="relative bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-8 text-white shadow-xl overflow-hidden"
            >
              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 bg-purple-400 rounded-full"></div>

              <div className="relative z-10">
                <p className="text-sm font-medium uppercase tracking-wider mb-4 text-pink-200">MY MISSION</p>
                <h3 className="text-2xl font-bold mb-4">To empower businesses with exceptional digital solutions</h3>
                <p className="text-pink-100 leading-relaxed">
                  I focus on creating smart, strategic designs and marketing solutions that actually help businesses
                  grow—especially in today's competitive digital world. My goal is simple: to deliver results that
                  matter and make a real difference for every client I work with.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
