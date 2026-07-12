import { useEffect, useState } from 'react'
import * as giftsService from '../services/gifts.service'
import type { Gift } from '@/types'

export function useGifts() {
  const [gifts, setGifts] = useState<Gift[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchGifts = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await giftsService.fetchGifts()
      setGifts(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch gifts')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchGifts()
  }, [])

  const createGift = async (gift: {
    name: string
    total_quantity: number
    category?: string
    description?: string
    price?: number
    photo_file?: File | FileList
  }) => {
    try {
      const newGift = await giftsService.createGift(gift)
      setGifts(prev => [newGift, ...prev])
      return newGift
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create gift'
      setError(message)
      throw err
    }
  }

  const updateGift = async (
    id: string,
    updates: {
      name?: string
      total_quantity?: number
      category?: string
      description?: string
      price?: number
      photo_file?: File | FileList
    }
  ) => {
    try {
      const updated = await giftsService.updateGift(id, updates)
      setGifts(prev => prev.map(g => (g.id === id ? updated : g)))
      return updated
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update gift'
      setError(message)
      throw err
    }
  }

  const deleteGift = async (id: string) => {
    try {
      await giftsService.deleteGift(id)
      setGifts(prev => prev.filter(g => g.id !== id))
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete gift'
      setError(message)
      throw err
    }
  }

  return {
    gifts,
    loading,
    error,
    createGift,
    updateGift,
    deleteGift,
    refetch: fetchGifts,
  }
}
