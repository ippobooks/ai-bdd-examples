# Chapter 5. Step definitions in different languages

These examples accompany Section 5.6. Python, Go, and C# use the same two Gherkin scenarios. The system must refuse to close the case if the refund hasn’t gone through or the note is missing, and the case status must stay the same.

We wrote these teaching examples separately from the Ippo Books code. They simulate two rules in memory without connecting to the bookstore or a database. Each scenario leaves just one condition unmet. The examples leave open which reason to report first if both conditions go unmet.

## Python with Behave

Open `python`. We recommend Python 3.10 or later. Create and activate a virtual environment, then run the following commands.

```sh
python -m pip install -r requirements.txt
python -m behave
```

Expect two scenarios and six steps to pass. In the [step definitions](python/features/steps/case_steps.py), see how `{reason}` reaches the function.

## Go with Godog

Open `go`. With Go 1.23 or later, run these commands.

```sh
go mod tidy
go test -v
```

The first time, `go mod tidy` downloads dependencies and creates `go.sum`. Expect two scenarios and six steps to pass. In the [step definitions](go/cases_test.go), see how the reason captured by the regular expression reaches the method and how a returned `error` signals a failure.

## C# with Reqnroll and NUnit

Open `csharp`. With the .NET 10 SDK (LTS), run this command.

```sh
dotnet test
```

The first run restores the NuGet packages. Reqnroll generates NUnit tests from the Gherkin specification. Expect both scenarios to pass. In the [step definitions](csharp/Steps/CaseSteps.cs), see how the `[Given]`, `[When]`, and `[Then]` attributes link steps to methods and how `Assert.That` checks the expected results. Each scenario has its own binding object to hold its state.

## Reading the examples in VS Code

Open `python`, `go`, or `csharp` as the workspace root to use its own `.vscode/settings.json`. Keep the step definitions for different languages out of each other’s search paths. Otherwise, the Cucumber extension may find several definitions for the same sentence.

If you open the companion repository or `en`, the settings search only for JavaScript step definitions. Expect undefined steps in the cross-language examples. Editor navigation alone won’t run a test.

For C# you can also use the [Reqnroll IDE extension](https://docs.reqnroll.net/latest/installation/setup-ide.html). If you do, avoid having it and the general Cucumber extension handle the same feature files in a workspace.

## Further reading

- [Behave tutorial](https://behave.readthedocs.io/en/stable/tutorial/)
- [Godog](https://github.com/cucumber/godog)
- [Reqnroll](https://docs.reqnroll.net/latest/)
- [NUnit](https://docs.nunit.org/)
