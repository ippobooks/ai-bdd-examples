// 1.4 節の Cucumber ステップ定義の例（参照用）。
// payments.feature の「同じ決済成功通知が再送される」に対応。
// 前のステップで署名済みの通知を this.lastSignedPayload に保存済みとする。
// インポートと sendPaymentWebhook の実装を省略しているため、単体では実行できない。

Given('決済成功通知で注文が完了し、利用権が付与されている', async function () {
  // 省略
});

When('決済サービスが同じ決済成功通知をもう一度送る', async function () {
  await sendPaymentWebhook(this.lastSignedPayload);
});
