// 2.4 節の試算テストからの抜粋。参照・比較用。
// Vitest の設定とヘルパー関数を省略しているため、単体では実行できない。
// adminClient は照会結果を再現する。既定では本は販売中で、クーポンは有効かつ未使用。
// preview は試算 API を呼び出す。HTTP 422 は試算が拒否されたことを示す。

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
