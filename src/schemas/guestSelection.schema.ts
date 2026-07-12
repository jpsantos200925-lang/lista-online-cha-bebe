import { z } from 'zod'

export const guestNameSchema = z.object({
  guest_name: z.string().min(1, 'Nome é obrigatório').max(100, 'Nome muito longo'),
})

export type GuestNameFormData = z.infer<typeof guestNameSchema>
