using NUnit.Framework;
using Reqnroll;

namespace CaseRefusals;

[Binding]
public sealed class CaseSteps
{
    private static readonly Dictionary<string, string> Reasons = new()
    {
        ["尚未完成退款"] = "refund-not-completed",
        ["未填寫說明"] = "note-required"
    };

    private bool _refunded;
    private string _status = "pending";
    private string _before = "pending";
    private string _result = "";

    private void Prepare(bool refunded)
    {
        _refunded = refunded;
        _status = "pending";
        _before = _status;
        _result = "";
    }

    // 教學用記憶體模型，不是 Ippo Books 的正式實作。
    private void CloseCase(string note)
    {
        if (string.IsNullOrWhiteSpace(note))
            _result = "note-required";
        else if (!_refunded)
            _result = "refund-not-completed";
        else
        {
            _result = "resolved";
            _status = "resolved";
        }
    }

    [Given("該筆訂單目前狀態仍為已付款且尚未完成退款")]
    public void RefundNotCompleted() => Prepare(false);

    [Given("該筆訂單已完成退款")]
    public void RefundCompleted() => Prepare(true);

    [When("管理員嘗試以「已完成退款」及說明「已聯絡讀者」結案")]
    public void CloseWithNote() => CloseCase("已聯絡讀者");

    [When("管理員嘗試以「已完成退款」但未填寫說明結案")]
    public void CloseWithoutNote() => CloseCase("   ");

    [Then("^系統應以「([^」]+)」為由拒絕結案並維持原狀態$")]
    public void VerifyRefusal(string reason)
    {
        Assert.That(_result, Is.EqualTo(Reasons[reason]));
        Assert.That(_status, Is.EqualTo(_before));
    }
}
