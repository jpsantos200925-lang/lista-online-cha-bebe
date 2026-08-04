import { useEffect, useState } from 'react'
import { getOrCreateGuestToken } from '../utils/guestToken'
import { supabase } from '@/shared/services/supabaseClient'

export interface UseGuestIdentityResult {
  guestToken: string | null
  hasSelection: boolean | undefined
  guestName: string | null
  giftId: string | null
}

export function useGuestIdentity(): UseGuestIdentityResult {
  const [guestToken, setGuestToken] = useState<string | null>(null)
  const [hasSelection, setHasSelection] = useState<boolean | undefined>(undefined)
  const [guestName, setGuestName] = useState<string | null>(null)
  const [giftId, setGiftId] = useState<string | null>(null)

  useEffect(() => {
    const initToken = getOrCreateGuestToken()
    setGuestToken(initToken)

    const fetchSelection = async () => {
      const { data, error } = await supabase
        .from('guest_selections')
        .select('guest_name, gift_id')
        .eq('guest_token', initToken)
        .single()

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching selection:', error)
      }

      if (data) {
        setHasSelection(true)
        setGuestName(data.guest_name)
        setGiftId(data.gift_id)
      } else {
        setHasSelection(false)
      }
    }

    fetchSelection()
  }, [])

  return {
    guestToken,
    hasSelection,
    guestName,
    giftId,
  }
}
