import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGuestIdentity } from '@/features/guest-identity'
import {
  usePublicGifts,
  GiftGrid,
  BabyShowerHeader,
  CategoryFilter,
  SearchGifts,
  useFavorites,
} from '@/features/gifts'
import { SelectionConfirmation } from '@/features/selections'
import type { Gift } from '@/types'
import babyPhotoImg from '@/assets/baby-photo.png'

export default function GiftSelection() {
  const navigate = useNavigate()
  const { guestToken, hasSelection, guestName } = useGuestIdentity()
  const { gifts, loading } = usePublicGifts()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [selectedCategory, setSelectedCategory] = useState('todos')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredGifts = useMemo(() => {
    return gifts
      .filter(gift => {
        const matchCategory = selectedCategory === 'todos' || gift.category === selectedCategory
        const matchSearch =
          gift.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (gift.description?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
        return matchCategory && matchSearch
      })
      .sort((a, b) => {
        const aAvailable = a.remaining_quantity > 0 ? 0 : 1
        const bAvailable = b.remaining_quantity > 0 ? 0 : 1
        return aAvailable - bAvailable
      })
  }, [gifts, selectedCategory, searchTerm])

  if (!guestToken) {
    return <div className="text-center py-12">Inicializando...</div>
  }

  // If guest already has a selection, show only the confirmation
  if (hasSelection && guestName) {
    const confirmedGift = gifts.find(
      g => g.remaining_quantity === (gifts.find(f => f.name === g.name)?.remaining_quantity ?? 0)
    )
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0f0f14] to-[#181824] p-4">
        <div className="max-w-2xl mx-auto py-12">
          <h1 className="text-4xl font-bold text-center mb-12 text-[#f8fafc]">Chá de Bebê 👶</h1>
          {confirmedGift && <SelectionConfirmation gift={confirmedGift} guestName={guestName} />}
        </div>
      </div>
    )
  }

  const handleGiftSelect = (gift: Gift) => {
    navigate(`/gift/${gift.id}`)
  }

  const babyPhoto = babyPhotoImg
  const babyName = 'Jade'
  const babyDescription =
    'Estamos muito felizes e contamos com você para celebrar esse momento tão especial! 💜\nSua presença já é um grande presente, mas se quiser nos mimar, escolha um item da nossa lista de presentes.'

  return (
    <div className="min-h-screen bg-[#0f0f14] p-4">
      <div className="max-w-md mx-auto py-6">
        <BabyShowerHeader
          babyName={babyName}
          babyPhoto={babyPhoto}
          description={babyDescription}
          gifts={filteredGifts}
        />

        <SearchGifts searchTerm={searchTerm} onSearchChange={setSearchTerm} />

        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <GiftGrid
          gifts={filteredGifts}
          onSelect={handleGiftSelect}
          loading={loading}
          onToggleFavorite={toggleFavorite}
          isFavorite={isFavorite}
        />
      </div>
    </div>
  )
}
