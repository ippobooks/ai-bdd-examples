# Chapter 2. Find gaps in the coupon preview tests

[coupons.feature](coupons.feature) contains the nine scenarios from Chapter 2. It preserves the specification as it stood before the change to the coupon rules in Chapter 4.

## Testing gift code transfers

The [gift code transfer test excerpt](coupon-transfer.test.ts) comes from `rls.test.ts`, a database test file at Ippo Books. Compare the checks in the code with the results described in Section 2.4. A is the designated recipient, B redeems the code, B tries again, and the store then turns down A’s attempt to redeem the same code. The excerpt omits the test setup and helper functions. You can read it, but it won’t run on its own.

## Find the missing conditions

1. Read scenarios 6 and 7. The first deals with a coupon that’s reached its redemption limit. The other lists the reasons a coupon or book might be ineligible. Write down each reason for rejection separately.
2. Open the [original test excerpt](coupon-preview.before.test.ts) and compare your list with the entries in `rejectedCases`. Which conditions have no corresponding test data?
3. Try adding one entry for each missing condition. Change only one condition at a time. You can also give AI the specification and the original test excerpt and try the prompts in [prompts.md](prompts.md).

Both TypeScript files for the preview test are excerpts. They omit the test setup and helper functions, so neither runs on its own. You can complete this exercise just by reading the code.

## Check your work

Open the [updated test excerpt from Section 2.4](coupon-preview.test.ts) and compare the two versions of `rejectedCases`. Which field does each new entry change?

The assertion checks only the HTTP status code returned by the preview API. To confirm that the store also rejects the same coupon at checkout, you’ll need to check the checkout tests separately.
