package cases

import (
	"fmt"
	"strings"
	"testing"

	"github.com/cucumber/godog"
)

var reasons = map[string]string{
	"返金未完了": "refund-not-completed",
	"説明未記入": "note-required",
}

type caseState struct {
	refunded bool
	status   string
	before   string
	result   string
}

// 演習用のインメモリモデル。Ippo Books の本番実装とは異なる。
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
	sc.Given(`^注文はまだ支払い済みの状態で、返金は完了していない$`, func() {
		s.prepare(false)
	})
	sc.Given(`^注文の返金は完了している$`, func() {
		s.prepare(true)
	})
	sc.When(`^管理者が「返金済み」と説明「読者に連絡済み」でクローズを試みる$`, func() {
		s.closeCase("読者に連絡済み")
	})
	sc.When(`^管理者が「返金済み」で説明を記入せずにクローズを試みる$`, func() {
		s.closeCase("   ")
	})
	sc.Then(
		`^システムは「([^」]+)」のためクローズを拒否し、元の状態を保つ$`,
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
