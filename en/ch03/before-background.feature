Feature: Taking books off sale and suspending access

  Scenario: Purchases and access after a book is taken off sale
    Given an ebook was listed, with online reading and EPUB download
    And Reader A bought the book and still has a valid entitlement
    And Reader B hasn’t bought the book
    When an administrator takes the book off sale
    Then Reader B can’t buy the book
    And Reader A can still read it online and download the EPUB

  Scenario: Purchases and access after suspension
    Given an ebook was listed, with online reading and EPUB download
    And Reader A bought the book and still has a valid entitlement
    And Reader B hasn’t bought the book
    When an administrator suspends access and gives a public reason
    Then Reader B can’t buy the book
    And Reader A can’t read it online or download the EPUB
