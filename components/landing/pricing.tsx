import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

const tiers = [
  {
    name: 'Starter',
    price: '$0',
    period: '/mo',
    desc: 'For trying out the magic.',
    features: [
      '5 name generations / day',
      'Basic taglines',
      'Copy & save names',
      'Community support',
    ],
    featured: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/mo',
    desc: 'For founders ready to launch.',
    features: [
      'Unlimited generations',
      'Premium taglines',
      'Domain & social checks',
      'AI logo generation',
      'Priority support',
    ],
    featured: true,
  },
  {
    name: 'Team',
    price: '$49',
    period: '/mo',
    desc: 'For agencies & studios.',
    features: [
      'Everything in Pro',
      '5 team seats',
      'Brand kit exports',
      'Shared collections',
      'Dedicated support',
    ],
    featured: false,
  },
]

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative isolate overflow-hidden px-5 py-24 lg:px-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[460px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(10,182,188,0.14),transparent_65%)] blur-2xl"
      />
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#F6F6F6] sm:text-4xl">
            Simple, scalable pricing
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-[#F6F6F6]/60">
            Start free, upgrade when you are ready to brand seriously.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} variant="scale" delay={i * 110}>
              <div
                className={cn(
                  'group relative flex h-full flex-col rounded-2xl border p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1',
                  tier.featured
                    ? 'border-[#0AB6BC]/50 bg-gradient-to-b from-[#0AB6BC]/[0.08] to-transparent shadow-[0_0_40px_rgba(10,182,188,0.2)]'
                    : 'border-white/10 bg-white/[0.03] hover:border-[#0AB6BC]/30 hover:shadow-[0_0_30px_rgba(10,182,188,0.15)]',
                )}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] px-4 py-1 text-xs font-medium text-white shadow-[0_0_20px_rgba(10,182,188,0.5)]">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-[#F6F6F6]">
                  {tier.name}
                </h3>
                <p className="mt-1 text-sm text-[#F6F6F6]/55">{tier.desc}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold text-[#F6F6F6]">
                    {tier.price}
                  </span>
                  <span className="text-sm text-[#F6F6F6]/50">
                    {tier.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0AB6BC]/15 text-[#0AB6BC]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="text-sm text-[#F6F6F6]/75">{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={cn(
                    'mt-8 w-full rounded-full px-5 py-3 text-sm font-medium transition-all',
                    tier.featured
                      ? 'bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white shadow-[0_0_20px_rgba(10,182,188,0.4)] hover:shadow-[0_0_30px_rgba(10,182,188,0.7)]'
                      : 'border border-white/15 bg-white/5 text-[#F6F6F6] hover:border-[#0AB6BC]/50 hover:text-[#0AB6BC]',
                  )}
                >
                  Subscribe Now
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
