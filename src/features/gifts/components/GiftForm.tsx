import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { giftSchema, type GiftFormData, CATEGORIES } from '@/schemas/gift.schema'
import type { Gift } from '@/types'

interface GiftFormProps {
  gift?: Gift
  onSubmit: (data: GiftFormData) => Promise<void>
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
      category: gift?.category || 'todos',
      description: gift?.description || '',
      price: gift?.price || undefined,
    },
  })

  const photoFileList = watch('photo_file')
  const photoFile =
    photoFileList && photoFileList instanceof FileList && photoFileList.length > 0
      ? photoFileList[0]
      : null
  const previewUrl = photoFile ? URL.createObjectURL(photoFile) : null

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  const onSubmitForm = async (data: GiftFormData) => {
    await onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1 text-[#f8fafc]">Nome do Presente</label>
        <input
          type="text"
          {...register('name')}
          className="w-full px-3 py-2 border border-[#c4b5fd] bg-[#0f0f14] text-[#f8fafc] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b5cf6]"
          placeholder="ex: Fraldas Pampers"
        />
        {errors.name && <p className="text-[#ef4444] text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium mb-1 text-[#f8fafc]">Quantidade Total</label>
          <input
            type="number"
            {...register('total_quantity', { valueAsNumber: true })}
            className="w-full px-3 py-2 border border-[#c4b5fd] bg-[#0f0f14] text-[#f8fafc] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b5cf6]"
            placeholder="5"
            min="1"
          />
          {errors.total_quantity && (
            <p className="text-[#ef4444] text-sm mt-1">{errors.total_quantity.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 text-[#f8fafc]">Categoria</label>
          <select
            {...register('category')}
            className="w-full px-3 py-2 border border-[#c4b5fd] bg-[#0f0f14] text-[#f8fafc] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b5cf6]"
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat} className="bg-[#0f0f14]">
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-[#ef4444] text-sm mt-1">{errors.category.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 text-[#f8fafc]">Preço (opcional)</label>
        <input
          type="number"
          step="0.01"
          {...register('price', {
            setValueAs: v => (v === '' || v === null || Number.isNaN(Number(v)) ? null : Number(v)),
          })}
          className="w-full px-3 py-2 border border-[#c4b5fd] bg-[#0f0f14] text-[#f8fafc] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b5cf6]"
          placeholder="99.90"
          min="0"
        />
        {errors.price && <p className="text-[#ef4444] text-sm mt-1">{errors.price.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 text-[#f8fafc]">
          Descrição (opcional)
        </label>
        <textarea
          {...register('description')}
          className="w-full px-3 py-2 border border-[#c4b5fd] bg-[#0f0f14] text-[#f8fafc] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b5cf6] resize-none"
          placeholder="Detalhes sobre o presente..."
          rows={3}
        />
        {errors.description && (
          <p className="text-[#ef4444] text-sm mt-1">{errors.description.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 text-[#f8fafc]">
          Foto do Presente (opcional)
        </label>
        <input
          type="file"
          accept="image/*"
          {...register('photo_file')}
          className="w-full px-3 py-2 border border-[#c4b5fd] bg-[#0f0f14] text-[#f8fafc] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b5cf6]"
        />
        {errors.photo_file && (
          <p className="text-[#ef4444] text-sm mt-1">{errors.photo_file.message as string}</p>
        )}
        {previewUrl && (
          <div className="mt-2 max-w-xs">
            <img src={previewUrl} alt="Preview" className="w-full h-32 object-cover rounded-lg" />
          </div>
        )}
        {gift?.photo_url && !previewUrl && (
          <div className="mt-2 max-w-xs">
            <img
              src={gift.photo_url}
              alt={gift.name}
              className="w-full h-32 object-cover rounded-lg"
            />
            <p className="text-xs text-[#cbd5e1] mt-1">Foto atual</p>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting || isLoading}
        className="w-full bg-[#8b5cf6] text-white py-2 rounded-lg font-medium hover:bg-[#7c3aed] disabled:bg-[#333] cursor-pointer disabled:cursor-not-allowed"
      >
        {isSubmitting || isLoading ? 'Salvando...' : gift ? 'Atualizar Presente' : 'Criar Presente'}
      </button>
    </form>
  )
}
