using NUnit.Framework;
using Reqnroll;

namespace CaseRefusals;

[Binding]
public sealed class CaseSteps
{
    private static readonly Dictionary<string, string> Reasons = new()
    {
        ["Refund incomplete"] = "refund-not-completed",
        ["Note missing"] = "note-required"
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

    // In-memory teaching model, separate from Ippo Books production code.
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

    [Given("the order is paid but hasn’t been refunded")]
    public void RefundNotCompleted() => Prepare(false);

    [Given("the order has been refunded")]
    public void RefundCompleted() => Prepare(true);

    [When("an admin requests “Refund completed” with “Reader contacted”")]
    public void CloseWithNote() => CloseCase("Reader contacted");

    [When("an admin requests “Refund completed” without a note")]
    public void CloseWithoutNote() => CloseCase("   ");

    [Then("^the status is unchanged and the reason is “([^”]+)”$")]
    public void VerifyRefusal(string reason)
    {
        Assert.That(_result, Is.EqualTo(Reasons[reason]));
        Assert.That(_status, Is.EqualTo(_before));
    }
}
