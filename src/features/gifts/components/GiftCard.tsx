import { Link } from 'react-router-dom'
import type { Gift } from '@/types'

interface GiftCardProps {
  gift: Gift
  isSelected?: boolean
  onSelect?: (gift: Gift) => void
  showDetailLink?: boolean
  isFavorite?: boolean
  onToggleFavorite?: (giftId: string) => void
}

export function GiftCard({
  gift,
  isSelected = false,
  onSelect,
  showDetailLink = false,
}: GiftCardProps) {
  const isUnavailable = gift.remaining_quantity === 0

  const row = (
    <div
      className={`
        flex items-center gap-4 bg-[#181824] border border-[#2a2a3a] rounded-2xl p-3 transition-all
        ${isUnavailable ? 'opacity-60' : 'hover:border-[#8b5cf6]/40'}
        ${isSelected ? 'ring-2 ring-[#22c55e]' : ''}
      `}
    >
      {/* Thumbnail */}
      <div className="w-16 h-16 rounded-xl bg-[#c4b5fd] overflow-hidden shrink-0">
        {gift.photo_url && (
          <img src={gift.photo_url} alt={gift.name} className="w-full h-full object-cover" />
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-sm text-[#f8fafc] leading-snug line-clamp-2">
          {gift.name}
        </h3>
        {gift.price != null && (
          <p className="text-sm font-bold text-[#f8fafc] mt-1">R$ {gift.price.toFixed(2)}</p>
        )}
        <span className="text-xs">
          {isUnavailable ? (
            <span className="text-[#a78bfa] font-medium">Reservado</span>
          ) : (
            <span className="text-[#22c55e]">Disponível</span>
          )}
        </span>
      </div>

      {/* Action */}
      {!isUnavailable && onSelect && (
        <button
          type="button"
          onClick={e => {
            e.preventDefault()
            e.stopPropagation()
            onSelect(gift)
          }}
          className="shrink-0 px-5 py-2.5 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-sm font-medium rounded-xl transition-colors cursor-pointer"
        >
          Visualizar
        </button>
      )}
    </div>
  )

  if (showDetailLink) {
    return <Link to={`/gift/${gift.id}`}>{row}</Link>
  }

  return row
}
