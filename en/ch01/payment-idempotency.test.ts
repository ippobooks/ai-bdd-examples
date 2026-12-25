// Section 1.4. Payment idempotency excerpt from Ippo Books' rls.test.ts.
// Only the payment and three assertions are shown. Other assertions,
// refund tests and test setup are omitted. The data is fictional.
// The test name omits the vendor. Calls and assertions are unchanged.
// For reading and comparison only. This excerpt cannot run on its own.

  it('prepares and completes a payment atomically and idempotently', async () => {
    await db.exec(`update public.products set active=true where id='modern-csharp-v2-zh-tw-ebook'`);
    await db.exec('set role service_role');
    try {
      const created = await db.query(`select * from public.create_checkout_order(
        '${bob}',
        'modern-csharp-v2-zh-tw-ebook',
        '{"terms":"2026-09-17","privacy":"2026-09-17","refund_policy":"2026-09-17"}'::jsonb
      )`);
      const orderNumber = (created.rows[0] as any).created_order_number;
      const prepared = await db.query(`select * from public.prepare_newebpay_payment('${bob}', '${orderNumber}')`);
      const merchantOrderNumber = (prepared.rows[0] as any).prepared_merchant_order_number;
      for (let attempt = 0; attempt < 2; attempt++) {
        await db.query(`select * from public.complete_newebpay_payment(
          '${merchantOrderNumber}', 'NP-TEST-1', 469, 'CREDIT',
          'event-success-1', '{"status":"SUCCESS"}'::jsonb
        )`);
      }
      expect((await db.query(`select status from public.orders where order_number='${orderNumber}'`)).rows)
        .toEqual([{ status: 'paid' }]);
      expect((await db.query(`select count(*)::text as count from public.payment_events where event_key='event-success-1'`)).rows)
        .toEqual([{ count: '1' }]);
      expect((await db.query(`select count(*)::text as count from public.entitlements
        where user_id='${bob}' and source='purchase' and active`)).rows)
        .toEqual([{ count: '1' }]);
    } finally { await db.exec('reset role'); }
  });
