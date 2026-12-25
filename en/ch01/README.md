# Chapter 1. What happens when the same payment notification arrives twice?

Start with the first three scenarios in [payments.feature](payments.feature). For each one, find `When`. Read up to see what was true before the event, then down to see what the bookstore should do. You don’t need to install Cucumber for this exercise.

## A duplicate payment notification

Can you catch a duplicate payment entry by checking only the order status? Run a simplified test first, then compare it with the database test from Ippo Books.

### Run a test with Vitest

[payment.test.js](payment.test.js) is the teaching example from Section 1.4. It keeps all the data in memory. With Node.js 24 and npm installed, run this command in the directory containing the file. Specify the filename because this directory also contains a test excerpt that can’t run on its own.

```sh
npx vitest@5.0.3 run payment.test.js
```

1. If `npx` asks whether to install Vitest the first time, enter `y`. Look for `1 passed` in the results.
2. Put `//` at the start of the line `if (order.events.includes(eventId)) return`. Save the file and rerun the test. The order status is still `paid`, but there are now two payment events. Which line in the second scenario in [payments.feature](payments.feature) says there should be only one?
3. Remove the `//`, save the file, and rerun the test. Check that it passes again.

### Compare the database test

The [payment idempotency test excerpt](payment-idempotency.test.ts) comes from `rls.test.ts`, a database test file at Ippo Books. It keeps the two consecutive calls to the payment completion function and the three assertions about order status, payment events, and entitlements. The original test uses NT$469. The book uses NT$399 to illustrate the same rule. The excerpt omits the test setup and other assertions. You can read it and compare the checks, but you can’t run it on its own.

1. What changes for the order and the reader’s entitlement after the first valid payment confirmation?
2. When the same notification arrives again, which two records do you need to check in addition to the order status to find out whether the store processed the payment only once?
3. Compare [payments.steps.js](payments.steps.js) with the second scenario’s `When` step. If you change “resends” to “repeats” in the specification alone, will the step definition still match?

`payments.steps.js` illustrates the step definitions in Section 1.4. It omits the function that sends the notification and the test setup, so it can’t run on its own.

### Try it in VS Code

Install [Cucumber for VS Code](https://marketplace.visualstudio.com/items?itemName=CucumberOpen.cucumber-official). Use **Open Folder** in VS Code to open `ch01`. You can also open the entire companion repository or its `en` directory. If you download only Chapter 1, include `ch01/.vscode/settings.json`.

1. Open `payments.feature` and find the second scenario, “The same payment confirmation arrives twice.” The example provides step definitions only for this scenario’s `Given` and `When`. Expect `Undefined step` for the other steps.
2. Place the cursor on “resends” in the `When` line. Press F12 and see which line in `payments.steps.js` the editor takes you to.
3. Return to `payments.feature`, change “resends” to “repeats,” and save. Does this line now show `Undefined step` too? Restore “resends,” save, and check that F12 takes you back to the original function.

#### If F12 can’t find the step definition

If both `Given` and `When` in the second scenario show `Undefined step`, check the following in order.

1. **Open folder.** When you open `ch01` alone, VS Code doesn’t load workspace settings from its parent directories. Check that `ch01` contains [.vscode/settings.json](.vscode/settings.json).
2. **Search paths.** The `**/*.feature` pattern in `cucumber.features` should find `payments.feature`. The `**/*.steps.js` pattern in `cucumber.glue` should find `payments.steps.js`. If your own project also has step definitions in a file called `steps.mjs`, add `"**/steps.mjs"` to the `cucumber.glue` array and keep the existing patterns.
3. **Step text.** Compare [payments.feature](payments.feature) with [payments.steps.js](payments.steps.js). The text after `When` must match the function’s first argument exactly. If the message doesn’t update after you save, run `Developer: Reload Window` from the Command Palette and try F12 again.

#### What happens if you change the search path?

Open just `ch01` in VS Code and check that F12 finds the definitions of `Given` and `When` in the second scenario. This time, leave the specification and code alone and change only the extension settings.

1. In `.vscode/settings.json`, temporarily set `cucumber.glue` to `["features/**/*.js"]`. Save and run `Developer: Reload Window`.
2. Return to `payments.feature` and try F12 again. Both steps should show `Undefined step` because there’s no `features` directory under `ch01`.
3. Restore `cucumber.glue` to `["**/*.steps.js"]`, save, and reload the window. Check that you can jump to the original definitions of both steps.

For more search patterns, see the [Cucumber extension settings](https://github.com/cucumber/vscode#cucumberglue).

## Buying the same book again after a refund

Compare the first and last scenarios in [refunds.feature](refunds.feature). Two readers request refunds within seven days of purchase. Only one has used the seven-day satisfaction guarantee for this book before. How will the results differ?

## Ask AI to check the specification

Give AI `payments.feature` and the prompt below. Compare its answer with the `Then` step and the two `And` steps in the second scenario. Did it miss anything?

```text
A customer paid once, but the bookstore received the same payment
confirmation twice. Using the specification we provided, list what
the bookstore should check and the expected result of each check.
Can these records alone tell us whether the payment provider charged
the customer only once? Explain why or why not.
```
