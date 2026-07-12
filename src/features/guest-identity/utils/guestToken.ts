const GUEST_TOKEN_KEY = 'chabebe_guest_token'

export function getOrCreateGuestToken(): string {
  const existing = localStorage.getItem(GUEST_TOKEN_KEY)
  if (existing) {
    return existing
  }

  const newToken = crypto.randomUUID()
  localStorage.setItem(GUEST_TOKEN_KEY, newToken)
  return newToken
}

export function clearGuestToken(): void {
  localStorage.removeItem(GUEST_TOKEN_KEY)
}
