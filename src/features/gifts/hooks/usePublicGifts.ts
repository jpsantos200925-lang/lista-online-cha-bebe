import { useEffect, useState } from 'react'
import { supabase } from '@/shared/services/supabaseClient'
import type { Gift } from '@/types'

export function usePublicGifts() {
  const [gifts, setGifts] = useState<Gift[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchGifts = async () => {
      setLoading(true)
      setError(null)
      try {
        const { data, error: err } = await supabase.from('gifts').select('*').order('created_at', { ascending: false })

        if (err) {
          throw err
        }

        setGifts(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch gifts')
      } finally {
        setLoading(false)
      }
    }

    fetchGifts()

    // Subscribe to realtime changes
    const subscription = supabase
      .channel('public-gifts')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'gifts' }, () => {
        fetchGifts()
      })
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  return {
    gifts,
    loading,
    error,
  }
}
