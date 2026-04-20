import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  fetchSupabaseUserLabel,
  getSupabaseGoogleAuthUrl,
  isSupabaseJwtToken,
} from './supabase-auth'

describe('supabase-auth helpers', () => {
  const envBackup = {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  }

  beforeEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://project.supabase.co'
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon-key'
  })

  afterEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = envBackup.url
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = envBackup.key
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('isSupabaseJwtToken valida formato JWT simple', () => {
    expect(isSupabaseJwtToken('aaa.bbb.ccc')).toBe(true)
    expect(isSupabaseJwtToken('no-jwt')).toBe(false)
  })

  it('getSupabaseGoogleAuthUrl arma la URL con los parámetros esperados', () => {
    const redirectTo = 'http://localhost:3000/auth/callback'
    const url = new URL(getSupabaseGoogleAuthUrl(redirectTo))

    expect(url.origin + url.pathname).toBe(
      'https://project.supabase.co/auth/v1/authorize'
    )
    expect(url.searchParams.get('provider')).toBe('google')
    expect(url.searchParams.get('redirect_to')).toBe(redirectTo)
    expect(url.searchParams.get('scopes')).toBe('email profile')
    expect(url.searchParams.get('prompt')).toBe('select_account consent')
  })

  it('fetchSupabaseUserLabel prioriza full_name y luego email', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          text: () =>
            Promise.resolve(
              JSON.stringify({
                email: 'maria@test.com',
                user_metadata: { full_name: 'Maria Perez' },
              })
            ),
        })
        .mockResolvedValueOnce({
          ok: true,
          text: () => Promise.resolve(JSON.stringify({ email: 'juan@test.com' })),
        })
    )

    await expect(fetchSupabaseUserLabel('token-1')).resolves.toBe('Maria Perez')
    await expect(fetchSupabaseUserLabel('token-2')).resolves.toBe('juan')
  })

  it('fetchSupabaseUserLabel devuelve null en respuestas inválidas', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        text: () => Promise.resolve('not-json'),
      })
    )

    await expect(fetchSupabaseUserLabel('token')).resolves.toBeNull()
  })
})
