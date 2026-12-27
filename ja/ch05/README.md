# 第 5 章の補足　同じステップを異なる言語で定義する

5.6 節で紹介した、プログラミング言語ごとのステップ定義の例です。Python、Go、C# で同じ二つの Gherkin シナリオを使います。返金が完了していない場合と、説明が記入されていない場合に、案件のクローズが拒否され、案件の状態が変わらないことを確かめます。

三つとも演習用に書き起こしたプログラムです。メモリ上のデータだけで二つのルールを再現します。Ippo Books の本番のソースコードは使わず、書店のサイトにもデータベースにも接続しません。どちらのシナリオでも、満たしていない条件は一つだけです。両方の条件を満たさないとき、どちらの拒否理由を優先するかは、この演習では決めません。

## Python で Behave を使う

`python` ディレクトリに移動してください。Python 3.10 以降をおすすめします。仮想環境を作成して有効にしてから、次のコマンドを実行します。

```sh
python -m pip install -r requirements.txt
python -m behave
```

二つのシナリオ、計 6 ステップが通るはずです。[ステップ定義](python/features/steps/case_steps.py)を見て、`{reason}` で取り出した値がどのように関数に渡されるかを確認してください。

## Go で Godog を使う

`go` ディレクトリに移動し、Go 1.23 以降を用意してください。

```sh
go mod tidy
go test -v
```

初回の実行時に `go mod tidy` が依存パッケージをダウンロードし、`go.sum` を作成します。二つのシナリオ、計 6 ステップが通るはずです。[ステップ定義](go/cases_test.go)を見て、正規表現で取り出した拒否理由がどのようにメソッドに渡され、戻り値の `error` でテストの失敗をどう伝えているかを確認してください。

## C# で Reqnroll と NUnit を使う

`csharp` ディレクトリに移動し、.NET 10 SDK（LTS）を用意してください。

```sh
dotnet test
```

初回の実行時に NuGet パッケージが復元され、Reqnroll が Gherkin の仕様から NUnit のテストを生成します。二つのシナリオが通るはずです。[ステップ定義](csharp/Steps/CaseSteps.cs)を見て、`[Given]`、`[When]`、`[Then]` の各属性がステップとメソッドをどう結び付け、`Assert.That` が期待結果をどう確認しているかを見てください。シナリオごとに別々のバインディングオブジェクトが状態を保持します。

## VS Code で読む

`python`、`go`、`csharp` のいずれかをワークスペースのルートとして開き、そのディレクトリの `.vscode/settings.json` を使ってください。Cucumber 拡張機能の検索範囲に複数の言語のステップ定義を含めると、同じ文に複数の定義が対応してしまうことがあります。

サンプル全体や `ja` ディレクトリをルートとして開いた場合、既定の設定では JavaScript のステップ定義だけを検索します。この演習のステップが未定義と表示されても正常です。また、エディターでステップ定義に移動できても、テストを実行したことにはなりません。

C# の例では [Reqnroll の IDE 拡張機能](https://docs.reqnroll.net/latest/installation/setup-ide.html)も使えます。Reqnroll 専用の拡張機能を使う場合、同じワークスペースの仕様を汎用の Cucumber 拡張機能でも同時に処理しないようにしてください。

## 参考資料

- [Behave チュートリアル](https://behave.readthedocs.io/en/stable/tutorial/)
- [Godog](https://github.com/cucumber/godog)
- [Reqnroll](https://docs.reqnroll.net/latest/)
- [NUnit](https://docs.nunit.org/)
