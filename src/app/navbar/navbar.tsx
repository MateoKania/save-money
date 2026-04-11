import { ButtonExit, TituloWeb } from './components/components'

export function Navbar() {
  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-10 mt-3 flex w-full items-center justify-between bg-white px-6">
        <TituloWeb text="Save Money" />
        <nav className="flex items-center gap-4">
          <h1 className="text-lg font-semibold text-black">Usuario</h1>
          <ButtonExit text="Salir" />
        </nav>
      </header>
      <hr className="border-b border-gray-200 mt-3" />
    </div>
  )
}
