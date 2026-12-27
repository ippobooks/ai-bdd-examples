# Chapter 2 exercise prompts

Give AI [coupons.feature](coupons.feature) and [coupon-preview.before.test.ts](coupon-preview.before.test.ts). Keep the updated version of the test aside until you’re ready to check the results.

## Review the preview tests

```text
Read scenarios 6 and 7 in the coupon specification. One deals with
the redemption limit and the other with the status of the coupon
or book. Check only the price preview. Leave checkout for later.

List each reason for rejection separately. Compare each one with
rejectedCases. For every condition, show the matching test data and
the result that expect actually checks. If there’s no matching data,
mark the condition “No check found in this excerpt.”
Don’t change any code yet.
```

## Add the missing test data

```text
Based on the review, add one set of test data for each missing
condition. Keep the existing entries and the loop. Change only one
condition at a time and explain why.

The original coupon applies to this book. The book is listed by
default. Use bookStatus to specify the status of the book.
The value unlisted means the store has stopped selling the book.
Show us the complete rejectedCases array. No need to run the tests.
```
