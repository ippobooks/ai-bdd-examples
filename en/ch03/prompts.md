# Chapter 3 exercise prompts

Give AI [book-access.feature](book-access.feature) and [book-operating-status.test.ts](book-operating-status.test.ts) together. Copy the prompt for the exercise you want to try.

## Can Reader B buy the book?

```text
Compare the Scenario Outline and Examples in the Gherkin specification
with Excerpt 2 in the test file. Look only at Reader B placing an order
or redeeming a coupon when the book is off sale or access is suspended.

The second argument to change is the new status. unlisted means off
sale and access_stopped means access suspended. checkout creates an
order and redeem_book_coupon redeems a coupon.

Assume both calls to change succeeded. Work back from each expect to
the most recent call to change to identify the book’s status. Then see
which action that expect checks.

Make a table of the four combinations. Include the book status, action,
expected result from the specification and matching expect code in each
row. If you can’t find a check, write “No check found in this excerpt.”
Don’t make assumptions about other tests.
```

## Permissions for authors and administrators

```text
Compare “Only an administrator can lift a platform restriction” with
Excerpt 1 in the test file.

The author and the administrator try to restore access in turn. For
each attempt list the expected results, the matching expect code and
the values the code actually checks.

Distinguish the function’s return value, the book’s status and the
platform restriction. Which results does the code check with a direct
database query? Which can you only infer from the return value?
If you can’t find a check, write “No check found in this excerpt.”
Use only the code provided. Don’t make assumptions about other tests.
```
