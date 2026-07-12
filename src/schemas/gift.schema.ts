import { z } from 'zod'

const CATEGORIES = ['todos', 'higiene', 'quarto', 'roupinhas', 'passeio'] as const

export const giftSchema = z.object({
  name: z.string().min(1, 'Nome do presente é obrigatório').max(200),
  total_quantity: z
    .number()
    .int('Quantidade deve ser um número inteiro')
    .positive('Quantidade deve ser maior que 0'),
  category: z.enum(CATEGORIES, { message: 'Categoria inválida' }),
  description: z
    .string()
    .max(1000, 'Descrição não pode ter mais de 1000 caracteres')
    .optional()
    .or(z.literal(''))
    .nullable(),
  price: z.number().min(0, 'Preço não pode ser negativo').optional().nullable(),
  photo_file: z.instanceof(FileList).optional().or(z.instanceof(File).optional()),
})

export type GiftFormData = z.infer<typeof giftSchema>
export { CATEGORIES }
