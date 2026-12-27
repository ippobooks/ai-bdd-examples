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

test('同じ決済成功通知が再送される', () => {
  // Given：注文は支払い済みで、決済イベントと利用権は各1件
  const order = createPaidOrder('book-1', 'event-1')

  // When：同じ決済成功通知をもう一度受け取る
  completePayment(order, 'event-1')

  // Then：支払い済みのまま、決済イベントも利用権も増えない
  expect(order.status).toBe('paid')
  expect(order.events).toHaveLength(1)
  expect(order.entitlements).toEqual(['book-1'])
})
