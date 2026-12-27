package cases

import (
	"fmt"
	"strings"
	"testing"

	"github.com/cucumber/godog"
)

var reasons = map[string]string{
	"尚未完成退款": "refund-not-completed",
	"未填寫說明":  "note-required",
}

type caseState struct {
	refunded bool
	status   string
	before   string
	result   string
}

// 教學用記憶體模型，不是 Ippo Books 的正式實作。
func (s *caseState) prepare(refunded bool) {
	*s = caseState{refunded: refunded, status: "pending", before: "pending"}
}

func (s *caseState) closeCase(note string) {
	switch {
	case strings.TrimSpace(note) == "":
		s.result = "note-required"
	case !s.refunded:
		s.result = "refund-not-completed"
	default:
		s.result, s.status = "resolved", "resolved"
	}
}

func (s *caseState) verifyRefusal(reason string) error {
	expected, ok := reasons[reason]
	if !ok {
		return fmt.Errorf("unknown refusal reason: %q", reason)
	}
	if s.result != expected {
		return fmt.Errorf("expected %q, got %q", expected, s.result)
	}
	if s.status != s.before {
		return fmt.Errorf("status changed: %q -> %q", s.before, s.status)
	}
	return nil
}

func InitializeScenario(sc *godog.ScenarioContext) {
	s := &caseState{}
	sc.Given(`^該筆訂單目前狀態仍為已付款且尚未完成退款$`, func() {
		s.prepare(false)
	})
	sc.Given(`^該筆訂單已完成退款$`, func() {
		s.prepare(true)
	})
	sc.When(`^管理員嘗試以「已完成退款」及說明「已聯絡讀者」結案$`, func() {
		s.closeCase("已聯絡讀者")
	})
	sc.When(`^管理員嘗試以「已完成退款」但未填寫說明結案$`, func() {
		s.closeCase("   ")
	})
	sc.Then(
		`^系統應以「([^」]+)」為由拒絕結案並維持原狀態$`,
		s.verifyRefusal,
	)
}

func TestFeatures(t *testing.T) {
	suite := godog.TestSuite{
		ScenarioInitializer: InitializeScenario,
		Options: &godog.Options{
			Format:   "pretty",
			Paths:    []string{"features"},
			TestingT: t,
		},
	}
	if suite.Run() != 0 {
		t.Fatal("feature tests failed")
	}
}
