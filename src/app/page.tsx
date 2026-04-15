import { Navbar } from './navbar/navbar'
import { Dashboard } from './dashboard/page'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="px-4 pb-6 sm:px-6">
        <div className="mx-auto mb-4 mt-4 w-full max-w-5xl rounded-2xl border border-color1/40 bg-color1/15 px-4 py-3 text-sm text-color3 shadow-[0_10px_24px_-20px_rgba(18,25,41,0.6)]">
          Sin registro, los datos no se guardaran. Puedes entrar y probar la app
          igualmente; luego la conectamos con Supabase.
        </div>
        <Dashboard />
      </main>
    </div>
  )
}
