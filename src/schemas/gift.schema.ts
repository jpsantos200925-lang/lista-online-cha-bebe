import { z } from 'zod'

export const giftSchema = z.object({
  name: z.string().min(1, 'Nome do presente é obrigatório').max(200),
  total_quantity: z.number().int('Quantidade deve ser um número inteiro').positive('Quantidade deve ser maior que 0'),
  photo_url: z.string().optional(),
})

export type GiftFormData = z.infer<typeof giftSchema>
