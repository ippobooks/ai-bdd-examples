// Two independent test excerpts from Section 3.5 for comparison.
// Test setup, database setup and helpers omitted. Not runnable alone.
//
// book(id) creates a book that’s on sale.
// change(id, next, expected, reason) changes its status as an admin.
// next is the new status, expected the previous one. reason is optional.

// Excerpt 1. An author and an administrator try to restore access.
// as('authenticated', owner, ...) runs SQL as the author.
// 1. Impose a platform restriction and suspend access.
await book('platform-book');
await db.exec(`
  insert into public.author_book_platform_restrictions
    (book_id, restriction, reason, changed_by)
  values
    ('platform-book', 'access_blocked', 'Moderation', '${admin}')
`);
await change('platform-book', 'access_stopped', 'listed', 'Public');

// 2. The owner tries to restore it to off sale. Expect restricted.
const byOwner = await as('authenticated', owner, `
  select public.set_my_book_operating_status(
    'platform-book', 'unlisted', 'access_stopped', 'Fixed'
  ) as result
`);
expect(byOwner.rows[0].result).toBe('restricted');

// 3. The admin succeeds (updated) and lifts the restriction (none).
expect(
  await change('platform-book', 'unlisted', 'access_stopped', 'OK')
).toBe('updated');
const row = (await db.query(`
  select restriction from public.author_book_platform_restrictions
  where book_id = 'platform-book'
`)).rows[0];
expect(row.restriction).toBe('none');

// Excerpt 2. Reader B places an order or redeems a coupon.
// buyer is Reader B, who hasn’t bought the book.
// checkout creates an order. redeem_book_coupon redeems a coupon.
// BOOK_NOT_PURCHASABLE means the book isn’t available for purchase.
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
