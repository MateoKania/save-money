import { Navbar } from './navbar/navbar'
import { Dashboard } from './dashboard/page'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="px-4 pb-6 sm:px-6">
        <Dashboard />
      </main>
    </div>
  )
}
