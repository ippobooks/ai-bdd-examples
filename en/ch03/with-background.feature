Feature: Book status and access
  Once a book is published, its status determines who can buy it
  and whether past buyers can access it. They keep their entitlement
  when it goes off sale. If access is suspended, the bookshelf
  explains why reading and downloads are temporarily unavailable.

  Background:
    Given an ebook was listed for online reading and EPUB download
    And Reader A bought the book and still has a valid entitlement
    And Reader B hasn’t bought the book

  Scenario: Purchases and access after a book goes off sale
    When an administrator takes the book off sale
    Then Reader B can’t buy the book
    And Reader A can still read it online and download the EPUB

  Scenario: Purchases and access after access is suspended
    When an administrator suspends access and gives a public reason
    Then Reader B can’t buy the book
    And Reader A can’t read it online or download the EPUB
