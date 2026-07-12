import type { Gift } from '@/types'

interface SelectionConfirmationProps {
  gift: Gift
  guestName: string
}

export function SelectionConfirmation({ gift, guestName }: SelectionConfirmationProps) {
  return (
    <div className="max-w-md mx-auto text-center space-y-6">
      <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-green-700 mb-2">Presente Confirmado! 🎉</h2>
        <p className="text-gray-700 mb-4">Obrigado, {guestName}!</p>
      </div>

      {gift.photo_url && (
        <div className="w-full max-w-xs mx-auto">
          <img src={gift.photo_url} alt={gift.name} className="w-full h-48 object-cover rounded-lg" />
        </div>
      )}

      <div className="bg-gray-50 rounded-lg p-6">
        <p className="text-gray-600 text-sm mb-2">Seu presente selecionado:</p>
        <h3 className="text-xl font-bold text-gray-800">{gift.name}</h3>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 text-left">
        <p className="text-sm text-gray-700">
          <strong>Importante:</strong> Esta escolha é definitiva. Obrigado por ser parte deste momento especial! 💝
        </p>
      </div>

      <p className="text-gray-600 text-sm">Você pode fechar essa janela ou voltar a qualquer momento para confirmar sua seleção.</p>
    </div>
  )
}
