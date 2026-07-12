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
      <h2 className="text-2xl font-bold">Qual é seu nome?</h2>

      <div>
        <label className="block text-sm font-medium mb-1">Seu Nome</label>
        <input
          type="text"
          {...register('guest_name')}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="ex: Maria Silva"
          autoFocus
        />
        {errors.guest_name && <p className="text-red-600 text-sm mt-1">{errors.guest_name.message}</p>}
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg">{error}</div>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400"
      >
        {isSubmitting ? 'Confirmando...' : 'Confirmar Presente'}
      </button>
    </form>
  )
}
