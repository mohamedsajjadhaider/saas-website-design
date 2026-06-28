'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Sparkles, Wand2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const examples = [
  'Try: AI Fitness App',
  'Try: Sustainable Coffee Brand',
  'Try: Fintech for Freelancers',
  'Try: Indie Game Studio',
  'Try: Plant-based Snack Box',
]

export function Hero() {
  const [placeholder, setPlaceholder] = useState(examples[0])
  const [value, setValue] = useState('')

  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      i = (i + 1) % examples.length
      setPlaceholder(examples[i])
    }, 2600)
    return () => clearInterval(id)
  }, [])

  const handleGenerate = () => {
    document
      .getElementById('results')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden px-5 pb-24 pt-36 lg:px-8 lg:pt-44"
    >
      {/* Spotlight gradients */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[600px] w-[900px] -translate-x-1/2 animate-pulse-glow rounded-full bg-[radial-gradient(ellipse_at_center,rgba(10,182,188,0.28),transparent_60%)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-40 -z-10 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(4,92,67,0.35),transparent_70%)] blur-2xl"
      />

      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#0AB6BC] backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            Powered by next-gen naming AI
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-[#F6F6F6] sm:text-6xl lg:text-7xl">
            Name Your Startup in{' '}
            <span className="bg-gradient-to-r from-[#0AB6BC] to-[#3be6a8] bg-clip-text text-transparent">
              Seconds
            </span>{' '}
            with AI
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-[#F6F6F6]/65">
            Generate catchy, brandable names + taglines instantly. Describe your
            idea and let NameForge craft the perfect identity.
          </p>
        </Reveal>

        <Reveal variant="scale" delay={240}>
          <div
            id="hero-input"
            className="mx-auto mt-10 flex max-w-xl flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 shadow-[0_0_40px_rgba(10,182,188,0.12)] backdrop-blur-xl sm:flex-row sm:items-center sm:rounded-full sm:p-2"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <Wand2 className="hidden h-5 w-5 shrink-0 text-[#0AB6BC] sm:block" />
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={`Describe your startup or product…  ${placeholder}`}
                className="w-full bg-transparent py-3 text-sm text-[#F6F6F6] placeholder:text-[#F6F6F6]/40 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={handleGenerate}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] px-6 py-3 text-sm font-medium text-white shadow-[0_0_20px_rgba(10,182,188,0.4)] transition-all hover:shadow-[0_0_34px_rgba(10,182,188,0.7)]"
            >
              Generate Name
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <p className="mt-5 text-xs text-[#F6F6F6]/40">
            No credit card required · 5 free generations daily
          </p>
        </Reveal>
      </div>
    </section>
  )
}
