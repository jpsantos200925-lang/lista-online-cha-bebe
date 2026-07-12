import { supabase } from '@/shared/services/supabaseClient'
import type { GuestSelection } from '@/types'

export async function selectGift(giftId: string, guestToken: string, guestName: string): Promise<GuestSelection> {
  const { data, error } = await supabase.rpc('select_gift', {
    p_gift_id: giftId,
    p_guest_token: guestToken,
    p_guest_name: guestName,
  })

  if (error) {
    if (error.message.includes('guest_already_selected')) {
      throw new Error('Você já selecionou um presente')
    }
    if (error.message.includes('gift_unavailable')) {
      throw new Error('Este presente não está mais disponível')
    }
    throw new Error(`Erro ao selecionar presente: ${error.message}`)
  }

  return data as GuestSelection
}

export async function fetchSelectionByToken(guestToken: string): Promise<GuestSelection | null> {
  const { data, error } = await supabase.from('guest_selections').select('*').eq('guest_token', guestToken).single()

  if (error && error.code !== 'PGRST116') {
    throw new Error(`Failed to fetch selection: ${error.message}`)
  }

  return data || null
}

export async function fetchAllSelections(): Promise<GuestSelection[]> {
  const { data, error } = await supabase.from('guest_selections').select('*').order('created_at', { ascending: false })

  if (error) {
    throw new Error(`Failed to fetch selections: ${error.message}`)
  }

  return data || []
}
