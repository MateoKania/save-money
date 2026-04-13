import { Navbar } from './navbar/navbar'
import { Dashboard } from './dashboard/page'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Dashboard />
      </main>
    </div>
  )
}
