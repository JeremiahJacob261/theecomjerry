"use client"
import Image from "next/image"
import ContactFormButton from "./contact-form-button"
import { useEffect, useState } from "react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="hero" className="card my-8 relative overflow-hidden shadow-md">
      <div className="p-8 md:p-10 lg:p-12 flex flex-col md:flex-row items-start">
        {/* Text content - takes full width on mobile */}
        <div className={`w-full md:w-3/5 z-10 ${isVisible ? "slide-up" : "opacity-0"}`}>
          <h1 className="text-black dark:text-white text-4xl md:text-5xl lg:text-6xl font-medium leading-tight">
            <span className="text-balance">Digital Marketing &</span>
            <span className="block text-[#0b66c2] dark:text-[#0b66c2]">eCom Partner</span>
          </h1>
          <p className="my-6 text-sm md:text-base max-w-md text-gray-700 dark:text-gray-300">
            Growth Partner for Startups & Brands. Helping brands grow smarter online with proven eCommerce strategies,
            digital marketing expertise, and data-driven growth solutions.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <ContactFormButton />
            <a href="#services" className="btn-secondary text-black dark:text-white">
              Explore Services
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>500+ Brands Scaled</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#0b66c2] rounded-full animate-pulse"></div>
              <span>$50M+ Revenue Generated</span>
            </div>
          </div>
        </div>

        {/* Image - hidden on mobile, visible on md and up */}
        <div
          className={`hidden md:block md:w-2/5 md:absolute md:right-0 md:top-0 md:bottom-0 md:flex md:items-center ${isVisible ? "fade-in" : "opacity-0"}`}
        >
          <Image
            src="/myProfessionalPicture.jpg"
            alt="eCommerce Growth Visualization"
            width={500}
            height={500}
            className="w-full h-auto md:h-full md:w-auto md:object-cover md:object-left float"
          />
        </div>
      </div>
    </section>
  )
}
