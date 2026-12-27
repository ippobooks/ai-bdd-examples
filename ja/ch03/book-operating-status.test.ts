// 3.5 節の独立した二つのテストの抜粋。仕様との照合用。
// テスト環境、データベース、ヘルパー関数の設定を省略。単体実行不可。
//
// book(id) は販売中の本を 1 冊作成する。
// change(id, next, expected, reason) で管理者が本の状態を変更する。
// next は変更後の状態、expected は変更前に想定する状態。reason は任意。

// 抜粋 1　著者と管理者によるアクセスの再開
// as('authenticated', owner, ...) は著者として SQL を実行する。
// 1. プラットフォームのアクセス制限を設け、本へのアクセスを停止する
await book('platform-book');
await db.exec(`
  insert into public.author_book_platform_restrictions
    (book_id, restriction, reason, changed_by)
  values
    ('platform-book', 'access_blocked', 'Moderation', '${admin}')
`);
await change('platform-book', 'access_stopped', 'listed', 'Public');

// 2. 著者本人が販売停止に戻そうとする。拒否されるはず（restricted）
const byOwner = await as('authenticated', owner, `
  select public.set_my_book_operating_status(
    'platform-book', 'unlisted', 'access_stopped', 'Fixed'
  ) as result
`);
expect(byOwner.rows[0].result).toBe('restricted');

// 3. 管理者が販売停止に戻す。成功（updated）し、制限も解除される（none）
expect(
  await change('platform-book', 'unlisted', 'access_stopped', 'OK')
).toBe('updated');
const row = (await db.query(`
  select restriction from public.author_book_platform_restrictions
  where book_id = 'platform-book'
`)).rows[0];
expect(row.restriction).toBe('none');

// 抜粋 2　読者 B による新規注文とクーポンの引き換え
// buyer はこの本をまだ購入していない読者 B を表す。
// checkout は新規注文、redeem_book_coupon はクーポンの引き換え。
// BOOK_NOT_PURCHASABLE は現在この本を購入できないことを示す。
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
