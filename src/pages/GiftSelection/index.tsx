import { useState } from 'react'
import { useGuestIdentity } from '@/features/guest-identity'
import { usePublicGifts, GiftGrid } from '@/features/gifts'
import { useGuestSelection, GuestNameForm, SelectionConfirmation } from '@/features/selections'
import type { Gift } from '@/types'

export default function GiftSelection() {
  const { guestToken, hasSelection, guestName } = useGuestIdentity()
  const { gifts, loading } = usePublicGifts()
  const { selectedGift, isSubmitting, error: selectionError, selectGift } = useGuestSelection()
  const [tentativeGift, setTentativeGift] = useState<Gift | null>(null)
  const [showNameForm, setShowNameForm] = useState(false)

  if (!guestToken) {
    return <div className="text-center py-12">Inicializando...</div>
  }

  // If guest already has a selection, show only the confirmation
  if (hasSelection && guestName) {
    const confirmedGift = gifts.find((g) => g.remaining_quantity === (gifts.find((f) => f.name === g.name)?.remaining_quantity ?? 0))
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50 p-4">
        <div className="max-w-2xl mx-auto py-12">
          <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Chá de Bebê 👶</h1>
          {confirmedGift && <SelectionConfirmation gift={confirmedGift} guestName={guestName} />}
        </div>
      </div>
    )
  }

  const handleGiftSelect = (gift: Gift) => {
    setTentativeGift(gift)
    setShowNameForm(true)
  }

  const handleNameSubmit = async (data: { guest_name: string }) => {
    if (!tentativeGift) return

    try {
      await selectGift(tentativeGift, guestToken, data.guest_name)
      setShowNameForm(false)
      // Component will re-render after useGuestIdentity refetches
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto py-12">
        <h1 className="text-4xl font-bold text-center mb-4 text-gray-800">Chá de Bebê 👶</h1>
        <p className="text-center text-gray-600 mb-12">Escolha seu presente especial</p>

        {showNameForm && tentativeGift ? (
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
            <GuestNameForm onSubmit={handleNameSubmit} isSubmitting={isSubmitting} error={selectionError} />
          </div>
        ) : (
          <div>
            <GiftGrid gifts={gifts} selectedGiftId={selectedGift?.id} onSelect={handleGiftSelect} loading={loading} />
          </div>
        )}
      </div>
    </div>
  )
}
