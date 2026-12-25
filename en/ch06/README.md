# Chapter 6. Try BDD in your project

Have a business rule you’re about to change? Pick an example where the outcome will change and another where it should stay the same. Use both to confirm the requirements with your colleagues and to check whether the change works.

If you don’t have a project handy, try the [shipping address exercise](#shipping-address-exercise) below.

## Try it in your own project

On GitHub, open a file below and select **Raw** to copy the Markdown source. If you already have project instructions or a PR template, add just the parts that fit.

1. **Clarify the requirement.** Choose a prompt in [prompts.md](prompts.md). Replace the text in brackets with your requirement or filename. If two approaches fit all your examples, ask AI for an example that distinguishes them. Decide on the expected result with someone who knows the business.
2. **Agree on who does what.** Use [AGENTS.template.md](AGENTS.template.md) to add relevant instructions to your project’s `AGENTS.md` or another AI instructions file. Update the paths to the specifications and test table. If you have no table, ask AI to use the actions and expected results in the scenarios to find tests and list the filenames and test names.
3. **Update the specification, tests, and code.** Put the agreed examples in the specification. Add tests first and run them against the original code. Make sure the check you expect to fail really does fail. Then change the code, rerun the tests, and check the results of both examples.
4. **Prepare for review.** Start a fresh conversation and use [Check for outdated specifications](prompts.md#check-for-outdated-specifications) to review the changed files. Use [pull_request_template.md](pull_request_template.md) to describe the change. Even if you don’t usually use PRs, ask yourself one question. If you reverted the code, which check would fail?

If you find yourself repeating the same prompt, try these three [BDD skills](https://github.com/ippobooks/bdd-skills). The [coupon exercise](https://github.com/ippobooks/bdd-skills/blob/main/examples/coupon/README.md) shows how to verify a counterexample that AI suggests—all you need is Node.js.

## Shipping address exercise

“Customers can change their own shipping address before the order ships.” Would customer service and the warehouse agree on what “before the order ships” means?

The three prompts below use the [BDD skills](https://github.com/ippobooks/bdd-skills) from Section 6.3. If you haven’t installed them, skip the opening words naming the skill, such as “Use bdd-discovery to.” Paste one prompt at a time and read AI’s answer before moving on.

### Run the original tests

Install Node.js and copy [address.cjs](address.cjs) into an empty folder. Keep the original for comparison later. Run this command in the practice folder. The exercise uses only the built-in Node.js assertions. No additional packages are needed.

```sh
node address.cjs
```

There’s no output when both checks pass. A return value of `true` from `canChangeAddress` means the customer can change the address without help.

### Explore what “before the order ships” means

Start a fresh conversation with just the original `address.cjs` and the prompt below. Leave the rest of this README out of the conversation.

```text
Use bdd-discovery to help us clarify this requirement.
“Customers can change their own shipping address before the order ships.”
Read address.cjs. What can we tell from the code?
Give one example of an order where customer service and the warehouse
might disagree. How would each answer? Who should we ask, and what
do we need to confirm? Leave the decision to the store.
Don’t change any files yet.
```

Does AI point out that the code checks only `shipped` and that this file doesn’t tell us what sets it to `true`? If AI doesn’t mention the shipping label, ask, “The label’s already printed, but the package is still in the warehouse. Can the customer change the address without help?” Even if the system accepts the new address, which address is on the package?

### Write the agreed examples into a specification

Suppose you’ve confirmed the following rules with customer service and the warehouse. Paste this prompt into the same conversation.

```text
Use bdd-formulation to create shipping-address.feature.
We’ve agreed that an order ships when the carrier takes the package.
Before shipment, customers can change their own shipping address
if the label hasn’t been printed yet.
If the label is printed but the order hasn’t shipped, customers
must contact customer service and can’t change the address themselves.
Once the order ships, customers can’t change it themselves either.
Write all three examples in English using Gherkin.
Create only the specification. Leave address.cjs unchanged for now.
```

If AI can’t access your files, paste the contents and ask for a draft you can save yourself. Check the specification against each row below. The first two orders differ only in whether the label has been printed. Did AI give them different outcomes? We haven’t decided how customer service will replace a label after taking a request.

| Order status | Shipping label | Can customers change the address themselves? |
| --- | --- | --- |
| Not shipped | Not printed | Yes |
| Not shipped | Printed | No |
| Shipped | Unspecified in the original test | No |

### Change the tests first, then the code

Ask AI to change only the assertions in `address.cjs`. Use `labelPrinted` to indicate whether the shipping label has been printed. Split the original check for orders that haven’t shipped into the first two cases above. Keep the last check. Here’s one way to write the second check.

```js
assert.equal(
  canChangeAddress({ shipped: false, labelPrinted: true }),
  false
);
```

1. **Red.** Keep the original `canChangeAddress` and run `node address.cjs`. With the checks in table order, the second check fails. The actual result is `true`, but you expected `false`. Execution stops there, so the third check hasn’t run. Save the failure message.
2. **Green.** Once you’ve confirmed that the original function checks only the shipping status, ask AI to change just `canChangeAddress`. Make sure all three assertions are unchanged and run the same command again. When all three pass, there’s no output.

### Review in a fresh conversation

Start a new conversation. Provide the original and revised versions of `address.cjs` (label each one), the new `shipping-address.feature`, and the results of both runs. The prompt includes the agreed rule so AI can check the changes independently.

```text
Use bdd-review to compare the specification, code, and tests.
Don’t edit any files. We’ve agreed that an order ships when the
carrier takes the package. Customers can change their own address
only if the order hasn’t shipped and the label hasn’t been printed.
Compare the two versions. Which example changed its outcome?
For each of the three examples, point to the assertion that checks it.
If the function checked only whether the label had been printed
and ignored shipping status, which check would fail?
Distinguish predictions from observed test results.
```

Check AI’s answer. In the practice copy, temporarily change the function’s return statement to `return !order.labelPrinted;` and run the tests again. The first two checks pass, but the third fails. The original shipped order has no `labelPrinted` field. In JavaScript, reading that field gives us `undefined`. Applying `!` turns it into `true`, so the function would let the customer change the address. Restore the function and check that all three tests pass again.

Finally, use the [PR template](pull_request_template.md) to explain which orders we handle differently and which we handle as before. These checks can tell us whether customers can change their own addresses. To find out whether fewer packages go to the wrong address, what data would you check after release?
