import { About } from "@/components/sections/About"
import { Clients } from "@/components/sections/Clients"
import { ContactFooter } from "@/components/sections/ContactFooter"
import { Hero } from "@/components/sections/Hero"
import { HrCompliances } from "@/components/sections/HrCompliances"
import { Navbar } from "@/components/sections/Navbar"
import { Pricing } from "@/components/sections/Pricing"
import { Process } from "@/components/sections/Process"
import { Services } from "@/components/sections/Services"
import { Work } from "@/components/sections/Work"

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Clients />
        <Process />
        <Services />
        <About />
        <Work />
        <Pricing />
        <HrCompliances />
      </main>

      <ContactFooter />
    </div>
  )
}
