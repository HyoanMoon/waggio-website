"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Check } from "lucide-react"

export function CTA() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary rounded-3xl p-8 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground text-balance">
            Be first in line when we launch
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Join our waitlist to get early access and help shape the future of payroll automation. We are building something special and want you to be part of it.
          </p>

          {submitted ? (
            <div className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-accent rounded-full">
              <Check className="w-5 h-5 text-accent-foreground" />
              <span className="text-accent-foreground font-medium">{"You're on the list! We'll reach out soon."}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 bg-primary-foreground text-foreground placeholder:text-muted-foreground border-0"
                required
              />
              <Button type="submit" size="lg" variant="secondary" className="h-12 px-6 whitespace-nowrap">
                Join Waitlist
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </form>
          )}

          <p className="mt-6 text-sm text-primary-foreground/60">
            Get early access and exclusive updates as we build.
          </p>
        </div>
      </div>
    </section>
  )
}
