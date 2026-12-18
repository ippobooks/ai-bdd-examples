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

test('同一筆付款成功通知被重送', () => {
  // Given：訂單已付款，並記下一筆付款事件與一份已購權益
  const order = createPaidOrder('book-1', 'event-1')

  // When：再次收到同一筆付款成功通知
  completePayment(order, 'event-1')

  // Then：訂單仍是已付款，付款事件與已購權益都不會增加
  expect(order.status).toBe('paid')
  expect(order.events).toHaveLength(1)
  expect(order.entitlements).toEqual(['book-1'])
})
