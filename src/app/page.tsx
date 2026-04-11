import { Navbar } from './navbar/navbar'
import { Dashboard } from './dashboard/page'

export default function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <Dashboard />
      </main>
    </div>
  )
}
