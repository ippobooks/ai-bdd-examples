Feature: Payments and purchase entitlements
  After paying, readers get the reading and download rights they bought.
  Ippo Books delivers only on server-verified payment notifications.

  Scenario: A valid payment confirmation completes the order and delivery
    Given a reader has a pending order for NT$399
    And it includes an ebook for online reading and EPUB download
    And the reader has no entitlement to the book yet
    When Ippo Books gets a signature-verified NT$399 payment confirmation
    Then the order should be marked as paid
    And the reader should see the book on their bookshelf
    And the reader should be able to open paid chapters
    And the reader should be able to download the EPUB

  Scenario: The same payment confirmation arrives twice
    Given the payment completed the order and created an entitlement
    When the provider resends the same payment confirmation
    Then the order should remain paid
    And the system should have just one matching payment event
    And the order should still account for just one entitlement

  Scenario: The payment notification has an invalid signature
    Given a reader has an order awaiting payment
    And the reader has no entitlement to the book yet
    When Ippo Books receives a payment confirmation with a bad signature
    Then the order should still be awaiting payment
    And the reader should receive no entitlement to the book

  Scenario: The amount in the notification does not match the order
    Given a reader has a pending order for NT$399
    And the reader has no entitlement to the book yet
    When Ippo Books gets a signature-verified NT$299 payment confirmation
    Then the order should still be awaiting payment
    And the reader should receive no entitlement to the book

  Scenario: The browser reports success before server confirmation
    Given a reader has an order awaiting payment
    And Ippo Books has yet to process a verified payment confirmation
    When the reader returns to Ippo Books from the provider’s payment page
    Then the site should not treat the order as paid
    And the reader should receive no entitlement to the book
