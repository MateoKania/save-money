type SupabaseAuthSuccess = {
  access_token: string
  refresh_token: string
  expires_in: number
  token_type: string
  user: {
    id: string
    email?: string
  }
}

type SupabaseOAuthTokens = {
  access_token: string
  refresh_token?: string
}

type SupabaseAuthError = {
  error?: string
  error_description?: string
  msg?: string
}

type SupabaseUserProfile = {
  email?: string
  user_metadata?: {
    full_name?: string
  }
}

type SupabaseSignUpSuccess = {
  access_token?: string
  refresh_token?: string
  expires_in?: number
  token_type?: string
  user?: {
    id: string
    email?: string
  }
}

const ACCESS_TOKEN_KEY = 'supabase_access_token'
const REFRESH_TOKEN_KEY = 'supabase_refresh_token'
const USER_LABEL_KEY = 'supabase_user_label'

function notifyAuthStateChanged() {
  if (typeof window === 'undefined') {
    return
  }

  window.dispatchEvent(new Event('supabase-auth-changed'))
}

export function isSupabaseJwtToken(token: string) {
  return token.split('.').length === 3
}

function getSupabaseConfig() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Faltan NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY en las variables de entorno.'
    )
  }

  return { supabaseUrl, supabaseAnonKey }
}

export function saveSupabaseSessionTokens(
  session: SupabaseAuthSuccess,
  userLabel?: string
) {
  const derivedLabel = session.user.email?.split('@')[0] ?? 'Usuario'

  localStorage.setItem(ACCESS_TOKEN_KEY, session.access_token)
  localStorage.setItem(REFRESH_TOKEN_KEY, session.refresh_token)
  localStorage.setItem(USER_LABEL_KEY, userLabel || derivedLabel)
  notifyAuthStateChanged()
}

export function saveSupabaseOAuthTokens(
  tokens: SupabaseOAuthTokens,
  userLabel = 'Usuario'
) {
  if (!isSupabaseJwtToken(tokens.access_token)) {
    throw new Error('Token OAuth inválido: no es una sesión JWT de Supabase.')
  }

  localStorage.setItem(ACCESS_TOKEN_KEY, tokens.access_token)
  if (tokens.refresh_token) {
    localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh_token)
  } else {
    localStorage.removeItem(REFRESH_TOKEN_KEY)
  }
  localStorage.setItem(USER_LABEL_KEY, userLabel)
  notifyAuthStateChanged()
}

export function getStoredSupabaseAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY)
}

export function clearSupabaseSessionTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
  localStorage.removeItem(USER_LABEL_KEY)
  notifyAuthStateChanged()
}

export function getStoredSupabaseUserLabel() {
  return localStorage.getItem(USER_LABEL_KEY)
}

export function setStoredSupabaseUserLabel(userLabel: string) {
  localStorage.setItem(USER_LABEL_KEY, userLabel)
  notifyAuthStateChanged()
}

export async function signInWithSupabasePassword(
  email: string,
  password: string
) {
  const { supabaseUrl, supabaseAnonKey } = getSupabaseConfig()

  const response = await fetch(
    `${supabaseUrl}/auth/v1/token?grant_type=password`,
    {
      method: 'POST',
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    }
  )

  if (!response.ok) {
    const errorData = (await response
      .json()
      .catch(() => ({}))) as SupabaseAuthError

    throw new Error(
      errorData.error_description ||
        errorData.msg ||
        errorData.error ||
        'No se pudo iniciar sesión en Supabase.'
    )
  }

  return (await response.json()) as SupabaseAuthSuccess
}

export async function signUpWithSupabasePassword(
  name: string,
  email: string,
  password: string
) {
  const { supabaseUrl, supabaseAnonKey } = getSupabaseConfig()

  const response = await fetch(`${supabaseUrl}/auth/v1/signup`, {
    method: 'POST',
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      password,
      data: {
        full_name: name,
      },
    }),
  })

  if (!response.ok) {
    const errorData = (await response
      .json()
      .catch(() => ({}))) as SupabaseAuthError

    throw new Error(
      errorData.error_description ||
        errorData.msg ||
        errorData.error ||
        'No se pudo crear la cuenta en Supabase.'
    )
  }

  return (await response.json()) as SupabaseSignUpSuccess
}

export async function fetchSupabaseUserLabel(accessToken: string) {
  const { supabaseUrl, supabaseAnonKey } = getSupabaseConfig()

  const response = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (!response.ok) {
    return null
  }

  const rawBody = await response.text().catch(() => '')

  if (!rawBody) {
    return null
  }

  let profile: SupabaseUserProfile | null = null

  try {
    profile = JSON.parse(rawBody) as SupabaseUserProfile
  } catch {
    profile = null
  }

  if (!profile) {
    return null
  }

  return (
    profile.user_metadata?.full_name || profile.email?.split('@')[0] || null
  )
}

export function getSupabaseGoogleAuthUrl(redirectTo: string) {
  const { supabaseUrl } = getSupabaseConfig()
  const params = new URLSearchParams({
    provider: 'google',
    redirect_to: redirectTo,
    scopes: 'email profile',
    prompt: 'select_account consent',
  })

  return `${supabaseUrl}/auth/v1/authorize?${params.toString()}`
}

export function hydrateSupabaseOAuthSessionFromUrl() {
  if (typeof window === 'undefined') {
    return false
  }

  const hashParams = new URLSearchParams(window.location.hash.replace('#', ''))
  const queryParams = new URLSearchParams(window.location.search)

  const accessToken =
    hashParams.get('access_token') || queryParams.get('access_token')
  const refreshToken =
    hashParams.get('refresh_token') || queryParams.get('refresh_token')

  if (!accessToken || !isSupabaseJwtToken(accessToken)) {
    return false
  }

  saveSupabaseOAuthTokens({
    access_token: accessToken,
    refresh_token: refreshToken ?? undefined,
  })

  queryParams.delete('access_token')
  queryParams.delete('refresh_token')
  queryParams.delete('expires_in')
  queryParams.delete('expires_at')
  queryParams.delete('token_type')
  queryParams.delete('provider_token')
  queryParams.delete('provider_refresh_token')

  const cleanedQuery = queryParams.toString()
  const cleanedUrl = `${window.location.pathname}${cleanedQuery ? `?${cleanedQuery}` : ''}`
  window.history.replaceState({}, document.title, cleanedUrl)

  return true
}
