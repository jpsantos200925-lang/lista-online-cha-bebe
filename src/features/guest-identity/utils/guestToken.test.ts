import { describe, it, expect, beforeEach, vi } from 'vitest'
import { getOrCreateGuestToken, clearGuestToken } from './guestToken'

describe('guestToken', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('generates a new token if none exists', () => {
    const token = getOrCreateGuestToken()
    expect(token).toBeTruthy()
    expect(token).toMatch(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i)
  })

  it('returns existing token on subsequent calls', () => {
    const token1 = getOrCreateGuestToken()
    const token2 = getOrCreateGuestToken()
    expect(token1).toBe(token2)
  })

  it('persists token to localStorage', () => {
    const token = getOrCreateGuestToken()
    expect(localStorage.getItem('chabebe_guest_token')).toBe(token)
  })

  it('clears token', () => {
    getOrCreateGuestToken()
    clearGuestToken()
    expect(localStorage.getItem('chabebe_guest_token')).toBeNull()
  })
})
