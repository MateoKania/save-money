import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { createExpense, deleteExpense, fetchDashboardData } from './supabase-data'

describe('supabase-data', () => {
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

  it('fetchDashboardData mapea filas REST a modelos con Date', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          status: 200,
          text: () =>
            Promise.resolve(
              JSON.stringify([
                {
                  id: 'e1',
                  amount: 20,
                  date: '2024-05-10T00:00:00.000Z',
                  created_at: '2024-05-10T10:00:00.000Z',
                  description: null,
                  expense_type: 'food',
                },
              ])
            ),
        })
        .mockResolvedValueOnce({
          ok: true,
          status: 200,
          text: () =>
            Promise.resolve(
              JSON.stringify([
                {
                  id: 'i1',
                  amount: 1000,
                  date: '2024-05-01T00:00:00.000Z',
                  created_at: '2024-05-01T09:00:00.000Z',
                },
              ])
            ),
        })
        .mockResolvedValueOnce({
          ok: true,
          status: 200,
          text: () =>
            Promise.resolve(
              JSON.stringify([
                {
                  id: 's1',
                  name: 'Internet',
                  amount: 30,
                  created_at: '2024-05-01T08:00:00.000Z',
                },
              ])
            ),
        })
    )

    const result = await fetchDashboardData('token')

    expect(result.expenses[0].date).toBeInstanceOf(Date)
    expect(result.expenses[0].created_at).toBeInstanceOf(Date)
    expect(result.expenses[0].description).toBeUndefined()
    expect(result.incomes[0].amount).toBe(1000)
    expect(result.subscriptions[0].name).toBe('Internet')
  })

  it('createExpense envía payload serializado esperado', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 204,
      text: () => Promise.resolve(''),
    })
    vi.stubGlobal('fetch', fetchMock)

    await createExpense('token', {
      id: 'e2',
      amount: 15,
      date: new Date('2024-05-11T00:00:00.000Z'),
      created_at: new Date('2024-05-11T08:00:00.000Z'),
      expense_type: 'fuel',
    })

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0]

    expect(url).toBe('https://project.supabase.co/rest/v1/expenses')
    expect(init.method).toBe('POST')
    expect(init.headers.Prefer).toBe('return=minimal')

    const body = JSON.parse(init.body as string)
    expect(body.id).toBe('e2')
    expect(body.description).toBeNull()
    expect(body.expense_type).toBe('fuel')
  })

  it('deleteExpense codifica el id en la URL de borrado', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 204,
      text: () => Promise.resolve(''),
    })
    vi.stubGlobal('fetch', fetchMock)

    await deleteExpense('token', 'id con espacio')

    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toContain('/rest/v1/expenses?id=eq.id%20con%20espacio')
    expect(init.method).toBe('DELETE')
  })
})
