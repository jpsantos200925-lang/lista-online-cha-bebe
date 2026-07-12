import { http, HttpResponse } from 'msw'

const SUPABASE_URL = 'http://localhost:54321'

const giftFixtures = [
  {
    id: '550e8400-e29b-41d4-a716-446655440000',
    user_id: 'user-123',
    name: 'Fraldas Pampers',
    photo_url: null,
    total_quantity: 5,
    remaining_quantity: 3,
    created_at: new Date().toISOString(),
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    user_id: 'user-123',
    name: 'Lenços Umedecidos',
    photo_url: null,
    total_quantity: 2,
    remaining_quantity: 0,
    created_at: new Date().toISOString(),
  },
]

export const handlers = [
  http.get(`${SUPABASE_URL}/rest/v1/gifts`, () => {
    return HttpResponse.json(giftFixtures)
  }),

  http.post(`${SUPABASE_URL}/rest/v1/gifts`, () => {
    return HttpResponse.json([giftFixtures[0]], { status: 201 })
  }),

  http.get(`${SUPABASE_URL}/rest/v1/guest_selections`, () => {
    return HttpResponse.json([])
  }),

  http.post(`${SUPABASE_URL}/rest/v1/rpc/select_gift`, () => {
    return HttpResponse.json(
      {
        id: '660e8400-e29b-41d4-a716-446655440000',
        guest_token: 'token-123',
        guest_name: 'Maria Silva',
        gift_id: giftFixtures[0].id,
        created_at: new Date().toISOString(),
      },
      { status: 201 }
    )
  }),
]
