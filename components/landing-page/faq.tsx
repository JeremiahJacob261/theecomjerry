"use client"

import { useState, useEffect } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    id: 1,
    question: "How can you help scale my eCommerce business?",
    answer:
      "I provide comprehensive eCommerce growth strategies including store optimization, conversion rate improvement, multi-channel marketing campaigns, and data-driven analytics. My approach focuses on sustainable growth that scales with your business.",
  },
  {
    id: 2,
    question: "What's your experience with different eCommerce platforms?",
    answer:
      "I have extensive experience with Shopify, WooCommerce, Magento, BigCommerce, and custom eCommerce solutions. I help businesses choose the right platform and optimize it for maximum performance and conversions.",
  },
  {
    id: 3,
    question: "How do you approach digital marketing for eCommerce brands?",
    answer:
      "My digital marketing strategy includes SEO optimization, social media marketing, email campaigns, influencer partnerships, and paid advertising across Google, Facebook, Instagram, and TikTok. Each strategy is tailored to your target audience and business goals.",
  },
  {
    id: 4,
    question: "What kind of results can I expect?",
    answer:
      "Results vary by business, but my clients typically see 30-150% increase in revenue within 6 months. I focus on improving conversion rates, increasing average order value, and building sustainable customer acquisition channels.",
  },
  {
    id: 5,
    question: "Do you work with startups or established brands?",
    answer:
      "I work with both! For startups, I help establish strong foundations and rapid growth strategies. For established brands, I focus on optimization, scaling, and breaking through growth plateaus. Each approach is customized to your business stage.",
  },
  {
    id: 6,
    question: "How do you measure and report on performance?",
    answer:
      "I provide detailed analytics dashboards tracking key metrics like conversion rates, customer acquisition cost, lifetime value, and ROI. You'll receive regular reports with actionable insights and recommendations for continuous improvement.",
  },
  {
    id: 7,
    question: "What's included in your consultation process?",
    answer:
      "My consultation includes a comprehensive audit of your current setup, competitor analysis, growth opportunity identification, and a detailed action plan with timelines and expected outcomes. It's a deep dive into your business potential.",
  },
  {
    id: 8,
    question: "Do you offer ongoing support after initial setup?",
    answer:
      "I offer various ongoing support packages including monthly strategy sessions, performance monitoring, campaign optimization, and continuous growth initiatives. Long-term partnerships yield the best results.",
  },
]

export default function Faq() {
  const [openItem, setOpenItem] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("faq")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const toggleItem = (id: number) => {
    setOpenItem(openItem === id ? null : id)
  }

  return (
    <section id="faq" className="my-20">
      <div className={`card p-8 md:p-10 shadow-lg ${isVisible ? "slide-up" : "opacity-0"}`}>
        <h2 className="text-black dark:text-white mb-6 text-3xl md:text-4xl lg:text-5xl font-medium leading-tight">
          <span className="text-balance">Frequently Asked</span>
          <span className="block text-[#0b66c2] dark:text-[#0b66c2]">Questions</span>
        </h2>
        <p className="mb-8 max-w-2xl text-gray-700 dark:text-gray-300">
          Got questions about scaling your eCommerce business? Here are answers to the most common questions about my
          services, approach, and how I can help accelerate your online growth.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className={`border-b pb-4 border-gray-300 dark:border-gray-700 ${isVisible ? "fade-in" : "opacity-0"}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button
                onClick={() => toggleItem(faq.id)}
                className="flex justify-between items-center w-full text-left py-2 font-medium text-black dark:text-white hover:text-[#0b66c2] dark:hover:text-[#0b66c2] transition-colors"
                aria-expanded={openItem === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
              >
                <span className="font-medium">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${openItem === faq.id ? "rotate-180 text-[#0b66c2]" : ""}`}
                />
              </button>
              {openItem === faq.id && (
                <div id={`faq-answer-${faq.id}`} className="mt-2 text-gray-700 dark:text-gray-300 slide-up">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
