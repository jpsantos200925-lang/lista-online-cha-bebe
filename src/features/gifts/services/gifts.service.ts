import { supabase } from '@/shared/services/supabaseClient'
import type { Gift } from '@/types'

export async function fetchGifts(): Promise<Gift[]> {
  const { data, error } = await supabase.from('gifts').select('*').order('created_at', { ascending: false })

  if (error) {
    throw new Error(`Failed to fetch gifts: ${error.message}`)
  }

  return data || []
}

export async function createGift(gift: { name: string; total_quantity: number; photo_url?: string }): Promise<Gift> {
  const { data, error } = await supabase
    .from('gifts')
    .insert([
      {
        ...gift,
        remaining_quantity: gift.total_quantity,
      },
    ])
    .select()
    .single()

  if (error) {
    throw new Error(`Failed to create gift: ${error.message}`)
  }

  return data
}

export async function updateGift(id: string, updates: { name?: string; total_quantity?: number; photo_url?: string }): Promise<Gift> {
  // If total_quantity is being updated, adjust remaining_quantity by delta
  let updateData = updates

  if (updates.total_quantity !== undefined) {
    const { data: currentGift } = await supabase.from('gifts').select('total_quantity, remaining_quantity').eq('id', id).single()

    if (currentGift) {
      const delta = updates.total_quantity - currentGift.total_quantity
      updateData = {
        ...updates,
        remaining_quantity: Math.max(0, currentGift.remaining_quantity + delta),
      }
    }
  }

  const { data, error } = await supabase.from('gifts').update(updateData).eq('id', id).select().single()

  if (error) {
    throw new Error(`Failed to update gift: ${error.message}`)
  }

  return data
}

export async function deleteGift(id: string): Promise<void> {
  const { error } = await supabase.from('gifts').delete().eq('id', id)

  if (error) {
    throw new Error(`Failed to delete gift: ${error.message}`)
  }
}

export async function uploadGiftPhoto(file: File): Promise<string> {
  const fileName = `${Date.now()}-${file.name}`
  const { error, data } = await supabase.storage.from('gift-photos').upload(fileName, file)

  if (error) {
    throw new Error(`Failed to upload photo: ${error.message}`)
  }

  const { data: publicUrl } = supabase.storage.from('gift-photos').getPublicUrl(data.path)

  return publicUrl.publicUrl
}
