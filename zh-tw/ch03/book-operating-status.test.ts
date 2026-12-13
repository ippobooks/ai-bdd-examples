// 第 3 章第 3.5 節的兩段獨立測試節錄，供閱讀與核對規格。
// 省略測試環境、資料庫和輔助函式的設定，無法單獨執行。
//
// book(id) 建立一本已上架的書。
// change(id, next, expected, reason) 由管理員變更書籍狀態。
// next 是新狀態，expected 是預期的原狀態，reason 可省略。

// 片段一：作者和管理員恢復書籍存取
// as('authenticated', owner, ...) 以作者身分執行 SQL。
// 1. 加上平台存取限制，並將書籍設為停止存取
await book('platform-book');
await db.exec(`
  insert into public.author_book_platform_restrictions
    (book_id, restriction, reason, changed_by)
  values
    ('platform-book', 'access_blocked', 'Moderation', '${admin}')
`);
await change('platform-book', 'access_stopped', 'listed', 'Public');

// 2. 作者本人嘗試恢復為已下架 → 必須被拒（restricted）
const byOwner = await as('authenticated', owner, `
  select public.set_my_book_operating_status(
    'platform-book', 'unlisted', 'access_stopped', 'Fixed'
  ) as result
`);
expect(byOwner.rows[0].result).toBe('restricted');

// 3. 管理員恢復為已下架 → 成功（updated），且平台限制解除（none）
expect(
  await change('platform-book', 'unlisted', 'access_stopped', 'OK')
).toBe('updated');
const row = (await db.query(`
  select restriction from public.author_book_platform_restrictions
  where book_id = 'platform-book'
`)).rows[0];
expect(row.restriction).toBe('none');

// 片段二：讀者 B 建立新訂單或兌換優惠碼
// buyer 代表尚未購買這本書的讀者 B。
// checkout 建立新訂單，redeem_book_coupon 兌換優惠碼。
// BOOK_NOT_PURCHASABLE 表示這本書目前不可購買。
await book('checkout-book');
await change('checkout-book', 'unlisted', 'listed');
await expect(checkout('checkout-book'))
  .rejects.toThrow('BOOK_NOT_PURCHASABLE');
await expect(as('service_role', '', `
  select * from public.redeem_book_coupon(
    '${buyer}', 'checkout-book-ebook', 'TESTCODE', ${consent}
  )
`)).rejects.toThrow('BOOK_NOT_PURCHASABLE');

await change('checkout-book', 'access_stopped', 'unlisted');
await expect(checkout('checkout-book'))
  .rejects.toThrow('BOOK_NOT_PURCHASABLE');
