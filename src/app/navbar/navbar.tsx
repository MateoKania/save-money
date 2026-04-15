import Link from 'next/link'

import { AppTitle, ExitButton } from './components/components'

export function Navbar() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col px-4 pt-5 sm:px-6">
      <header className="sticky top-4 z-20 flex w-full items-center justify-between rounded-2xl border border-color3/15 bg-color5/85 px-5 py-3 shadow-[0_10px_30px_-18px_rgba(18,25,41,0.55)] backdrop-blur">
        <div className="flex items-center gap-2">
          <AppTitle />
        </div>
        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/login"
            className="rounded-xl border border-color3/20 bg-white/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-color3 transition hover:-translate-y-0.5 hover:border-color1 hover:text-color1 sm:text-sm"
          >
            Login
          </Link>
          <Link
            href="/registro"
            className="rounded-xl border border-color3/20 bg-white/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-color3 transition hover:-translate-y-0.5 hover:border-color1 hover:text-color1 sm:text-sm"
          >
            Registro
          </Link>
          <ExitButton />
        </nav>
      </header>
    </div>
  )
}
