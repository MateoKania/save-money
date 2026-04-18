'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

import {
  fetchSupabaseUserLabel,
  isSupabaseJwtToken,
  saveSupabaseOAuthTokens,
  setStoredSupabaseUserLabel,
} from '@/lib/supabase-auth'

function getOAuthTokensFromUrl() {
  const hashParams = new URLSearchParams(window.location.hash.replace('#', ''))
  const queryParams = new URLSearchParams(window.location.search)

  const accessToken =
    hashParams.get('access_token') || queryParams.get('access_token')
  const refreshToken =
    hashParams.get('refresh_token') || queryParams.get('refresh_token')
  const oauthError = hashParams.get('error') || queryParams.get('error')
  const errorDescription =
    hashParams.get('error_description') || queryParams.get('error_description')

  return { accessToken, refreshToken, oauthError, errorDescription }
}

export default function AuthCallbackPage() {
  const router = useRouter()
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const { accessToken, refreshToken, oauthError, errorDescription } =
      getOAuthTokensFromUrl()

    if (oauthError) {
      setErrorMessage(
        errorDescription
          ? `${oauthError}: ${decodeURIComponent(errorDescription)}`
          : oauthError
      )
      return
    }

    if (errorDescription) {
      setErrorMessage(decodeURIComponent(errorDescription))
      return
    }

    if (!accessToken) {
      setErrorMessage('No se recibió access token de sesión desde Google.')
      return
    }

    if (!isSupabaseJwtToken(accessToken)) {
      setErrorMessage(
        'El token recibido no es una sesión válida de Supabase. Revisa Google Provider y Redirect URI en Supabase/Google Cloud.'
      )
      return
    }

    try {
      saveSupabaseOAuthTokens({
        access_token: accessToken,
        refresh_token: refreshToken ?? undefined,
      })
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'No se pudo guardar la sesión de Google.'
      setErrorMessage(message)
      return
    }

    void fetchSupabaseUserLabel(accessToken)
      .then((userLabel) => {
        if (!userLabel) {
          return
        }

        setStoredSupabaseUserLabel(userLabel)
      })
      .finally(() => {
        router.replace('/')
        router.refresh()
      })
  }, [router])

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <section className="w-full max-w-md rounded-3xl border border-color3/15 bg-color5/90 p-6 text-center shadow-[0_18px_35px_-24px_rgba(18,25,41,0.55)] backdrop-blur sm:p-8">
        <h1 className="text-2xl font-black tracking-tight text-color3">
          Finalizando acceso
        </h1>
        {errorMessage ? (
          <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {errorMessage}
          </p>
        ) : (
          <p className="mt-3 text-sm text-color4">
            Estamos cerrando tu inicio de sesión con Google...
          </p>
        )}
      </section>
    </main>
  )
}
