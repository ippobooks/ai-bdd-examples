from behave import given, when, then

# 教學用記憶體模型，不是 Ippo Books 的正式實作。
def close_case(refunded, status, note):
    if not note.strip():
        return "note-required", status
    if not refunded:
        return "refund-not-completed", status
    return "resolved", "resolved"


reasons = {
    "尚未完成退款": "refund-not-completed",
    "未填寫說明": "note-required",
}


def prepare(context, refunded):
    context.refunded = refunded
    context.status = "pending"
    context.before = context.status


@given("該筆訂單目前狀態仍為已付款且尚未完成退款")
def unpaid_refund(context):
    prepare(context, False)


@given("該筆訂單已完成退款")
def completed_refund(context):
    prepare(context, True)


@when("管理員嘗試以「已完成退款」及說明「已聯絡讀者」結案")
def close_with_note(context):
    context.result, context.status = close_case(
        context.refunded, context.status, "已聯絡讀者"
    )


@when("管理員嘗試以「已完成退款」但未填寫說明結案")
def close_without_note(context):
    context.result, context.status = close_case(
        context.refunded, context.status, "   "
    )


@then("系統應以「{reason}」為由拒絕結案並維持原狀態")
def verify_refusal(context, reason):
    assert context.result == reasons[reason]
    assert context.status == context.before
