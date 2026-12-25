# Chapter 3. Ask AI to compare an examples table with tests

Once a book goes off sale, Reader B, who hasn’t bought it, can neither place a new order nor redeem a coupon. If the store then suspends access, it should refuse both requests, too. Two statuses, two actions. How many combinations does the test code actually check?

This is the exercise in Section 3.5 of *AI + BDD in Practice*. You need only the files in this folder. There’s no need to install a test runner or run any code.

## Check for yourself first

1. Open [book-access.feature](book-access.feature). Read `Background`, then substitute the “off sale” and “access suspended” rows from `Examples` into `Scenario Outline` one at a time. Look only at the results for B.
2. Find Excerpt 2 in [book-operating-status.test.ts](book-operating-status.test.ts). The second argument to `change` is the new status. `unlisted` means off sale and `access_stopped` means access suspended.
3. Assume both calls to `change` succeeded. Work back from each `expect` in Excerpt 2 to the most recent call to `change`. What was the book’s status? Did the code check placing an order (`checkout`) or redeeming a coupon (`redeem_book_coupon`)?

## Ask AI to check

Attach both files to the same message and paste in the first prompt from [prompts.md](prompts.md). If your tool doesn’t accept those extensions, paste the contents of both files instead.

<details>
<summary>When you’re done, expand this section to check your answer</summary>

All three `expect` statements in Excerpt 2 check that the operation fails because the book isn’t available for purchase (`BOOK_NOT_PURCHASABLE`).

| Book status | Place a new order | Redeem a coupon |
| --- | --- | --- |
| Off sale | First `expect` | Second `expect` |
| Access suspended | Third `expect` | No check found in this excerpt |

After the second call to `change`, the code calls only `checkout`. The one call to `redeem_book_coupon` comes while the book is off sale. This excerpt never checks whether B can redeem a coupon after access is suspended. We can’t tell from the excerpt whether another test checks it.

</details>

## Further practice

Try the [second prompt](prompts.md#permissions-for-authors-and-administrators) on Excerpt 1 and the last scenario in the specification. The author and the administrator try to restore access in turn. Which results does the code check for each attempt?

The two tests use different books. The file preserves the code in the book but omits the database setup and helper implementations. It won’t run on its own.

## Comparing Gherkin versions in Sections 3.2 and 3.3

- For Section 3.2, read the two scenarios [before extracting shared preconditions](before-background.feature), then compare the [version with Background](with-background.feature). What’s the status of the book when the second scenario starts?
- For Section 3.3, expand the “access suspended” row in the [examples table](book-access.feature) and compare your answer with the [three expanded scenarios](expanded.feature).
