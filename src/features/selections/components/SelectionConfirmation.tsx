import type { Gift } from '@/types'

interface SelectionConfirmationProps {
  gift: Gift
  guestName: string
}

export function SelectionConfirmation({ gift, guestName }: SelectionConfirmationProps) {
  return (
    <div className="max-w-md mx-auto text-center space-y-6">
      <div className="bg-[#22c55e]/10 border-2 border-[#22c55e] rounded-lg p-6">
        <h2 className="text-2xl font-bold text-[#22c55e] mb-2">Presente Confirmado! 🎉</h2>
        <p className="text-[#f8fafc] mb-4">Obrigado, {guestName}!</p>
      </div>

      {gift.photo_url && (
        <div className="w-full max-w-xs mx-auto">
          <img
            src={gift.photo_url}
            alt={gift.name}
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>
      )}

      <div className="bg-[#181824] rounded-lg p-6 border border-[#c4b5fd]">
        <p className="text-[#cbd5e1] text-sm mb-2">Seu presente selecionado:</p>
        <h3 className="text-xl font-bold text-[#f8fafc]">{gift.name}</h3>
      </div>

      <div className="bg-[#8b5cf6]/10 border-l-4 border-[#8b5cf6] p-4 text-left">
        <p className="text-sm text-[#f8fafc]">
          <strong>Importante:</strong> Esta escolha é definitiva. Obrigado por ser parte deste
          momento especial! 💝
        </p>
      </div>

      <p className="text-[#cbd5e1] text-sm">
        Você pode fechar essa janela ou voltar a qualquer momento para confirmar sua seleção.
      </p>
    </div>
  )
}
