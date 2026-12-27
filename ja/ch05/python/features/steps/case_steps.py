from behave import given, when, then

# 演習用のインメモリモデル。Ippo Books の本番実装とは異なる。
def close_case(refunded, status, note):
    if not note.strip():
        return "note-required", status
    if not refunded:
        return "refund-not-completed", status
    return "resolved", "resolved"


reasons = {
    "返金未完了": "refund-not-completed",
    "説明未記入": "note-required",
}


def prepare(context, refunded):
    context.refunded = refunded
    context.status = "pending"
    context.before = context.status


@given("注文はまだ支払い済みの状態で、返金は完了していない")
def unpaid_refund(context):
    prepare(context, False)


@given("注文の返金は完了している")
def completed_refund(context):
    prepare(context, True)


@when("管理者が「返金済み」と説明「読者に連絡済み」でクローズを試みる")
def close_with_note(context):
    context.result, context.status = close_case(
        context.refunded, context.status, "読者に連絡済み"
    )


@when("管理者が「返金済み」で説明を記入せずにクローズを試みる")
def close_without_note(context):
    context.result, context.status = close_case(
        context.refunded, context.status, "   "
    )


@then("システムは「{reason}」のためクローズを拒否し、元の状態を保つ")
def verify_refusal(context, reason):
    assert context.result == reasons[reason]
    assert context.status == context.before
