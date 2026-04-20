'use client'

import { useEffect, useState } from 'react'

import Link from 'next/link'

import { AppTitle, ExitButton } from './components/components'

import {
  fetchSupabaseUserLabel,
  getStoredSupabaseAccessToken,
  getStoredSupabaseUserLabel,
  hydrateSupabaseOAuthSessionFromUrl,
  setStoredSupabaseUserLabel,
} from '@/lib/supabase-auth'

export function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const [userLabel, setUserLabel] = useState('Usuario')

  useEffect(() => {
    const syncAuthState = () => {
      hydrateSupabaseOAuthSessionFromUrl()

      const accessToken = getStoredSupabaseAccessToken()

      const storedLabel = getStoredSupabaseUserLabel()

      setIsLoggedIn(Boolean(accessToken))

      setUserLabel(storedLabel || 'Usuario')

      if (accessToken && (!storedLabel || storedLabel === 'Usuario')) {
        void fetchSupabaseUserLabel(accessToken).then((remoteLabel) => {
          if (!remoteLabel) {
            return
          }

          setUserLabel(remoteLabel)

          setStoredSupabaseUserLabel(remoteLabel)
        })
      }
    }

    syncAuthState()

    const handleStorage = (event: StorageEvent) => {
      if (!event.key || event.key.startsWith('supabase_')) {
        syncAuthState()
      }
    }

    const handleAuthChanged = () => {
      syncAuthState()
    }

    window.addEventListener('storage', handleStorage)

    window.addEventListener('supabase-auth-changed', handleAuthChanged)

    return () => {
      window.removeEventListener('storage', handleStorage)

      window.removeEventListener('supabase-auth-changed', handleAuthChanged)
    }
  }, [])

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col px-4 pt-5 sm:px-6">
      <header className="sticky top-4 z-20 flex w-full items-center justify-between rounded-2xl border border-color3/15 bg-color5/85 px-5 py-3 shadow-[0_10px_30px_-18px_rgba(18,25,41,0.55)] backdrop-blur">
        <div className="flex items-center gap-2">
          <AppTitle />
        </div>

        <nav className="flex items-center gap-2 sm:gap-3">
          {isLoggedIn ? (
            <>
              <p className="max-w-[150px] truncate rounded-xl border border-color3/15 bg-white/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-color4 sm:max-w-none sm:text-sm">
                {userLabel}
              </p>

              <ExitButton />
            </>
          ) : (
            <>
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
            </>
          )}
        </nav>
      </header>
    </div>
  )
}
