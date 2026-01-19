import { Target, Lightbulb, Users } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="text-sm font-medium text-accent uppercase tracking-wider">About Waggio</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground text-balance">
              We are building the future of payroll automation
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Waggio was founded with a simple belief: payroll should not be a time-consuming burden that pulls teams away from meaningful work. We saw companies spending countless hours on repetitive, error-prone payroll tasks and knew there had to be a better way.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Our platform automates the entire payroll workflow—from data ingestion to processing, alerts, and reporting. We are building technology that handles the complexity so your team can focus on what matters most: growing your business.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              As an early-stage startup, we are actively developing our product and partnering with forward-thinking companies who want to shape the future of payroll operations. Join us on this journey.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-background rounded-2xl border border-border p-6">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                Turn payroll from a time-consuming operational burden into a streamlined, automated system that allows teams to focus on higher-value work.
              </p>
            </div>

            <div className="bg-background rounded-2xl border border-border p-6">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                A world where growing businesses can scale their payroll operations without increasing headcount or complexity.
              </p>
            </div>

            <div className="bg-background rounded-2xl border border-border p-6">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Our Approach</h3>
              <p className="text-muted-foreground leading-relaxed">
                We partner closely with early customers to build a solution that truly solves real payroll challenges, not just theoretical ones.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
