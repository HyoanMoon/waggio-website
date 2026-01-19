import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { About } from "@/components/about"
import { Features } from "@/components/features"
import { HowItWorks } from "@/components/how-it-works"
import { Team } from "@/components/team"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Stats />
      <About />
      <Features />
      <HowItWorks />
      <Team />
      <CTA />
      <Footer />
    </main>
  )
}
