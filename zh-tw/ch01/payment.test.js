import { it, expect } from 'vitest'

function completePayment(order, eventId) {
  if (order.events.includes(eventId)) return

  order.status = 'paid'
  order.events.push(eventId)
  order.entitlements.push(order.book)
}

it('同一筆付款成功通知被重送', () => {
  const order = {
    book: 'book-1',
    status: 'pending',
    events: [],
    entitlements: []
  }

  completePayment(order, 'event-1')
  completePayment(order, 'event-1')

  expect(order.status).toBe('paid')
  expect(order.events).toHaveLength(1)
  expect(order.entitlements).toEqual(['book-1'])
})
