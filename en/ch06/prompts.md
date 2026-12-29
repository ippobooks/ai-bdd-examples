# Chapter 6. Frequently used prompts

Replace the text in brackets with your requirement, scenario, or filename. If AI can’t read your project files, include the relevant specifications and code.

## Explore an existing feature

```text
Look into [feature]. Show two examples of [action], one where the
system allows it and one where it blocks it. Show where the code makes
that decision. Which rules are documented? Where can we see only what
the code does today and still need to ask someone? Don’t change any
files yet.
```

## Clarify a new requirement

```text
We plan to let [role] perform [action] under [conditions]. Give two
examples that differ in just one condition but might have different
outcomes. List the questions we need to settle. Don’t write code yet.
```

For example, try “We plan to let customers change their own shipping address before the order ships” as the first sentence. Does AI think of the case where the shipping label has already been printed?

If AI comes up with a dozen examples at once, try this follow-up.

```text
For each additional example, explain which question it helps us settle.
Which two interpretations give the same result in the original examples
but different results in this one? List examples intended only to
increase test coverage separately.
```

## Organize the discussion

```text
Use Example Mapping to organize [discussion notes]. Start with who
wants to do what. Group each confirmed rule with examples that
illustrate it and the evidence for it. Which rules lack examples? Which
questions still need someone’s input? List these separately, and don’t
decide the answers for us.
```

## Draft a specification

```text
Write [confirmed examples] as Gherkin scenarios in clear English. Use
Given for essential preconditions, When for what happens, and Then for
verifiable results. Keep the terminology of [existing specification].
List open questions separately after the draft.

If it’s hard to decide which preconditions to include, work backward
from the expected result. Which action triggers it? What must hold
before that action? What else could produce the same result?
```

## Review a draft specification

```text
Check [draft scenario] against [confirmed rules]. Try to find an
example that violates a rule yet passes every check in the draft.
Identify missing preconditions or expected results. Which interaction
details could we remove without affecting the decision? Give your
reasons first and wait for us to confirm before rewriting.
```

The **BRIEF** principles in Section 2.3 come from *Effective Behavior-Driven Development*. Give AI the following table along with the draft and ask it to point out what needs changing under each principle, or pick one to check yourself.

| BRIEF principle | Questions to ask when reviewing a scenario |
| ----------------- | --------------------------- |
| Business language | Would a colleague responsible for this part of the business put it that way? |
| Real data | With the sale price and the coupon price spelled out, can you tell which discount applies? |
| Intention revealing | If you remove the button’s name, can you still tell what the user wants to do? |
| Essential | Without this condition, could you still work out the expected result? |
| Focused | Which rule is this example mainly about? Which steps have nothing to do with it? |
| Brief | Which lines could you combine or remove without losing an important distinction? |

## Review existing tests

```text
Compare [specification] with [tests] item by item. Check each Examples
table row by row. List each expected result, the matching test name,
and the code that actually checks that result. Show which lines set up
each precondition and which checks verify it. Could later checks pass
if setup failed? Mark missing checks “No check found in these files.”
Don’t add tests yet.

If you also have [test report for the same version], give the result of
each check. If all you have is test code or the report doesn’t show
whether a check ran, write “Result unconfirmed.”
```

## Write tests first and check for red

Use the following prompt when changing an existing rule. If the function doesn’t exist yet, see Section 4.5 first and agree on arguments, return values, and how to handle failures.

```text
Update or add tests based on [new specification]. Leave production code
alone for now. Pick one example the old code should get wrong and
another it should still get right after the change. Run the tests
against the old code. At which step does a test fail? What are the
expected and actual results? If all pass, find out why.
```

## Change the code and check for green

```text
Update production code based on [confirmed specification and reasons
for test failures]. Keep the expected results. Rerun the relevant tests
and list which previously failing tests now pass, which still fail,
and which previously passing tests now fail. If you think a test is
wrong, explain why first and wait for us to confirm.
```

## Check for outdated specifications

```text
Compare the specification, implementation, and tests for [feature].
What does the code do that the specification omits? Which behaviors
conflict with it? Which expected results lack tests? Do the tests have
preconditions that affect the result but are missing from the
specification? Give filenames, line numbers, and evidence for each
finding. List open questions where evidence is insufficient. Don’t
change any files yet.
```
