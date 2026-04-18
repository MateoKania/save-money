'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { Navbar } from '../navbar/navbar'
import {
  getSupabaseGoogleAuthUrl,
  saveSupabaseSessionTokens,
  signInWithSupabasePassword,
} from '@/lib/supabase-auth'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  function handleGoogleLogin() {
    try {
      setErrorMessage('')
      setIsGoogleSubmitting(true)
      const redirectTo = `${window.location.origin}/auth/callback`
      window.location.href = getSupabaseGoogleAuthUrl(redirectTo)
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'No se pudo iniciar sesión con Google.'

      setErrorMessage(message)
      setIsGoogleSubmitting(false)
    }
  }

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()
    const normalizedPassword = password.trim()

    if (!normalizedEmail || !normalizedPassword) {
      setErrorMessage('Introduce email y contraseña.')
      return
    }

    try {
      setIsSubmitting(true)
      setErrorMessage('')

      const session = await signInWithSupabasePassword(
        normalizedEmail,
        normalizedPassword
      )

      saveSupabaseSessionTokens(session, normalizedEmail.split('@')[0])

      router.push('/')
      router.refresh()
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo iniciar sesión.'

      setErrorMessage(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="px-4 pb-10 sm:px-6">
        <section className="mx-auto mt-6 w-full max-w-xl rounded-3xl border border-color3/15 bg-color5/85 p-6 shadow-[0_18px_35px_-24px_rgba(18,25,41,0.55)] backdrop-blur sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-color4">
            Acceso
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-color3">
            Inicia sesión
          </h1>

          <form className="mt-6 space-y-3" onSubmit={handleLogin}>
            <label className="block text-sm font-medium text-color3">
              Email
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="tu@email.com"
                autoComplete="email"
                className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
              />
            </label>
            <label className="block text-sm font-medium text-color3">
              Contraseña
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="********"
                autoComplete="current-password"
                className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
              />
            </label>
            {errorMessage ? (
              <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {errorMessage}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={isSubmitting || isGoogleSubmitting}
              className="mt-2 w-full rounded-xl bg-color3 px-5 py-2.5 text-sm font-semibold text-color5 transition hover:-translate-y-0.5 hover:bg-color1 hover:text-color3 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? 'Entrando...' : 'Entrar'}
            </button>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isSubmitting || isGoogleSubmitting}
              className="w-full rounded-xl border border-color3/20 bg-white/80 px-5 py-2.5 text-sm font-semibold text-color3 transition hover:-translate-y-0.5 hover:border-color1 hover:text-color1 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isGoogleSubmitting
                ? 'Redirigiendo a Google...'
                : 'Iniciar sesión con Google'}
            </button>
          </form>

          <p className="mt-5 text-sm text-color4">
            ¿No tienes cuenta?{' '}
            <Link
              href="/registro"
              className="font-semibold text-color3 hover:text-color1"
            >
              Crear registro
            </Link>
          </p>
        </section>
      </main>
    </div>
  )
}
