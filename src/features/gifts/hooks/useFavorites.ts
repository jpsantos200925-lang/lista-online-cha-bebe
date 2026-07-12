import { useEffect, useState } from 'react'

const FAVORITES_KEY = 'chabebe_favorites'

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  // Load favorites from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(FAVORITES_KEY)
    if (stored) {
      try {
        setFavorites(new Set(JSON.parse(stored)))
      } catch (error) {
        console.error('Failed to load favorites:', error)
      }
    }
  }, [])

  const toggleFavorite = (giftId: string) => {
    setFavorites(prev => {
      const updated = new Set(prev)
      if (updated.has(giftId)) {
        updated.delete(giftId)
      } else {
        updated.add(giftId)
      }
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(updated)))
      return updated
    })
  }

  const isFavorite = (giftId: string) => favorites.has(giftId)

  return { favorites, toggleFavorite, isFavorite }
}
