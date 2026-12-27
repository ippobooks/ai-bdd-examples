Feature: Purchases and access by book status

  Scenario: Purchases and access when the book is listed
    Given an ebook was listed, with online reading and EPUB download
    And Reader A bought the book and still has a valid entitlement
    And Reader B hasn’t bought the book
    When the book’s status is listed
    Then Reader B can place a new order or redeem a coupon
    And Reader A can read the book online and download the EPUB

  Scenario: Purchases and access when the book is unlisted
    Given an ebook was listed, with online reading and EPUB download
    And Reader A bought the book and still has a valid entitlement
    And Reader B hasn’t bought the book
    When the book’s status is unlisted
    Then Reader B can’t place a new order or redeem a coupon
    And Reader A can read the book online and download the EPUB

  Scenario: Purchases and access when access to the book is suspended
    Given an ebook was listed, with online reading and EPUB download
    And Reader A bought the book and still has a valid entitlement
    And Reader B hasn’t bought the book
    When the book’s status is access suspended
    Then Reader B can’t place a new order or redeem a coupon
    And Reader A can’t read the book online and download the EPUB
