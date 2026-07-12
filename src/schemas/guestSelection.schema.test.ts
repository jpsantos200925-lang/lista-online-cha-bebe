import { describe, it, expect } from 'vitest'
import { guestNameSchema } from './guestSelection.schema'

describe('guestNameSchema', () => {
  it('accepts valid guest name', () => {
    const data = {
      guest_name: 'Maria Silva',
    }
    expect(() => guestNameSchema.parse(data)).not.toThrow()
  })

  it('requires guest name', () => {
    const data = {
      guest_name: '',
    }
    expect(() => guestNameSchema.parse(data)).toThrow()
  })

  it('validates max length', () => {
    const data = {
      guest_name: 'a'.repeat(101),
    }
    expect(() => guestNameSchema.parse(data)).toThrow()
  })
})
