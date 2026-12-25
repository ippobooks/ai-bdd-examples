// Section 2.4. Price preview test excerpt for reading and comparison.
// The Vitest setup and helpers are omitted. This cannot run on its own.
// adminClient simulates query results. By default, the book is listed
// and the coupon is valid and unused. preview calls the preview API.
// HTTP 422 means the API rejected the preview.

const productId = 'grid-trading-v2-zh-tw-ebook';
const coupon = {
  id: '11111111-1111-4111-8111-111111111111', product_id: productId,
  code: 'GRID50', checkout_amount: 250, max_redemptions: 2, active: true,
  revoked_at: null, starts_at: null, expires_at: '2099-12-31T15:59:59Z',
};

const rejectedCases = [
  { coupon: { ...coupon, active: false } },
  { coupon: { ...coupon, revoked_at: '2026-01-01T00:00:00Z' } },
  { coupon: { ...coupon, starts_at: '2099-01-01T00:00:00Z' } },
  { coupon: { ...coupon, expires_at: '2020-01-01T00:00:00Z' } },
  { coupon: { ...coupon, product_id: 'another-book-ebook' } },
  { bookStatus: 'unlisted' },
  {
    uses: [
      { orders: { status: 'paid', expires_at: null } },
      {
        orders: {
          status: 'pending',
          expires_at: '2099-01-01T00:00:00Z',
        },
      },
    ],
  },
];

for (const config of rejectedCases) {
  const response = await preview('GRID50', adminClient(config));
  expect(response.status).toBe(422);
}
