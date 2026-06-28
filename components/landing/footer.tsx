import { Heart, Sparkles } from 'lucide-react'

const links = [
  { label: 'About', href: '#' },
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 px-5 py-14 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[260px] w-[760px] -translate-x-1/2 translate-y-1/3 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(10,182,188,0.18),transparent_65%)] blur-2xl"
      />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
        <a href="#home" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0AB6BC] to-[#045C43] shadow-[0_0_20px_rgba(10,182,188,0.45)]">
            <Sparkles className="h-5 w-5 text-white" />
          </span>
          <span className="text-lg font-semibold tracking-tight text-[#F6F6F6]">
            NameForge
          </span>
        </a>

        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-[#F6F6F6]/60 transition-colors hover:text-[#0AB6BC]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div
        aria-hidden
        className="mx-auto mt-10 h-px max-w-7xl bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <p className="mt-8 flex items-center justify-center gap-1.5 text-center text-sm text-[#F6F6F6]/45">
        Built with
        <Heart className="h-4 w-4 fill-[#0AB6BC] text-[#0AB6BC]" />
        by MiladiCode · © {new Date().getFullYear()} NameForge
      </p>
    </footer>
  )
}
