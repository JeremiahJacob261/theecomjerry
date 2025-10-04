"use client"

import Link from "next/link"
import { useTheme } from "next-themes"
import { useState, useEffect } from "react"
import { Youtube, MessageCircle, Facebook, Instagram, Linkedin, Send, Twitter, ExternalLink } from "lucide-react"

export default function Footer() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Ensure component is mounted before rendering theme-dependent elements
  useEffect(() => {
    setMounted(true)
  }, [])

  // Determine which logo to show based on theme
  const logoSrc = mounted && resolvedTheme === "dark" ? "/logo-light.png" : "/logo-dark.png"

  const socialLinks = [
    { name: "YouTube", icon: Youtube, url: "https://youtube.com/@theEcomjerry", color: "hover:text-red-500" },
    { name: "WhatsApp", icon: MessageCircle, url: "https://wa.me/your-number", color: "hover:text-green-500" },
    { name: "Facebook", icon: Facebook, url: "https://facebook.com/theEcomjerry", color: "hover:text-blue-600" },
    { name: "Instagram", icon: Instagram, url: "https://instagram.com/theEcomjerry", color: "hover:text-pink-500" },
    { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/in/theEcomjerry", color: "hover:text-[#0b66c2]" },
    { name: "Twitter", icon: Twitter, url: "https://twitter.com/theEcomjerry", color: "hover:text-blue-400" },
    { name: "Telegram", icon: Send, url: "https://t.me/theEcomjerry", color: "hover:text-blue-500" },
    { name: "Fiverr", icon: ExternalLink, url: "https://fiverr.com/theEcomjerry", color: "hover:text-green-600" },
  ]

  return (
    <footer className="bg-gray-50 dark:bg-[#0f172a] border-t border-gray-200 dark:border-gray-800">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
            
              <span className="text-xl font-semibold text-black dark:text-white">
                <img src="/logo-light-text.png" className="h-12"/></span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
              Digital Marketing & eCom Mentor. Growth Partner for Startups & Brands. Helping brands grow smarter online.
              Let's connect and build your eCommerce success story.
            </p>

            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p>📧 hello@theEcomjerry.com</p>
              <p>📱 Available for consultations worldwide</p>
              <p>🚀 Scaling eCommerce brands since 2020</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-black dark:text-white mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <Link href="#services" className="hover:text-[#0b66c2] transition-colors">
                  eCommerce Strategy
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#0b66c2] transition-colors">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#0b66c2] transition-colors">
                  Performance Analytics
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#0b66c2] transition-colors">
                  Paid Advertising
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#0b66c2] transition-colors">
                  Brand Growth
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#0b66c2] transition-colors">
                  Mobile Commerce
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-black dark:text-white mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <Link href="#case-studies" className="hover:text-[#0b66c2] transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="#testimonials" className="hover:text-[#0b66c2] transition-colors">
                  Client Success Stories
                </Link>
              </li>
              <li>
                <Link href="#blog" className="hover:text-[#0b66c2] transition-colors">
                  eCommerce Blog
                </Link>
              </li>
              <li>
                <Link href="#tools" className="hover:text-[#0b66c2] transition-colors">
                  Free Tools
                </Link>
              </li>
              <li>
                <Link href="#webinars" className="hover:text-[#0b66c2] transition-colors">
                  Webinars
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-[#0b66c2] transition-colors">
                  Book Consultation
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h4 className="font-medium text-black dark:text-white mb-2">Connect with theEcomjerry</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-gray-600 dark:text-gray-400 ${social.color} transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800`}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                © {new Date().getFullYear()} theEcomjerry. All rights reserved.
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Built with ❤️ for eCommerce success</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
