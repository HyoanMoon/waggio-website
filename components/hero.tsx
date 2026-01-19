import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm text-muted-foreground">Building the future of payroll automation</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight text-balance">
            Payroll Automation
            <br />
            <span className="text-muted-foreground">for Growing Teams</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Eliminate repetitive, error-prone payroll tasks. Upload, validate, process, and report—all automated, all reliable.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-12 px-8 text-base" asChild>
              <a href="#contact">
                Join the Waitlist
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8 text-base bg-transparent" asChild>
              <a href="#about">
                Learn More
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-16 md:mt-24 relative">
          <div className="bg-card rounded-2xl border border-border shadow-xl overflow-hidden">
            <div className="bg-secondary/50 px-4 py-3 border-b border-border flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/50" />
                <div className="w-3 h-3 rounded-full bg-chart-4/50" />
                <div className="w-3 h-3 rounded-full bg-accent/50" />
              </div>
              <span className="text-xs text-muted-foreground ml-2">Waggio Dashboard</span>
            </div>
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-secondary/30 rounded-xl p-6">
                  <div className="text-sm text-muted-foreground mb-2">This Month</div>
                  <div className="text-3xl font-bold text-foreground">$247,892</div>
                  <div className="text-sm text-accent mt-1">Payroll Processed</div>
                </div>
                <div className="bg-secondary/30 rounded-xl p-6">
                  <div className="text-sm text-muted-foreground mb-2">Active Employees</div>
                  <div className="text-3xl font-bold text-foreground">1,284</div>
                  <div className="text-sm text-accent mt-1">Across 12 departments</div>
                </div>
                <div className="bg-secondary/30 rounded-xl p-6">
                  <div className="text-sm text-muted-foreground mb-2">Time Saved</div>
                  <div className="text-3xl font-bold text-foreground">32 hrs</div>
                  <div className="text-sm text-accent mt-1">This pay period</div>
                </div>
              </div>
              <div className="mt-6 bg-secondary/30 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-foreground">Recent Activity</span>
                  <span className="text-xs text-muted-foreground">Last 24 hours</span>
                </div>
                <div className="space-y-3">
                  {[
                    { action: "Payroll data validated", time: "2 min ago", status: "success" },
                    { action: "Tax calculations completed", time: "15 min ago", status: "success" },
                    { action: "Exception flagged - Overtime review", time: "1 hr ago", status: "warning" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${item.status === "success" ? "bg-accent" : "bg-chart-4"}`} />
                        <span className="text-sm text-foreground">{item.action}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
