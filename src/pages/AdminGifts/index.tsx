import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGifts, GiftForm } from '@/features/gifts'
import { SelectionsList } from '@/features/selections'
import { signOut } from '@/features/auth'
import type { GiftFormData } from '@/schemas/gift.schema'

export default function AdminGifts() {
  const navigate = useNavigate()
  const { gifts, createGift, updateGift, deleteGift, loading } = useGifts()
  const [editingGiftId, setEditingGiftId] = useState<string | null>(null)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [activeTab, setActiveTab] = useState<'gifts' | 'selections'>('gifts')

  const handleCreateGift = async (data: GiftFormData & { photo_url?: string }) => {
    try {
      await createGift(data)
      setShowCreateForm(false)
    } catch (err) {
      console.error(err)
    }
  }

  const handleUpdateGift = async (data: GiftFormData & { photo_url?: string }) => {
    if (!editingGiftId) return

    try {
      await updateGift(editingGiftId, data)
      setEditingGiftId(null)
    } catch (err) {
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
      navigate('/admin/login')
    } catch (err) {
      console.error(err)
    }
  }

  const editingGift = editingGiftId ? gifts.find((g) => g.id === editingGiftId) : null

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Gerenciar Presentes</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Sair
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-8 border-b">
          <button
            onClick={() => setActiveTab('gifts')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'gifts'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Gerenciar Presentes
          </button>
          <button
            onClick={() => setActiveTab('selections')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'selections'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Ver Seleções
          </button>
        </div>

        {activeTab === 'gifts' ? (
          <div className="space-y-8">
            {showCreateForm || editingGift ? (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-bold mb-4">
                  {editingGift ? 'Editar Presente' : 'Criar Novo Presente'}
                </h2>
                <GiftForm
                  gift={editingGift}
                  onSubmit={editingGift ? handleUpdateGift : handleCreateGift}
                />
                <button
                  onClick={() => {
                    setShowCreateForm(false)
                    setEditingGiftId(null)
                  }}
                  className="mt-4 px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowCreateForm(true)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                + Adicionar Presente
              </button>
            )}

            {loading ? (
              <div className="text-center py-8">Carregando...</div>
            ) : gifts.length === 0 ? (
              <div className="text-center py-8 text-gray-600">Nenhum presente cadastrado ainda.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gifts.map((gift) => (
                  <div key={gift.id} className="bg-white rounded-lg shadow overflow-hidden">
                    {gift.photo_url && (
                      <div className="w-full h-40 bg-gray-200 overflow-hidden">
                        <img
                          src={gift.photo_url}
                          alt={gift.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2">{gift.name}</h3>
                      <div className="text-sm text-gray-600 mb-4">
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
                          className="flex-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteGift(gift.id)}
                          className="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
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
          <div className="bg-white rounded-lg shadow p-6">
            <SelectionsList />
          </div>
        )}
      </div>
    </div>
  )
}
