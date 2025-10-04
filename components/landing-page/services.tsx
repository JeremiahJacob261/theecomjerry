"use client"
import { TrendingUp, Target, Zap, ShoppingCart, BarChart3, Users, Megaphone, Globe, Smartphone } from "lucide-react"
import { useEffect, useState } from "react"

const services = [
  {
    id: 1,
    title: "eCommerce Strategy",
    description: "Complete store optimization, conversion rate improvement, and revenue scaling strategies.",
    icon: ShoppingCart,
    color: "bg-[#0b66c2]",
    features: ["Store Optimization", "Conversion Rate Optimization", "Product Strategy", "Customer Journey Mapping"],
  },
  {
    id: 2,
    title: "Digital Marketing",
    description: "Multi-channel marketing campaigns that drive traffic, engagement, and sales growth.",
    icon: Megaphone,
    color: "bg-[#0b66c2]",
    features: ["Social Media Marketing", "Content Strategy", "Email Marketing", "Influencer Partnerships"],
  },
  {
    id: 3,
    title: "Performance Analytics",
    description: "Data-driven insights and reporting to optimize your marketing spend and maximize ROI.",
    icon: BarChart3,
    color: "bg-[#0b66c2]",
    features: ["Google Analytics Setup", "Performance Tracking", "ROI Analysis", "Custom Dashboards"],
  },
  {
    id: 4,
    title: "Paid Advertising",
    description: "Strategic ad campaigns across Google, Facebook, Instagram, and TikTok for maximum reach.",
    icon: Target,
    color: "bg-[#0b66c2]",
    features: ["Google Ads", "Facebook Ads", "Instagram Ads", "TikTok Ads"],
  },
  {
    id: 5,
    title: "Brand Growth",
    description: "Complete brand development and positioning strategies for sustainable long-term growth.",
    icon: TrendingUp,
    color: "bg-[#0b66c2]",
    features: ["Brand Strategy", "Market Positioning", "Competitive Analysis", "Growth Planning"],
  },
  {
    id: 6,
    title: "Mobile Commerce",
    description: "Mobile-first strategies and app optimization for the growing mobile commerce market.",
    icon: Smartphone,
    color: "bg-[#0b66c2]",
    features: ["Mobile Optimization", "App Store Optimization", "Mobile Marketing", "User Experience"],
  },
]

export default function Services() {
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

    const element = document.getElementById("services")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className="my-20">
      <div className={`${isVisible ? "slide-up" : "opacity-0"}`}>
        <h2 className="text-black dark:text-white mb-6 text-3xl md:text-4xl lg:text-5xl font-medium leading-tight">
          <span className="text-balance">Scale Your</span>
          <span className="block text-[#0b66c2] dark:text-[#0b66c2]">eCommerce Empire</span>
        </h2>
        <p className="mb-12 max-w-3xl text-gray-700 dark:text-gray-300 text-lg">
          From startup to scale-up, I provide comprehensive eCommerce and digital marketing solutions that drive real
          results. Whether you're launching your first store or scaling to 8-figures, I've got the strategies and
          expertise to get you there.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div
            key={service.id}
            className={`card p-6 shadow-md hover:shadow-lg transition-all duration-500 hover:-translate-y-2 ${
              isVisible ? "bounce-in" : "opacity-0"
            }`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className={`${service.color} w-12 h-12 rounded-full flex items-center justify-center mb-4 shadow-sm`}>
              <service.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">{service.title}</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">{service.description}</p>

            <ul className="space-y-1">
              {service.features.map((feature, idx) => (
                <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                  <div className="w-1.5 h-1.5 bg-[#0b66c2] rounded-full mr-2"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 card p-8">
        <h3 className="text-2xl font-semibold mb-6 text-black dark:text-white text-center">
          Complete eCommerce Ecosystem
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-2">
            <Globe className="w-8 h-8 text-[#0b66c2] mx-auto" />
            <h4 className="font-medium text-black dark:text-white">Global Reach</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">International expansion strategies</p>
          </div>
          <div className="space-y-2">
            <Users className="w-8 h-8 text-[#0b66c2] mx-auto" />
            <h4 className="font-medium text-black dark:text-white">Customer Retention</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Loyalty programs & CRM</p>
          </div>
          <div className="space-y-2">
            <Zap className="w-8 h-8 text-[#0b66c2] mx-auto" />
            <h4 className="font-medium text-black dark:text-white">Automation</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Marketing & sales automation</p>
          </div>
          <div className="space-y-2">
            <TrendingUp className="w-8 h-8 text-[#0b66c2] mx-auto" />
            <h4 className="font-medium text-black dark:text-white">Growth Hacking</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Rapid scaling techniques</p>
          </div>
        </div>
      </div>
    </section>
  )
}
