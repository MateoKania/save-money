'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { Navbar } from '../navbar/navbar'
import {
  saveSupabaseSessionTokens,
  signUpWithSupabasePassword,
} from '../../lib/supabase-auth'

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const normalizedName = name.trim()
    const normalizedEmail = email.trim().toLowerCase()
    const normalizedPassword = password.trim()

    if (!normalizedName || !normalizedEmail || !normalizedPassword) {
      setErrorMessage('Completa nombre, email y contraseña.')
      return
    }

    try {
      setIsSubmitting(true)
      setErrorMessage('')
      setSuccessMessage('')

      const result = await signUpWithSupabasePassword(
        normalizedName,
        normalizedEmail,
        normalizedPassword
      )

      const hasSession = Boolean(result.access_token && result.refresh_token)

      if (hasSession) {
        saveSupabaseSessionTokens(
          {
            access_token: result.access_token as string,
            refresh_token: result.refresh_token as string,
            expires_in: result.expires_in ?? 0,
            token_type: result.token_type ?? 'bearer',
            user: {
              id: result.user?.id ?? '',
              email: result.user?.email,
            },
          },
          normalizedName
        )

        router.push('/')
        router.refresh()
        return
      }

      setSuccessMessage(
        'Cuenta creada. Revisa tu email para confirmar y luego inicia sesión.'
      )
      setName('')
      setEmail('')
      setPassword('')
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo crear la cuenta.'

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
            Nuevo usuario
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-color3">
            Crear registro
          </h1>
          <p className="mt-2 text-sm text-color4">
            Sin registro, los datos no se guardaran. Puedes estar en la pagina y
            probarla; despues la conectamos con Supabase.
          </p>

          <form className="mt-6 space-y-3" onSubmit={handleRegister}>
            <label className="block text-sm font-medium text-color3">
              Nombre
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Tu nombre"
                autoComplete="name"
                className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
              />
            </label>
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
                autoComplete="new-password"
                className="mt-1 w-full rounded-xl border border-color3/15 bg-white/80 px-3 py-2.5 text-color3 outline-none transition focus:border-color1 focus:ring-2 focus:ring-color1/25"
              />
            </label>
            {errorMessage ? (
              <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {errorMessage}
              </p>
            ) : null}
            {successMessage ? (
              <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                {successMessage}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 w-full rounded-xl bg-color3 px-5 py-2.5 text-sm font-semibold text-color5 transition hover:-translate-y-0.5 hover:bg-color1 hover:text-color3 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
            </button>
          </form>

          <p className="mt-5 text-sm text-color4">
            ¿Ya tienes cuenta?{' '}
            <Link
              href="/login"
              className="font-semibold text-color3 hover:text-color1"
            >
              Ir a login
            </Link>
          </p>
        </section>
      </main>
    </div>
  )
}
