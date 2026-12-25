Feature: Ebook refunds and purchase entitlements
  Eligible readers can request a refund under the seven-day
  satisfaction guarantee.
  They keep the original entitlement until the refund is complete.
  If another order grants access, they can still read and download
  the book after the refund.

  Scenario: A reader requests a first refund within the time limit
    Given the reader has paid for their first copy of the book
    And at most seven days have passed since they got the entitlement
    And the reader can read the book online and download the EPUB
    When the reader requests a refund
    Then the refund request should be pending
    And the order should remain paid
    And the reader should retain online reading and EPUB download rights

  Scenario: A reader submits the same refund request twice
    Given a refund request for the order is already pending
    When the reader requests a refund again
    Then the system should not create a second refund request
    And the original request should remain pending

  Scenario: The seven-day period has expired
    Given the reader got the entitlement more than seven days ago
    When the reader requests a refund
    Then the system should reject the request
    And the order should remain paid
    And the reader’s entitlement should remain valid

  Scenario: The refunded order was the only source of access
    Given the reader has requested a refund
    And the provider has confirmed the refund or authorization reversal
    And only this order grants the reader an entitlement to the book
    When an administrator completes the refund in Ippo Books
    Then the refund should be marked as complete
    And the order should be marked as refunded
    And the order should no longer grant access through the bookshelf
    And the reader should no longer be able to open paid chapters
    And the reader should lose EPUB download access at Ippo Books

  Scenario: Another paid order still grants access after a refund
    Given the reader has requested a refund
    And the provider has confirmed the refund or authorization reversal
    And another valid paid order gives the reader the same book
    When an administrator completes the refund in Ippo Books
    Then the order being refunded should be marked as refunded
    And the reader should still be able to read the book online
    And the reader should still be able to download the EPUB

  Scenario: The reader has used the seven-day guarantee for this book
    Given the reader got a refund under the seven-day guarantee
    And the reader later bought the same book again
    When the reader requests another refund under the same guarantee
    Then the system should reject the request
    And the new order should remain paid
    And the reader’s entitlement should remain valid
