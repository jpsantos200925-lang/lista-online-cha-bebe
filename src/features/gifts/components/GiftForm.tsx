import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { giftSchema, type GiftFormData } from '@/schemas/gift.schema'
import type { Gift } from '@/types'

interface GiftFormProps {
  gift?: Gift
  onSubmit: (data: GiftFormData & { photo_url?: string }) => Promise<void>
  isLoading?: boolean
}

export function GiftForm({ gift, onSubmit, isLoading = false }: GiftFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<GiftFormData>({
    resolver: zodResolver(giftSchema),
    defaultValues: {
      name: gift?.name || '',
      total_quantity: gift?.total_quantity || 1,
      photo_url: gift?.photo_url || '',
    },
  })

  const onSubmitForm = async (data: GiftFormData) => {
    await onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Nome do Presente</label>
        <input
          type="text"
          {...register('name')}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="ex: Fraldas Pampers"
        />
        {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Quantidade Total</label>
        <input
          type="number"
          {...register('total_quantity', { valueAsNumber: true })}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="5"
          min="1"
        />
        {errors.total_quantity && <p className="text-red-600 text-sm mt-1">{errors.total_quantity.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">URL da Foto (opcional)</label>
        <input
          type="url"
          {...register('photo_url')}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="https://..."
        />
        {watch('photo_url') && (
          <div className="mt-2 max-w-xs">
            <img src={watch('photo_url')} alt="Preview" className="w-full h-32 object-cover rounded-lg" onError={(e) => (e.currentTarget.style.display = 'none')} />
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting || isLoading}
        className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400"
      >
        {isSubmitting || isLoading ? 'Salvando...' : gift ? 'Atualizar Presente' : 'Criar Presente'}
      </button>
    </form>
  )
}
