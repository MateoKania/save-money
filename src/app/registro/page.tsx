import Link from 'next/link'

import { Navbar } from '../navbar/navbar'

export default function RegisterPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="px-4 pb-10 sm:px-6">
        <section className="mx-auto mt-6 w-full max-w-xl rounded-3xl border border-color3/15 bg-color5/85 p-6 shadow-[0_18px_35px_-24px_rgba(18,25,41,0.55)] backdrop-blur sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-color4">
            Nuevo usuario
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-color3">
            Crear registro
          </h1>
          <p className="mt-2 text-sm text-color4">
            Sin registro, los datos no se guardaran. Puedes estar en la pagina y
            probarla; despues la conectamos con Supabase.
          </p>

          <form className="mt-6 space-y-3">
            <label className="block text-sm font-medium text-color3">
              Nombre
              <input
                type="text"
                placeholder="Tu nombre"
                className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
              />
            </label>
            <label className="block text-sm font-medium text-color3">
              Email
              <input
                type="email"
                placeholder="tu@email.com"
                className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
              />
            </label>
            <label className="block text-sm font-medium text-color3">
              Contraseña
              <input
                type="password"
                placeholder="********"
                className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
              />
            </label>
            <button
              type="button"
              className="mt-2 w-full rounded-xl bg-color3 px-5 py-2.5 text-sm font-semibold text-color5 transition hover:-translate-y-0.5 hover:bg-color1 hover:text-color3"
            >
              Crear cuenta
            </button>
          </form>

          <p className="mt-5 text-sm text-color4">
            ¿Ya tienes cuenta?{' '}
            <Link href="/login" className="font-semibold text-color3 hover:text-color1">
              Ir a login
            </Link>
          </p>
        </section>
      </main>
    </div>
  )
}
