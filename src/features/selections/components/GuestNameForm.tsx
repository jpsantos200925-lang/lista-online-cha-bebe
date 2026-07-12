import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { guestNameSchema, type GuestNameFormData } from '@/schemas/guestSelection.schema'

interface GuestNameFormProps {
  onSubmit: (data: GuestNameFormData) => void
  isSubmitting?: boolean
  error?: string | null
}

export function GuestNameForm({ onSubmit, isSubmitting = false, error }: GuestNameFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GuestNameFormData>({
    resolver: zodResolver(guestNameSchema),
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h2 className="text-2xl font-bold text-[#f8fafc]">Qual é seu nome?</h2>

      <div>
        <label className="block text-sm font-medium mb-1 text-[#f8fafc]">Seu Nome</label>
        <input
          type="text"
          {...register('guest_name')}
          className="w-full px-3 py-2 border border-[#c4b5fd] bg-[#0f0f14] text-[#f8fafc] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b5cf6]"
          placeholder="ex: Maria Silva"
          autoFocus
        />
        {errors.guest_name && (
          <p className="text-[#ef4444] text-sm mt-1">{errors.guest_name.message}</p>
        )}
      </div>

      {error && (
        <div className="bg-[#ef4444]/10 border border-[#ef4444] text-[#ef4444] px-3 py-2 rounded-lg">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#8b5cf6] text-white py-2 rounded-lg font-medium hover:bg-[#7c3aed] disabled:bg-[#333] cursor-pointer disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Confirmando...' : 'Confirmar Presente'}
      </button>
    </form>
  )
}
