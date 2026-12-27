using NUnit.Framework;
using Reqnroll;

namespace CaseRefusals;

[Binding]
public sealed class CaseSteps
{
    private static readonly Dictionary<string, string> Reasons = new()
    {
        ["返金未完了"] = "refund-not-completed",
        ["説明未記入"] = "note-required"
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

    // 演習用のインメモリモデル。Ippo Books の本番実装とは異なる。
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

    [Given("注文はまだ支払い済みの状態で、返金は完了していない")]
    public void RefundNotCompleted() => Prepare(false);

    [Given("注文の返金は完了している")]
    public void RefundCompleted() => Prepare(true);

    [When("管理者が「返金済み」と説明「読者に連絡済み」でクローズを試みる")]
    public void CloseWithNote() => CloseCase("読者に連絡済み");

    [When("管理者が「返金済み」で説明を記入せずにクローズを試みる")]
    public void CloseWithoutNote() => CloseCase("   ");

    [Then("^システムは「([^」]+)」のためクローズを拒否し、元の状態を保つ$")]
    public void VerifyRefusal(string reason)
    {
        Assert.That(_result, Is.EqualTo(Reasons[reason]));
        Assert.That(_status, Is.EqualTo(_before));
    }
}
