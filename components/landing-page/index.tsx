import Header from "./header"
import Hero from "./hero"
import About from "./about"
import Skills from "./skills"
import Projects from "./projects"
import Services from "./services"
import Faq from "./faq"
import CallToAction from "./call-to-action"
import Footer from "./footer"
import ContactFormButton from "./contact-form-button"
import StartProject from "./start-project"
import type { LandingPageProps } from "./types"

// Export individual components for flexible usage
export { Header, Hero, About, Skills, Projects, Services, Faq, CallToAction, Footer, ContactFormButton, StartProject }

// Main component that combines all sections
export default function LandingPage({ showHeader = true, showFooter = true }: LandingPageProps) {
  return (
    <main className="min-h-screen bg-white dark:bg-[#111111] relative">
      {/* Noise texture overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.02] dark:opacity-[0.03] z-0"
        style={{
          backgroundImage: "url('/noise-texture.png')",
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px'
        }}
      />
      {showHeader && <Header />}
      <div className="container pt-4 relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Faq />
        <CallToAction />
      </div>
      {showFooter && <Footer />}
    </main>
  )
}
