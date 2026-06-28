'use client'

import { useRef } from 'react'
import { Rocket, ShoppingBag, Smartphone, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const cases = [
  {
    icon: Rocket,
    title: 'Startups',
    desc: 'Stand out from day one with a name investors remember.',
  },
  {
    icon: Sparkles,
    title: 'Creators',
    desc: 'Brand your channel, newsletter, or personal project.',
  },
  {
    icon: ShoppingBag,
    title: 'eCommerce',
    desc: 'Catchy store and product names that convert browsers.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    desc: 'App store-ready names with taglines that drive installs.',
  },
]

function TiltCard({
  children,
}: {
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`
  }

  const reset = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-200 ease-out will-change-transform hover:border-[#0AB6BC]/40 hover:shadow-[0_0_30px_rgba(10,182,188,0.18)]"
    >
      {children}
    </div>
  )
}

export function UseCases() {
  return (
    <section className="relative isolate overflow-hidden border-y border-white/5 bg-[#021B23]/30 px-5 py-24 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute right-1/4 top-10 -z-10 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(10,182,188,0.16),transparent_70%)] blur-2xl"
      />
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#F6F6F6] sm:text-4xl">
            Made for every kind of builder
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-[#F6F6F6]/60">
            Whatever you are launching, NameForge has a name for it.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cases.map((c, i) => (
            <Reveal key={c.title} variant="scale" delay={(i % 4) * 80}>
              <TiltCard>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0AB6BC]/20 to-[#045C43]/20 text-[#0AB6BC] transition-colors group-hover:from-[#0AB6BC] group-hover:to-[#045C43] group-hover:text-white">
                  <c.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[#F6F6F6]">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F6F6F6]/55">
                  {c.desc}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
