import { AppTitle, ExitButton } from './components/components'

export function Navbar() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col px-4 pt-5 sm:px-6">
      <header className="sticky top-4 z-20 flex w-full items-center justify-between rounded-2xl border border-color3/15 bg-color5/85 px-5 py-3 shadow-[0_10px_30px_-18px_rgba(18,25,41,0.55)] backdrop-blur">
        <div className="flex items-center gap-2">
          <AppTitle />
        </div>
        <nav className="flex items-center gap-4">
          <h1 className="text-sm font-semibold uppercase tracking-[0.08em] text-color4">
            Usuario
          </h1>
          <ExitButton />
        </nav>
      </header>
    </div>
  )
}
