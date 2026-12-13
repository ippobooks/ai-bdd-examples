// 第 2.4 節的試算測試節錄，供閱讀與比對。
// 省略 Vitest 和輔助函式的設定，無法單獨執行。
// adminClient 模擬查詢結果。預設書籍已上架、優惠碼有效且尚未使用。
// preview 呼叫試算 API。HTTP 422 表示試算遭到拒絕。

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
