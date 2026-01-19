import { Linkedin, Twitter } from "lucide-react"

export function Team() {
  const team = [
    {
      name: "Alex Chen",
      role: "Co-Founder & CEO",
      bio: "Former payroll operations lead with 8+ years helping companies scale their HR processes. Passionate about automation and operational efficiency.",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Jordan Rivera",
      role: "Co-Founder & CTO",
      bio: "Full-stack engineer and automation specialist. Previously built workflow tools at a leading fintech company. Loves solving complex data problems.",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Sam Patel",
      role: "Head of Product",
      bio: "Product leader with experience in B2B SaaS. Focused on building intuitive solutions that solve real customer pain points.",
      linkedin: "#",
      twitter: "#",
    },
  ]

  return (
    <section id="team" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium text-accent uppercase tracking-wider">The Team</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground text-balance">
            Meet the people building Waggio
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            We are a small team of operators and engineers who have experienced the pain of manual payroll firsthand. Now we are building the solution we wish we had.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <div
              key={i}
              className="bg-card rounded-2xl border border-border p-8 text-center hover:border-accent/50 transition-colors"
            >
              <div className="w-24 h-24 rounded-full bg-secondary mx-auto mb-6 flex items-center justify-center">
                <span className="text-3xl font-bold text-accent">
                  {member.name.split(" ").map(n => n[0]).join("")}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
              <p className="text-accent text-sm font-medium mt-1">{member.role}</p>
              <p className="text-muted-foreground mt-4 leading-relaxed">{member.bio}</p>
              <div className="flex items-center justify-center gap-4 mt-6">
                <a
                  href={member.linkedin}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={`${member.name}'s LinkedIn`}
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={member.twitter}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={`${member.name}'s Twitter`}
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
