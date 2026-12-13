// 第 1.4 節的 Cucumber 步驟定義示意，僅供閱讀。
// 對照 payments.feature 的「同一筆付款成功通知被重送」。
// 這段程式假設先前的步驟已把簽章完成的通知存入 this.lastSignedPayload。
// 範例省略了 When 的匯入和 sendPaymentWebhook 的實作，無法單獨執行。

Given('一筆付款成功通知已完成訂單並建立已購權益', async function () {
  // (略)
});

When('金流平台再次傳送相同的付款成功通知', async function () {
  await sendPaymentWebhook(this.lastSignedPayload);
});
