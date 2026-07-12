import { GiftCard } from './GiftCard'
import type { Gift } from '@/types'

interface GiftGridProps {
  gifts: Gift[]
  selectedGiftId?: string
  onSelect?: (gift: Gift) => void
  loading?: boolean
}

export function GiftGrid({ gifts, selectedGiftId, onSelect, loading = false }: GiftGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-gray-200 rounded-lg h-64 animate-pulse" />
        ))}
      </div>
    )
  }

  if (gifts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">Nenhum presente disponível no momento.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {gifts.map((gift) => (
        <GiftCard key={gift.id} gift={gift} isSelected={gift.id === selectedGiftId} onSelect={onSelect} />
      ))}
    </div>
  )
}
