import { test, expect } from 'vitest'

function completePayment(order, eventId) {
  if (order.events.includes(eventId)) return

  order.status = 'paid'
  order.events.push(eventId)
  order.entitlements.push(order.book)
}

function createPaidOrder(book, eventId) {
  const order = { book, status: 'pending', events: [], entitlements: [] }
  completePayment(order, eventId)
  return order
}

test('The same payment confirmation arrives twice', () => {
  // Given a paid order with one payment event and one entitlement
  const order = createPaidOrder('book-1', 'event-1')

  // When the same payment confirmation arrives again
  completePayment(order, 'event-1')

  // Then the order stays paid with no extra events or entitlements
  expect(order.status).toBe('paid')
  expect(order.events).toHaveLength(1)
  expect(order.entitlements).toEqual(['book-1'])
})
