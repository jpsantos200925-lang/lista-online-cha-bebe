import { useState } from 'react'
import { useGifts, GiftForm } from '@/features/gifts'
import { SelectionsList } from '@/features/selections'
import { signOut } from '@/features/auth'
import type { GiftFormData } from '@/schemas/gift.schema'

export default function AdminGifts() {
  const { gifts, createGift, updateGift, deleteGift, loading } = useGifts()
  const [editingGiftId, setEditingGiftId] = useState<string | null>(null)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [activeTab, setActiveTab] = useState<'gifts' | 'selections'>('gifts')
  const [error, setError] = useState<string | null>(null)

  const handleCreateGift = async (data: GiftFormData) => {
    try {
      setError(null)
      await createGift(data)
      setShowCreateForm(false)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao criar presente'
      setError(message)
      console.error(err)
    }
  }

  const handleUpdateGift = async (data: GiftFormData) => {
    if (!editingGiftId) return

    try {
      setError(null)
      await updateGift(editingGiftId, data)
      setEditingGiftId(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao atualizar presente'
      setError(message)
      console.error(err)
    }
  }

  const handleDeleteGift = async (id: string) => {
    if (!confirm('Tem certeza que deseja deletar este presente?')) return

    try {
      await deleteGift(id)
    } catch (err) {
      console.error(err)
    }
  }

  const handleLogout = async () => {
    try {
      await signOut()
      localStorage.clear()
      sessionStorage.clear()
      location.reload()
    } catch (err) {
      console.error(err)
    }
  }

  const editingGift = editingGiftId ? gifts.find(g => g.id === editingGiftId) : null

  return (
    <div className="min-h-screen bg-[#0f0f14]">
      <header className="bg-[#181824] shadow">
        <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#f8fafc]">Gerenciar Presentes</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-[#ef4444] text-white rounded-lg hover:bg-[#dc2626] cursor-pointer"
          >
            Sair
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-8 border-b border-[#c4b5fd]">
          <button
            onClick={() => setActiveTab('gifts')}
            className={`px-4 py-2 font-medium cursor-pointer ${
              activeTab === 'gifts'
                ? 'border-b-2 border-[#8b5cf6] text-[#8b5cf6]'
                : 'text-[#cbd5e1] hover:text-[#f8fafc]'
            }`}
          >
            Gerenciar Presentes
          </button>
          <button
            onClick={() => setActiveTab('selections')}
            className={`px-4 py-2 font-medium cursor-pointer ${
              activeTab === 'selections'
                ? 'border-b-2 border-[#8b5cf6] text-[#8b5cf6]'
                : 'text-[#cbd5e1] hover:text-[#f8fafc]'
            }`}
          >
            Ver Seleções
          </button>
        </div>

        {activeTab === 'gifts' ? (
          <div className="space-y-8">
            {showCreateForm || editingGift ? (
              <div className="bg-[#181824] rounded-lg shadow p-6">
                <h2 className="text-xl font-bold mb-4 text-[#f8fafc]">
                  {editingGift ? 'Editar Presente' : 'Criar Novo Presente'}
                </h2>
                {error && (
                  <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded text-red-400 text-sm">
                    {error}
                  </div>
                )}
                <GiftForm
                  gift={editingGift}
                  onSubmit={editingGift ? handleUpdateGift : handleCreateGift}
                />
                <button
                  onClick={() => {
                    setShowCreateForm(false)
                    setEditingGiftId(null)
                    setError(null)
                  }}
                  className="mt-4 px-4 py-2 text-[#cbd5e1] hover:text-[#f8fafc] cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowCreateForm(true)}
                className="px-6 py-3 bg-[#8b5cf6] text-white rounded-lg hover:bg-[#7c3aed] cursor-pointer"
              >
                + Adicionar Presente
              </button>
            )}

            {loading ? (
              <div className="text-center py-8 text-[#f8fafc]">Carregando...</div>
            ) : gifts.length === 0 ? (
              <div className="text-center py-8 text-[#cbd5e1]">
                Nenhum presente cadastrado ainda.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gifts.map(gift => (
                  <div key={gift.id} className="bg-[#181824] rounded-lg shadow overflow-hidden">
                    {gift.photo_url && (
                      <div className="w-full h-40 bg-[#c4b5fd] overflow-hidden">
                        <img
                          src={gift.photo_url}
                          alt={gift.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2 text-[#f8fafc]">{gift.name}</h3>
                      <div className="text-sm text-[#cbd5e1] mb-4">
                        <p>
                          Total: <strong>{gift.total_quantity}</strong>
                        </p>
                        <p>
                          Disponível: <strong>{gift.remaining_quantity}</strong>
                        </p>
                        <p>
                          Escolhidos:{' '}
                          <strong>{gift.total_quantity - gift.remaining_quantity}</strong>
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingGiftId(gift.id)}
                          className="flex-1 px-3 py-2 bg-[#8b5cf6] text-white rounded hover:bg-[#7c3aed] text-sm cursor-pointer"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteGift(gift.id)}
                          className="flex-1 px-3 py-2 bg-[#ef4444] text-white rounded hover:bg-[#dc2626] text-sm cursor-pointer"
                        >
                          Deletar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-[#181824] rounded-lg shadow p-6">
            <SelectionsList />
          </div>
        )}
      </div>
    </div>
  )
}
