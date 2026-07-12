import { useState } from 'react'
import * as selectionsService from '../services/selections.service'
import type { Gift } from '@/types'

export function useGuestSelection() {
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const selectGift = async (gift: Gift, guestToken: string, guestName: string) => {
    setIsSubmitting(true)
    setError(null)

    try {
      await selectionsService.selectGift(gift.id, guestToken, guestName)
      setSelectedGift(gift)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao selecionar presente'
      setError(message)
      throw err
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    selectedGift,
    isSubmitting,
    error,
    selectGift,
  }
}
