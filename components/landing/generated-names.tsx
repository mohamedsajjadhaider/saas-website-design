'use client'

import { useState } from 'react'
import { Bookmark, Check, Copy, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

const generated = [
  { name: 'Lumavault', tagline: 'Secure ideas, brilliantly stored.' },
  { name: 'Nuvora', tagline: 'The new wave of everyday tech.' },
  { name: 'Brightloop', tagline: 'Momentum for modern teams.' },
  { name: 'Verdana Labs', tagline: 'Where green ideas grow fast.' },
  { name: 'Pulseport', tagline: 'Your data, in perfect rhythm.' },
  { name: 'Kindred AI', tagline: 'Smart tools that feel human.' },
]

export function GeneratedNames() {
  const [copied, setCopied] = useState<number | null>(null)
  const [liked, setLiked] = useState<number[]>([])
  const [saved, setSaved] = useState<number[]>([])

  const copy = async (i: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(i)
      setTimeout(() => setCopied(null), 1500)
    } catch {
      setCopied(i)
      setTimeout(() => setCopied(null), 1500)
    }
  }

  const toggle = (
    i: number,
    list: number[],
    set: (v: number[]) => void,
  ) => {
    set(list.includes(i) ? list.filter((x) => x !== i) : [...list, i])
  }

  return (
    <section
      id="results"
      className="relative isolate overflow-hidden px-5 py-24 lg:px-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/4 -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(10,182,188,0.18),transparent_70%)] blur-2xl"
      />

      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-[#F6F6F6] sm:text-4xl">
            Fresh names, ready to brand
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-[#F6F6F6]/60">
            Every result comes with a matching tagline. Copy, like, or save the
            ones you love.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {generated.map((item, i) => (
            <Reveal key={item.name} variant="scale" delay={(i % 3) * 90}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#0AB6BC]/40 hover:shadow-[0_0_30px_rgba(10,182,188,0.18)]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(10,182,188,0.25),transparent_70%)] opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                />
                <h3 className="text-xl font-semibold text-[#F6F6F6]">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F6F6F6]/55">
                  {item.tagline}
                </p>

                <div className="mt-6 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copy(i, `${item.name} — ${item.tagline}`)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-[#F6F6F6]/80 transition-colors hover:border-[#0AB6BC]/50 hover:text-[#0AB6BC]"
                  >
                    {copied === i ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copied === i ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggle(i, liked, setLiked)}
                    aria-pressed={liked.includes(i)}
                    aria-label="Like name"
                    className={cn(
                      'inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:border-[#0AB6BC]/50',
                      liked.includes(i)
                        ? 'text-[#0AB6BC]'
                        : 'text-[#F6F6F6]/60',
                    )}
                  >
                    <Heart
                      className={cn(
                        'h-4 w-4',
                        liked.includes(i) && 'fill-[#0AB6BC]',
                      )}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggle(i, saved, setSaved)}
                    aria-pressed={saved.includes(i)}
                    aria-label="Save name"
                    className={cn(
                      'inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:border-[#0AB6BC]/50',
                      saved.includes(i)
                        ? 'text-[#0AB6BC]'
                        : 'text-[#F6F6F6]/60',
                    )}
                  >
                    <Bookmark
                      className={cn(
                        'h-4 w-4',
                        saved.includes(i) && 'fill-[#0AB6BC]',
                      )}
                    />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
