export function Stats() {
  const stats = [
    { value: "95%", label: "target reduction in manual tasks" },
    { value: "40hrs", label: "projected savings per month" },
    { value: "99.9%", label: "accuracy goal" },
    { value: "3x", label: "faster processing target" },
  ]

  return (
    <section className="py-16 border-y border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8">
          Our mission: transform payroll into a streamlined, automated system
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
