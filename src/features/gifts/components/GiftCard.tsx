import type { Gift } from '@/types'

interface GiftCardProps {
  gift: Gift
  isSelected?: boolean
  onSelect?: (gift: Gift) => void
}

export function GiftCard({ gift, isSelected = false, onSelect }: GiftCardProps) {
  const isUnavailable = gift.remaining_quantity === 0
  const canSelect = !isUnavailable && !isSelected && onSelect

  return (
    <div
      className={`
        border rounded-lg overflow-hidden cursor-pointer transition-all
        ${isUnavailable ? 'opacity-50 bg-gray-100 cursor-not-allowed' : 'hover:shadow-lg bg-white'}
        ${isSelected ? 'ring-2 ring-green-500' : 'hover:shadow-md'}
      `}
      onClick={() => canSelect && onSelect(gift)}
      role={canSelect ? 'button' : undefined}
      tabIndex={canSelect ? 0 : -1}
    >
      {gift.photo_url && (
        <div className="w-full h-48 bg-gray-200 overflow-hidden">
          <img src={gift.photo_url} alt={gift.name} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{gift.name}</h3>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">
            {isUnavailable ? (
              <span className="text-red-600 font-medium">Esgotado</span>
            ) : (
              <span>{gift.remaining_quantity} disponível{gift.remaining_quantity !== 1 ? 'is' : ''}</span>
            )}
          </span>
        </div>
      </div>
    </div>
  )
}
