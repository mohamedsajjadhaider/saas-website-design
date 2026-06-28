import { Pencil, Save, Wand2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const steps = [
  {
    icon: Pencil,
    label: 'Describe',
    title: 'Describe your idea',
    desc: 'Tell us what you are building in a sentence — industry, vibe, audience.',
  },
  {
    icon: Wand2,
    label: 'Generate',
    title: 'Generate names',
    desc: 'AI crafts dozens of brandable names with matching taglines instantly.',
  },
  {
    icon: Save,
    label: 'Save',
    title: 'Save your favorites',
    desc: 'Like, copy, and save the winners — then check domains and socials.',
  },
]

export function HowItWorks() {
  return (
    <section className="relative isolate overflow-hidden px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#F6F6F6] sm:text-4xl">
            How it works
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-[#F6F6F6]/60">
            Three simple steps from blank page to brand identity.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.label} delay={i * 110}>
              <div className="group relative h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm transition-all duration-300 hover:border-[#0AB6BC]/40">
                <span className="absolute right-6 top-6 text-5xl font-bold text-white/5">
                  0{i + 1}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0AB6BC] to-[#045C43] text-white shadow-[0_0_20px_rgba(10,182,188,0.35)]">
                  <step.icon className="h-6 w-6" />
                </span>
                <p className="mt-5 text-xs font-medium uppercase tracking-wider text-[#0AB6BC]">
                  {step.label}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[#F6F6F6]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F6F6F6]/55">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
