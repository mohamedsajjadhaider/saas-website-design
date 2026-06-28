import { AtSign, Check, Globe, ImageIcon, Hash, X } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const domains = [
  { name: 'nameforge.com', available: true },
  { name: 'nameforge.io', available: true },
  { name: 'nameforge.co', available: false },
  { name: 'getnameforge.com', available: true },
]

const socials = [
  { label: '@nameforge', icon: AtSign, available: true },
  { label: '#nameforge', icon: Hash, available: false },
  { label: '@nameforge', icon: AtSign, available: true },
]

export function BrandTools() {
  return (
    <section
      id="features"
      className="relative isolate overflow-hidden border-y border-white/5 bg-[#021B23]/30 px-5 py-24 lg:px-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/3 top-0 -z-10 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(4,92,67,0.4),transparent_65%)] blur-2xl"
      />

      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#F6F6F6] sm:text-4xl">
            Built-in brand tools
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-[#F6F6F6]/60">
            Instantly check domain and social availability, then generate a
            matching logo — all in one place.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Domains */}
          <Reveal variant="scale">
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0AB6BC]/20 to-[#045C43]/20 text-[#0AB6BC]">
                  <Globe className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-[#F6F6F6]">
                  Domain availability
                </h3>
              </div>
              <ul className="mt-6 space-y-px">
                {domains.map((d, i) => (
                  <li key={d.name}>
                    {i > 0 && (
                      <div
                        aria-hidden
                        className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      />
                    )}
                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm text-[#F6F6F6]/80">
                        {d.name}
                      </span>
                      {d.available ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0AB6BC]/10 px-3 py-1 text-xs font-medium text-[#0AB6BC]">
                          <Check className="h-3 w-3" /> Available
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-[#F6F6F6]/40">
                          <X className="h-3 w-3" /> Taken
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Social + logo */}
          <Reveal variant="scale" delay={120}>
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0AB6BC]/20 to-[#045C43]/20 text-[#0AB6BC]">
                  <AtSign className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-[#F6F6F6]">
                  Social handles
                </h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {socials.map((s, i) => (
                  <div
                    key={i}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2"
                  >
                    <s.icon className="h-4 w-4 text-[#F6F6F6]/70" />
                    <span className="text-sm text-[#F6F6F6]/80">{s.label}</span>
                    <span
                      className={
                        s.available
                          ? 'h-2 w-2 rounded-full bg-[#0AB6BC]'
                          : 'h-2 w-2 rounded-full bg-[#F6F6F6]/20'
                      }
                      aria-hidden
                    />
                  </div>
                ))}
              </div>

              <div
                aria-hidden
                className="my-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
              />

              <div className="mt-auto flex items-center justify-between gap-4">
                <p className="text-sm text-[#F6F6F6]/55">
                  Turn your name into a polished logo in one click.
                </p>
                <button
                  type="button"
                  className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_20px_rgba(10,182,188,0.35)] transition-all hover:shadow-[0_0_30px_rgba(10,182,188,0.6)]"
                >
                  <ImageIcon className="h-4 w-4" />
                  Generate Logo
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
