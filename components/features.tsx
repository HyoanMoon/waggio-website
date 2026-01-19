import { Upload, CheckCircle, Bell, Calendar, BarChart3, Shield } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Upload,
      title: "Smart Data Ingestion",
      description: "Upload payroll data in any format. Our system automatically parses, validates, and structures the information for processing.",
    },
    {
      icon: CheckCircle,
      title: "Automated Validation",
      description: "Catch errors before they become problems. Intelligent validation rules ensure accuracy across all payroll calculations.",
    },
    {
      icon: Bell,
      title: "Intelligent Alerts",
      description: "Key payroll events and exceptions trigger automated notifications, reducing manual follow-ups and missed deadlines.",
    },
    {
      icon: Calendar,
      title: "Scheduled Processing",
      description: "Recurring monthly payroll tasks are scheduled and executed automatically, ensuring consistency and reliability.",
    },
    {
      icon: BarChart3,
      title: "Real-time Dashboard",
      description: "View structured results through a web-based dashboard with comprehensive reporting and analytics.",
    },
    {
      icon: Shield,
      title: "Compliance Ready",
      description: "Built-in compliance features keep you aligned with regulations, with automatic updates as rules change.",
    },
  ]

  return (
    <section id="features" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
            Everything you need to automate payroll
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            From data upload to final reporting, our platform handles every step of your payroll workflow automatically.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-card rounded-2xl border border-border p-8 hover:border-accent/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
