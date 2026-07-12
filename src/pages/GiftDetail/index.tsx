import { useParams, useNavigate } from 'react-router-dom'
import { usePublicGifts } from '@/features/gifts'
import { LoadingSpinner } from '@/shared/components/LoadingSpinner'
import { useState } from 'react'
import { useGuestIdentity } from '@/features/guest-identity'
import { useGuestSelection, GuestNameForm } from '@/features/selections'

export default function GiftDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { gifts, loading } = usePublicGifts()
  const { guestToken } = useGuestIdentity()
  const { isSubmitting, error: selectionError, selectGift } = useGuestSelection()
  const [showNameForm, setShowNameForm] = useState(false)
  const [isLoadingGift, setIsLoadingGift] = useState(false)

  const gift = gifts.find(g => g.id === id)

  if (loading) {
    return <LoadingSpinner />
  }

  if (!gift) {
    return (
      <div className="min-h-screen bg-[#0f0f14] p-4 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#f8fafc] mb-4">Presente não encontrado</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-[#8b5cf6] text-white px-6 py-2 rounded-xl font-medium hover:bg-[#7c3aed] cursor-pointer"
          >
            Voltar à Lista
          </button>
        </div>
      </div>
    )
  }

  const isUnavailable = gift.remaining_quantity === 0

  const handleSelectGift = async () => {
    setIsLoadingGift(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsLoadingGift(false)
    setShowNameForm(true)
  }

  const handleNameSubmit = async (data: { guest_name: string }) => {
    if (!guestToken) return

    try {
      await selectGift(gift, guestToken, data.guest_name)
      setShowNameForm(false)
      navigate('/')
    } catch (err) {
      console.error(err)
    }
  }

  if (isLoadingGift) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen bg-[#0f0f14]">
      <div className="max-w-md mx-auto px-4 pt-4 pb-8">
        {/* Top bar */}
        <div className="flex items-center mb-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="Voltar"
            className="w-10 h-10 flex items-center justify-center text-[#f8fafc] rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
        </div>

        {showNameForm ? (
          <div className="bg-[#181824] rounded-2xl shadow-lg p-6 border border-[#2a2a3a]">
            <GuestNameForm
              onSubmit={handleNameSubmit}
              isSubmitting={isSubmitting}
              error={selectionError}
            />
          </div>
        ) : (
          <>
            {/* Imagem grande */}
            <div className="w-full aspect-square bg-[#c4b5fd] rounded-2xl overflow-hidden mb-5">
              {gift.photo_url && (
                <img src={gift.photo_url} alt={gift.name} className="w-full h-full object-cover" />
              )}
            </div>

            {/* Nome */}
            <h1 className="text-2xl font-bold text-[#f8fafc] mb-3">{gift.name}</h1>

            {/* Preço + Disponibilidade */}
            <div className="flex items-center justify-between mb-5">
              {gift.price != null && (
                <p className="text-2xl font-bold text-[#f8fafc]">R$ {gift.price.toFixed(2)}</p>
              )}
              <span
                className={`text-base font-medium ${isUnavailable ? 'text-[#a78bfa]' : 'text-[#22c55e]'}`}
              >
                {isUnavailable ? 'Reservado' : 'Disponível'}
              </span>
            </div>

            {/* Descrição */}
            {gift.description && (
              <p className="text-[#cbd5e1] leading-relaxed mb-6">{gift.description}</p>
            )}

            {/* Aviso */}
            <div className="flex items-center gap-3 bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 rounded-2xl p-4 mb-5">
              <span className="w-11 h-11 shrink-0 flex items-center justify-center bg-[#8b5cf6]/20 rounded-xl text-[#8b5cf6]">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="8" width="18" height="4" rx="1" />
                  <path d="M12 8v13M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
                  <path d="M12 8S10 3 7.5 3.5 8 8 12 8Zm0 0s2-5 4.5-4.5S16 8 12 8Z" />
                </svg>
              </span>
              <p className="text-[#a78bfa] text-sm leading-snug">
                Ao presentear, seu nome será mostrado para os papais.
              </p>
            </div>

            {/* Botão principal */}
            {!isUnavailable ? (
              <button
                onClick={handleSelectGift}
                className="w-full flex items-center justify-center gap-2 bg-[#8b5cf6] text-white py-4 rounded-2xl font-semibold text-lg hover:bg-[#7c3aed] transition-colors cursor-pointer"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="8" width="18" height="4" rx="1" />
                  <path d="M12 8v13M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
                  <path d="M12 8S10 3 7.5 3.5 8 8 12 8Zm0 0s2-5 4.5-4.5S16 8 12 8Z" />
                </svg>
                Quero presentear
              </button>
            ) : (
              <div className="w-full bg-[#2a2a3a] text-[#9ca3af] py-4 rounded-2xl font-semibold text-lg text-center cursor-not-allowed">
                Presente já reservado
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
