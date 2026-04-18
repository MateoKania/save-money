'use client'

import Link from 'next/link'

import { clearSupabaseSessionTokens } from '@/lib/supabase-auth'

export function ExitButton() {
  return (
    <Link
      href="/login"
      onClick={clearSupabaseSessionTokens}
      className="inline-flex items-center rounded-xl border border-color3/20 bg-color3 px-4 py-2 text-sm font-semibold text-color5 transition hover:-translate-y-0.5 hover:bg-color1 hover:text-color3"
    >
      Salir
    </Link>
  )
}

export function AppTitle() {
  return (
    <Link
      href="/"
      className="text-2xl font-black uppercase tracking-[0.12em] text-color3 transition hover:text-color1"
    >
      Save Money
    </Link>
  )
}
