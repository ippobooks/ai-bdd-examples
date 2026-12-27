package cases

import (
	"fmt"
	"strings"
	"testing"

	"github.com/cucumber/godog"
)

var reasons = map[string]string{
	"Refund incomplete": "refund-not-completed",
	"Note missing":      "note-required",
}

type caseState struct {
	refunded bool
	status   string
	before   string
	result   string
}

// In-memory teaching model, separate from Ippo Books production code.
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
	sc.Given(`^the order is paid but hasn’t been refunded$`, func() {
		s.prepare(false)
	})
	sc.Given(`^the order has been refunded$`, func() {
		s.prepare(true)
	})
	sc.When(`^an admin requests “Refund completed” with “Reader contacted”$`, func() {
		s.closeCase("Reader contacted")
	})
	sc.When(`^an admin requests “Refund completed” without a note$`, func() {
		s.closeCase("   ")
	})
	sc.Then(
		`^closure fails for “([^”]+)” and status is unchanged$`,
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
