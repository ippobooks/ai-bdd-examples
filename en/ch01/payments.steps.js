// Section 1.4. Compare these steps with the second payment scenario.
// The setup would save the signed notification in this.lastSignedPayload.
// Imports, setup and sendPaymentWebhook are omitted. For reading only.

Given('the payment completed the order and created an entitlement',
  async function () {
    // Setup omitted.
  });

When('the provider resends the same payment confirmation',
  async function () {
    await sendPaymentWebhook(this.lastSignedPayload);
  });
