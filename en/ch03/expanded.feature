Feature: Purchases and access by book status

  Scenario: Purchases and access when the book is on sale
    Given an ebook was listed for online reading and EPUB download
    And Reader A bought the book and still has a valid entitlement
    And Reader B hasn’t bought the book
    When the book’s status is on sale
    Then Reader B can place a new order or redeem a coupon
    And Reader A can read the book online and download the EPUB

  Scenario: Purchases and access when the book is off sale
    Given an ebook was listed for online reading and EPUB download
    And Reader A bought the book and still has a valid entitlement
    And Reader B hasn’t bought the book
    When the book’s status is off sale
    Then Reader B can’t place a new order or redeem a coupon
    And Reader A can read the book online and download the EPUB

  Scenario: Purchases and access when access to the book is suspended
    Given an ebook was listed for online reading and EPUB download
    And Reader A bought the book and still has a valid entitlement
    And Reader B hasn’t bought the book
    When the book’s status is access suspended
    Then Reader B can’t place a new order or redeem a coupon
    And Reader A can’t read the book online and download the EPUB
