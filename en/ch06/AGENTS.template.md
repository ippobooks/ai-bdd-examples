## Changing business rules

- Look up relevant scenarios in specs/features/ first, then find the
  implementation and tests. See docs/behavior-tests.md if available.
- When asked only to audit, list the files checked, evidence, and open
  questions. Leave all files unchanged.
- If a requirement has two readings, give an example where they differ.
  Wait for the developer to confirm before updating the specification.
- When asked only to write tests, leave production code alone. Run the
  tests and list each failed check with expected and actual results.
- Keep agreed specs and test expectations when changing production code.
  To change either, explain why with an example and await confirmation.
- Report test commands and results; explain if they couldn't run.
- When rules change, update the related specifications, code, tests
  and design documents in the same PR.
- If the project has a glossary, flag any terms in new or revised
  scenarios that differ from it. Before editing, ask the developer
  whether the terms mean the same thing.
