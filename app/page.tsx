import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { About } from "@/components/about"
import { Features } from "@/components/features"
import { HowItWorks } from "@/components/how-it-works"
import { Team } from "@/components/team"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"
import { ArrowUp } from "lucide-react"

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Stats />
      <About />
      <Features />
      <HowItWorks />
      <Team />
      <CTA />
      <Footer />
      <a
        href="#top"
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <ArrowUp className="h-5 w-5" />
      </a>
    </main>
  )
}
