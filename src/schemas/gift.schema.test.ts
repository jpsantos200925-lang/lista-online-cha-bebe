import { describe, it, expect } from 'vitest'
import { giftSchema } from './gift.schema'

describe('giftSchema', () => {
  it('accepts valid gift data', () => {
    const data = {
      name: 'Fraldas Pampers',
      total_quantity: 5,
    }
    expect(() => giftSchema.parse(data)).not.toThrow()
  })

  it('requires name', () => {
    const data = {
      name: '',
      total_quantity: 5,
    }
    expect(() => giftSchema.parse(data)).toThrow()
  })

  it('requires positive quantity', () => {
    const data = {
      name: 'Fraldas',
      total_quantity: 0,
    }
    expect(() => giftSchema.parse(data)).toThrow()
  })

  it('accepts optional photo_url', () => {
    const data = {
      name: 'Fraldas',
      total_quantity: 5,
      photo_url: 'https://example.com/photo.jpg',
    }
    expect(() => giftSchema.parse(data)).not.toThrow()
  })
})
