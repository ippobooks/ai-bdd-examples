from behave import given, when, then

# In-memory teaching model, separate from Ippo Books production code.
def close_case(refunded, status, note):
    if not note.strip():
        return "note-required", status
    if not refunded:
        return "refund-not-completed", status
    return "resolved", "resolved"


reasons = {
    "Refund incomplete": "refund-not-completed",
    "Note missing": "note-required",
}


def prepare(context, refunded):
    context.refunded = refunded
    context.status = "pending"
    context.before = context.status


@given("the order is paid but hasn’t been refunded")
def unpaid_refund(context):
    prepare(context, False)


@given("the order has been refunded")
def completed_refund(context):
    prepare(context, True)


@when("an admin requests “Refund completed” with “Reader contacted”")
def close_with_note(context):
    context.result, context.status = close_case(
        context.refunded, context.status, "Reader contacted"
    )


@when("an admin requests “Refund completed” without a note")
def close_without_note(context):
    context.result, context.status = close_case(
        context.refunded, context.status, "   "
    )


@then("the status is unchanged and the reason is “{reason}”")
def verify_refusal(context, reason):
    assert context.result == reasons[reason]
    assert context.status == context.before
