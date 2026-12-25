## Changing business rules

- Look up relevant scenarios in specs/features/ first, then find the
  implementation and tests. See docs/behavior-tests.md if available.
- For an inventory, list files checked, evidence and open questions.
  Leave all files unchanged.
- If a requirement has two readings, give an example where they differ.
  Wait for the developer to confirm before updating the specification.
- For tests only, leave production code alone. Run the tests and list
  the checks that failed with the expected and actual results.
- Keep agreed specs and test expectations when changing production code.
  To change either, explain why with an example and await confirmation.
- Report test commands run and results. Explain any inability to run.
- When rules change, update the related specifications, code, tests
  and design documents in the same PR.
- Flag terms in new or changed scenarios that differ from the glossary,
  if any. Ask the developer if the meanings match before editing.
