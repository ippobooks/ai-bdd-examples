Feature: Book status and access
  Once a book is published, its status determines who can buy it
  and whether past buyers can access it. They keep their entitlement
  when it is taken off sale. If access is suspended, the bookshelf
  explains why reading and downloads are temporarily unavailable.

  Background:
    Given an ebook was listed, with online reading and EPUB download
    And Reader A bought the book and still has a valid entitlement
    And Reader B hasn’t bought the book

  Scenario Outline: Purchases and access by book status
    When the book’s status is <status>
    Then Reader B <purchase> place a new order or redeem a coupon
    And Reader A <access> read the book online and download the EPUB

    Examples:
      | status           | purchase | access |
      | listed           | can      | can    |
      | unlisted         | can’t    | can    |
      | access suspended | can’t    | can’t  |

  Scenario: Suspending access requires a public reason
    When an administrator suspends access without a public reason
    Then the system should refuse the change and keep the book listed

  Scenario: Explain the suspension to buyers and hide it from others
    When an administrator suspends access for “Copyright review”
    Then A should still see the book and “Copyright review” on the shelf
    And A shouldn’t be able to open the book or download the EPUB
    And B shouldn’t see purchase information in the public catalog

  Scenario: Prevent payment from starting after suspension
    Given Reader B placed an order but hasn’t started payment
    And an administrator then suspended access and gave a public reason
    When Reader B tries to start payment for the pending order
    Then the system should refuse to start the payment process

  Scenario: A valid payment confirmation arrives after suspension
    Given Reader B completed payment through the payment provider
    And an administrator then suspended access for “Security review”
    When Ippo Books receives a signature-verified payment confirmation
    Then the system should mark the order paid and grant B an entitlement
    And it should create an operations alert citing “Security review”

  Scenario: The book owner must give a reason to restore access
    Given access to the book is suspended with no platform restriction
    When the book owner tries to restore it to “Unlisted” without a reason
    Then the system should refuse the request and keep access suspended

  Scenario: A book owner can restore a book only to “Unlisted”
    Given access to the book is suspended with no platform restriction
    When the owner gives a reason and tries to go straight to “Listed”
    Then the system should refuse the request
    When the book owner restores the book to “Unlisted” with a reason
    Then the book should be unlisted with no public suspension reason
    And Reader A should again be able to read online and get the EPUB

  Scenario: Only an administrator can lift a platform restriction
    Given access to the book is suspended with a platform restriction
    When the book owner tries to restore it to “Unlisted” with a reason
    Then the system should refuse the request and keep access suspended
    When an administrator gives a reason and restores it to “Unlisted”
    Then the restriction should be lifted and the book should be unlisted
