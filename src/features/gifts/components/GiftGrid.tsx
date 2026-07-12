import { GiftCard } from './GiftCard'
import type { Gift } from '@/types'

interface GiftGridProps {
  gifts: Gift[]
  selectedGiftId?: string
  onSelect?: (gift: Gift) => void
  loading?: boolean
  showDetailLinks?: boolean
  onToggleFavorite?: (giftId: string) => void
  isFavorite?: (giftId: string) => boolean
}

export function GiftGrid({
  gifts,
  selectedGiftId,
  onSelect,
  loading = false,
  showDetailLinks = false,
  onToggleFavorite,
  isFavorite,
}: GiftGridProps) {
  return (
    <div>
      <h2 className="text-[#f8fafc] text-lg font-semibold mb-4">Todos os presentes</h2>

      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-[#181824] rounded-2xl h-24 animate-pulse" />
          ))}
        </div>
      ) : gifts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-[#cbd5e1] text-lg">Nenhum presente encontrado.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {gifts.map(gift => (
            <GiftCard
              key={gift.id}
              gift={gift}
              isSelected={gift.id === selectedGiftId}
              onSelect={onSelect}
              showDetailLink={showDetailLinks}
              isFavorite={isFavorite?.(gift.id) ?? false}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  )
}
