// 第 2.4 節：贈書碼轉贈測試節錄，來源為 Ippo Books 的 rls.test.ts。
// 保留原始測試內容，省略 describe 外層、測試環境及輔助函式。
// recipient 是原收件人 A，buyer 是實際兌換者 B。
// 測試使用虛構資料，供閱讀與比對，無法單獨執行。

  it('issues privately without granting access or queueing a transaction email, then redeems for a different member',async()=>{
    const recipient=await couponMember(),buyer=await couponMember(),code='A'.repeat(32);
    const id=await issueCoupon(code,recipient);
    expect((await db.query(`select * from public.entitlements where user_id='${recipient}'`)).rows).toEqual([]);
    expect((await db.query(`select * from public.transactional_emails where user_id='${recipient}'`)).rows).toEqual([]);
    expect((await db.query(`select status from public.book_coupon_deliveries where coupon_id='${id}'`)).rows).toEqual([{status:'pending'}]);
    await expect(asUser(buyer,'select * from public.book_coupons')).rejects.toThrow();
    await expect(asUser(buyer,`select * from public.redeem_book_coupon('${buyer}','${couponProduct}','${code}',${couponConsents})`)).rejects.toThrow();
    const result=await redeemCoupon(code.toLowerCase(),buyer),order=result.rows[0];
    expect((await db.query(`select status,total_amount::int,discount_amount=subtotal_amount as full_discount from public.orders where id='${order.created_order_id}'`)).rows)
      .toEqual([{status:'paid',total_amount:0,full_discount:true}]);
    expect((await db.query(`select * from public.payments where order_id='${order.created_order_id}'`)).rows).toEqual([]);
    expect((await db.query(`select source,source_order_item_id is not null as traced from public.entitlements where user_id='${buyer}'`)).rows)
      .toEqual([{source:'purchase',traced:true}]);
    expect((await db.query(`select type,language,status from public.transactional_emails where user_id='${buyer}'`)).rows)
      .toEqual([{type:'order_confirmation',language:'en',status:'pending'}]);
    expect((await db.query(`select redeemed_by::text,issued_to_user_id::text from public.book_coupons where id='${id}'`)).rows)
      .toEqual([{redeemed_by:buyer,issued_to_user_id:recipient}]);
    expect((await redeemCoupon(code,buyer)).rows).toEqual(result.rows);
    await expect(redeemCoupon(code,recipient)).rejects.toThrow('COUPON_UNAVAILABLE');
    expect((await db.query(`select count(*)::int as count from public.orders where user_id='${buyer}'`)).rows).toEqual([{count:1}]);
  });
