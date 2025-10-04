"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, ChevronDown } from "lucide-react"
import ThemeToggle from "./theme-toggle"
import { useTheme } from "next-themes"
import MobileMenu from "./mobile-menu"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false)
  const { resolvedTheme } = useTheme()
  const pathname = usePathname()
  const logoSrc = resolvedTheme === "light" ? "/logo-light.png" : "/logo-dark-text.png"
  const router = useRouter()

  // Ensure component is mounted before rendering theme-dependent elements
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      // Update header background when scrolled
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)

    // Initial check in case page is loaded scrolled down
    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  // Handle logo click with theme preservation
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault()

    // Use router.push instead of Link's default behavior
    router.push("/")
  }

  
  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          isScrolled ? "bg-white/90 dark:bg-[#0f172a]/90 backdrop-blur-sm shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center" onClick={handleLogoClick}>
              {/* Use a div with the same dimensions during SSR to prevent layout shift */}
              {mounted ? (
                <div className="flex items-center space-x-2">
                  <span className="text-xl font-semibold text-black dark:text-white">
                    <img src={logoSrc} alt="Logo" className="h-16" />
                  </span>
                </div>
              ) : (
                <div className="h-12 w-[200px]" />
              )}
            </Link>

            <div className="flex items-center space-x-4">
              {/* Desktop Navigation */}
              <nav className="hidden md:block">
                <ul className="flex space-x-6">
                  <li>
                    <Link
                      href="#about"
                      className={`transition-colors text-black dark:text-white hover:text-[#0b66c2] dark:hover:text-[#0b66c2]`}
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#skills"
                      className={`transition-colors text-black dark:text-white hover:text-[#0b66c2] dark:hover:text-[#0b66c2]`}
                    >
                      Skills
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#services"
                      className={`transition-colors text-black dark:text-white hover:text-[#0b66c2] dark:hover:text-[#0b66c2]`}
                    >
                      Services
                    </Link>
                  </li>
                  <li
                    className="relative"
                    onMouseEnter={() => setProjectsDropdownOpen(true)}
                    onMouseLeave={() => setProjectsDropdownOpen(false)}
                  >
                    <button className="flex items-center space-x-1 transition-colors text-black dark:text-white hover:text-[#0b66c2] dark:hover:text-[#0b66c2]">
                      <span>Projects</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    {projectsDropdownOpen && (
                      <div className="absolute top-full left-0 mt-2 w-64 bg-white/95 dark:bg-[#1e293b]/95 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 grid grid-cols-2 gap-3">
                        <Link
                          href="#shopify"
                          className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">S</span>
                          </div>
                          <span className="text-sm">Shopify</span>
                        </Link>
                        <Link
                          href="#wordpress"
                          className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">W</span>
                          </div>
                          <span className="text-sm">WordPress</span>
                        </Link>
                        <Link
                          href="#nextjs"
                          className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">N</span>
                          </div>
                          <span className="text-sm">Next.js</span>
                        </Link>
                        <Link
                          href="#python"
                          className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="w-6 h-6 bg-yellow-500 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">P</span>
                          </div>
                          <span className="text-sm">Python</span>
                        </Link>
                        <Link
                          href="#react"
                          className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="w-6 h-6 bg-cyan-500 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">R</span>
                          </div>
                          <span className="text-sm">React</span>
                        </Link>
                        <Link
                          href="#flutter"
                          className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="w-6 h-6 bg-blue-400 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">F</span>
                          </div>
                          <span className="text-sm">Flutter</span>
                        </Link>
                        <Link
                          href="#figma"
                          className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="w-6 h-6 bg-purple-500 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">F</span>
                          </div>
                          <span className="text-sm">Figma</span>
                        </Link>
                        <Link
                          href="#canva"
                          className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="w-6 h-6 bg-indigo-500 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">C</span>
                          </div>
                          <span className="text-sm">Canva</span>
                        </Link>
                        <Link
                          href="#wix"
                          className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">W</span>
                          </div>
                          <span className="text-sm">Wix</span>
                        </Link>
                      </div>
                    )}
                  </li>
                  <li>
                    <Link
                      href="#case-studies"
                      className={`transition-colors text-black dark:text-white hover:text-[#0b66c2] dark:hover:text-[#0b66c2]`}
                    >
                      Case Studies
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#testimonials"
                      className={`transition-colors text-black dark:text-white hover:text-[#0b66c2] dark:hover:text-[#0b66c2]`}
                    >
                      Testimonials
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#contact"
                      className={`transition-colors text-black dark:text-white hover:text-[#0b66c2] dark:hover:text-[#0b66c2]`}
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </nav>

              <ThemeToggle />

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 rounded-md bg-transparent hover:bg-gray-200/50 dark:hover:bg-gray-800/20 md:hidden"
                aria-label="Toggle menu"
              >
                <Menu className="h-6 w-6 text-black dark:text-white" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  )
}
