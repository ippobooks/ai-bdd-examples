Feature: Refusing to close payment alert cases

  Scenario: A promised refund doesn’t count as a completed refund
    Given the order is paid but hasn’t been refunded
    When an admin requests “Refund completed” with “Reader contacted”
    Then closure fails for “Refund incomplete” and status is unchanged

  Scenario: Closing a case requires a note
    Given the order has been refunded
    When an admin requests “Refund completed” without a note
    Then closure fails for “Note missing” and status is unchanged
