import { supabase } from '@/shared/services/supabaseClient'
import type { Gift } from '@/types'

export async function fetchGifts(): Promise<Gift[]> {
  const { data, error } = await supabase
    .from('gifts')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(`Failed to fetch gifts: ${error.message}`)
  }

  return data || []
}

export async function createGift(gift: {
  name: string
  total_quantity: number
  category?: string
  description?: string
  price?: number
  photo_file?: File | FileList
}): Promise<Gift> {
  let photo_url: string | undefined

  if (gift.photo_file) {
    const file = gift.photo_file instanceof FileList ? gift.photo_file[0] : gift.photo_file
    if (file) {
      photo_url = await uploadGiftPhoto(file)
    }
  }

  const { data, error } = await supabase
    .from('gifts')
    .insert([
      {
        name: gift.name,
        total_quantity: gift.total_quantity,
        category: gift.category || 'todos',
        description: gift.description,
        price: gift.price,
        photo_url,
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

export async function updateGift(
  id: string,
  updates: {
    name?: string
    total_quantity?: number
    category?: string
    description?: string
    price?: number
    photo_file?: File | FileList
  }
): Promise<Gift> {
  const updateData: Partial<{
    name: string
    total_quantity: number
    remaining_quantity: number
    category: string
    description: string | null
    price: number | null
    photo_url: string | null
  }> = {}

  if (updates.name !== undefined) {
    updateData.name = updates.name
  }

  if (updates.category !== undefined) {
    updateData.category = updates.category
  }

  if (updates.description !== undefined) {
    updateData.description = updates.description || null
  }

  if (updates.price !== undefined) {
    updateData.price = updates.price || null
  }

  if (updates.total_quantity !== undefined) {
    const { data: currentGift } = await supabase
      .from('gifts')
      .select('total_quantity, remaining_quantity')
      .eq('id', id)
      .single()

    if (currentGift) {
      const delta = updates.total_quantity - currentGift.total_quantity
      updateData.total_quantity = updates.total_quantity
      updateData.remaining_quantity = Math.max(0, currentGift.remaining_quantity + delta)
    }
  }

  if (updates.photo_file) {
    const file = updates.photo_file instanceof FileList ? updates.photo_file[0] : updates.photo_file
    if (file) {
      const photo_url = await uploadGiftPhoto(file)
      updateData.photo_url = photo_url
    }
  }

  const { data, error } = await supabase
    .from('gifts')
    .update(updateData as any)
    .eq('id', id)
    .select()
    .single()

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
  const { error, data } = await supabase.storage.from('gift-photos').upload(fileName, file, {
    cacheControl: '3600',
    upsert: false,
  })

  if (error) {
    throw new Error(`Failed to upload photo: ${error.message}`)
  }

  const { data: publicUrlData } = supabase.storage.from('gift-photos').getPublicUrl(data.path)

  if (!publicUrlData.publicUrl) {
    throw new Error('Failed to get public URL for uploaded photo')
  }

  return publicUrlData.publicUrl
}
