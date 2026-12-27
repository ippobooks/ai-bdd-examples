Feature: Ebook coupons and discounts at checkout
  Readers can use a valid coupon to preview or reduce the price of
  a particular ebook at checkout. A coupon can lower the price but
  can never raise the public sale price. We deliberately let members
  pass on coupons sent to them. Redemption depends on the remaining
  uses and the conditions for the coupon to be valid.

  Scenario: Previewing a valid coupon shows a discount without an order
    Given an ebook lists for NT$500 and sells at the regular price
    And a valid coupon GRID50 sets the checkout price at NT$250
    When a signed-in reader previews the price using lowercase grid50
    Then the reader should see NT$500 less NT$250 for a total of NT$250
    And the system should create no order
    And the system should not count the coupon as used

  Scenario: A coupon never raises a lower public sale price
    Given an ebook lists for NT$500 and is on sale for NT$200
    And a valid coupon GRID50 sets the checkout price at NT$250
    When a signed-in reader previews the price or checks out with GRID50
    Then the checkout price should stay at NT$200
    And the coupon discount should be NT$0

  Scenario: A zero-price coupon completes the order and delivers the book
    Given a valid coupon sets the checkout price for the book at NT$0
    And the reader has no entitlement to the book yet
    When a signed-in reader checks out with the zero-price coupon
    Then the order should be paid at once without a payment provider
    And the reader should get online reading and download rights at once

  Scenario: Repeat requests by the same reader count as one use
    Given the reader used the coupon on a paid or unexpired pending order
    When the same reader submits checkout again with the same code
    Then the system should return the existing order
    And the system should not deduct another use of the coupon

  Scenario: An expired pending order does not count toward the limit
    Given a coupon has a limit of 2 uses
    And it has 1 paid order and 1 expired pending order
    When a new reader previews the price or checks out with the coupon
    Then the system should allow the coupon because one use remains

  Scenario: The store rejects a coupon at its redemption limit
    Given a coupon has a limit of 2 uses
    And it has 1 paid order and 1 unexpired pending order
    When a new reader previews the price or checks out with the coupon
    Then the system should reject the coupon

  Scenario: Disabled, revoked, too early, expired, wrong book, not listed
    Given a reader tries to apply a coupon to a particular ebook
    When one of these restrictions applies to the coupon or the book
    Then the system should reject the coupon

  Scenario: The reader already has an open refund request for the book
    Given a refund for this book is pending or in progress for the reader
    When the reader tries to buy the same book again with a valid coupon
    Then the system should refuse to create a new order

  Scenario: A single-use coupon sent to a specific member can be shared
    Given an administrator issues a single-use coupon to Reader A
    And Reader A has not redeemed the coupon
    When B gets the code, signs in and completes the redemption
    Then the system should allow Reader B to apply the coupon
    And no uses should remain and no one else should be able to redeem it
