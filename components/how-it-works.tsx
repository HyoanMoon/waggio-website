export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Upload Your Data",
      description: "Simply upload your payroll data in CSV, Excel, or connect directly to your HRIS. Our system handles the rest.",
    },
    {
      number: "02",
      title: "Automatic Processing",
      description: "Data is validated, calculations are performed, and exceptions are flagged—all without manual intervention.",
    },
    {
      number: "03",
      title: "Review & Approve",
      description: "Review processed payroll in your dashboard, address any flagged exceptions, and approve with confidence.",
    },
    {
      number: "04",
      title: "Automated Execution",
      description: "Once approved, payments are scheduled and reports are generated automatically. You're done.",
    },
  ]

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
            How Waggio works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Get started in minutes, not months. Our streamlined process makes payroll automation simple.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              <div className="text-6xl font-bold text-border mb-4">{step.number}</div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-border -translate-x-1/2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
