package example.bdd;

import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;
import java.util.Map;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class CaseSteps {
    private static final Map<String, String> reasons = Map.of(
        "尚未完成退款", "refund-not-completed",
        "未填寫說明", "note-required"
    );

    private boolean refunded;
    private String status;
    private String before;
    private String result;

    private void prepare(boolean refunded) {
        this.refunded = refunded;
        status = "pending";
        before = status;
    }

    // 教學用記憶體模型，不是 Ippo Books 的正式實作。
    private void closeCase(String note) {
        if (note.isBlank()) {
            result = "note-required";
        } else if (!refunded) {
            result = "refund-not-completed";
        } else {
            result = "resolved";
            status = "resolved";
        }
    }

    @Given("該筆訂單目前狀態仍為已付款且尚未完成退款")
    public void unpaidRefund() {
        prepare(false);
    }

    @Given("該筆訂單已完成退款")
    public void completedRefund() {
        prepare(true);
    }

    @When("管理員嘗試以「已完成退款」及說明「已聯絡讀者」結案")
    public void closeWithNote() {
        closeCase("已聯絡讀者");
    }

    @When("管理員嘗試以「已完成退款」但未填寫說明結案")
    public void closeWithoutNote() {
        closeCase("   ");
    }

    @Then("^系統應以「([^」]+)」為由拒絕結案並維持原狀態$")
    public void verifyRefusal(String reason) {
        assertEquals(reasons.get(reason), result);
        assertEquals(before, status);
    }
}
