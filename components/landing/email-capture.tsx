'use client'

import { useState } from 'react'
import { ArrowRight, Check, Mail } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function EmailCapture() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden px-5 py-28 lg:px-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[700px] -translate-x-1/2 -translate-y-1/2 animate-pulse-glow rounded-full bg-[radial-gradient(ellipse_at_center,rgba(10,182,188,0.22),transparent_60%)] blur-2xl"
      />

      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#F6F6F6] sm:text-4xl">
            Want even more creative names?
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-4 text-pretty leading-relaxed text-[#F6F6F6]/60">
            Get 20+ extra name ideas in your inbox.
          </p>
        </Reveal>

        <Reveal variant="scale" delay={180}>
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-9 flex max-w-md flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl sm:flex-row sm:items-center sm:rounded-full sm:p-2"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <Mail className="h-5 w-5 shrink-0 text-[#0AB6BC]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent py-3 text-sm text-[#F6F6F6] placeholder:text-[#F6F6F6]/40 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] px-6 py-3 text-sm font-medium text-white shadow-[0_0_20px_rgba(10,182,188,0.4)] transition-all hover:shadow-[0_0_34px_rgba(10,182,188,0.7)]"
            >
              {submitted ? (
                <>
                  <Check className="h-4 w-4" /> Sent
                </>
              ) : (
                <>
                  Get Ideas
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>
        </Reveal>
        <Reveal delay={260}>
          <p className="mt-4 text-xs text-[#F6F6F6]/40">
            No spam. Unsubscribe anytime.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
