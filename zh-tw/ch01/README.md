# 第 1 章練習｜同一筆付款通知收到兩次，會發生什麼事？

先讀 [payments.feature](payments.feature) 的前三個情境。每次都從 `When` 讀起，往上找事件發生前的狀態，再往下找書店應該如何處理。這個練習無須安裝 Cucumber。

## 付款通知重送

同一筆付款通知送來兩次，光檢查訂單狀態，能發現重複入帳嗎？先跑一次簡化版的測試，再對照 Ippo Books 實際使用的資料庫測試。

### 用 Vitest 跑一支測試

[payment.test.js](payment.test.js) 是第 1.4 節的教學範例，所有資料都存在記憶體裡。準備好 Node.js 24 和 npm，在這個檔案所在的目錄執行以下指令。請指定檔名，因為同一目錄還有無法單獨執行的測試節錄。

```sh
npx vitest@5.0.3 run payment.test.js
```

1. 第一次執行時，如果 `npx` 詢問是否安裝 Vitest，輸入 `y`。確認結果顯示 `1 passed`。
2. 在 `if (order.events.includes(eventId)) return` 這一行前面加上 `//`，存檔後再執行一次。訂單狀態仍是 `paid`，付款事件卻有兩筆。對照 [payments.feature](payments.feature) 的第二個情境，找出哪一行規格要求付款事件只能有一筆。
3. 移除剛才加上的 `//`，存檔並重跑測試，確認測試恢復通過。

### 對照資料庫測試

[付款冪等性測試節錄](payment-idempotency.test.ts) 取自 Ippo Books 的資料庫測試檔 `rls.test.ts`，保留連續兩次呼叫付款完成函式，以及訂單狀態、付款事件和已購權益的三項斷言。原始測試的金額為 469 元，與書中說明用的 399 元不同，但驗證的規則相同。此檔省略測試環境及其他斷言，僅供閱讀，無法單獨執行。

1. 第一次收到有效的付款成功通知後，訂單和讀者的已購權益有什麼變化？
2. 再收到相同的通知時，除了訂單狀態，還要查哪兩項紀錄才能確認這筆付款只處理了一次？
3. 對照 [payments.steps.js](payments.steps.js) 和第二個情境的 `When`。如果只把規格裡的「再次傳送」改成「重送」，步驟定義還能比對成功嗎？

`payments.steps.js` 只收錄第 1.4 節的步驟定義示意，省略了傳送通知的函式和測試環境，無法單獨執行。

### 在 VS Code 裡試試看

安裝 [Cucumber for VS Code](https://marketplace.visualstudio.com/items?itemName=CucumberOpen.cucumber-official) 後，用 VS Code 的「開啟資料夾」開啟 `ch01`，就可以開始練習。你也可以開啟整個隨書範例專案或 `zh-tw` 目錄。如果只下載第 1 章，記得一併下載 `ch01/.vscode/settings.json`。

1. 開啟 `payments.feature`，找到第二個情境「同一筆付款成功通知被重送」。範例只提供這個情境的 `Given` 和 `When` 兩個步驟定義。其他步驟出現 `Undefined step` 是正常的。
2. 把游標放在 `When` 這一行的「再次傳送」上，按 F12，看看編輯器會帶你到 `payments.steps.js` 的哪一行。
3. 回到 `payments.feature`，把「再次傳送」改成「重送」並儲存。看看這一行是否也出現 `Undefined step`，再改回「再次傳送」並儲存，確認 F12 又能帶你找到原來的函式。

#### 按 F12 找不到步驟定義時

如果第二個情境的 `Given` 和 `When` 都出現 `Undefined step`，可以依序檢查下面幾項。

1. **開啟的資料夾**。單獨開啟 `ch01` 時，VS Code 不會載入上層資料夾的工作區設定。確認 `ch01` 裡有 [.vscode/settings.json](.vscode/settings.json)。
2. **檔案搜尋範圍**。`cucumber.features` 裡的 `**/*.feature` 應該找得到 `payments.feature`，`cucumber.glue` 裡的 `**/*.steps.js` 應該找得到 `payments.steps.js`。如果自己的專案還有名為 `steps.mjs` 的步驟定義檔，可以把 `"**/steps.mjs"` 加進 `cucumber.glue` 陣列，保留原有的搜尋模式。
3. **步驟文字**。對照 [payments.feature](payments.feature) 和 [payments.steps.js](payments.steps.js)，確認 `When` 後面的文字和函式的第一個參數完全相同。儲存檔案後，如果提示還沒更新，從命令選擇區執行 `Developer: Reload Window`，再試一次 F12。

#### 試試看，改變搜尋範圍會怎樣？

先用 VS Code 單獨開啟 `ch01`，確認 F12 能找到第二個情境的 `Given` 和 `When`。這次保留規格和程式碼，只改擴充套件的設定。

1. 在 `.vscode/settings.json` 裡，把 `cucumber.glue` 的值暫時改成 `["features/**/*.js"]`，儲存後執行 `Developer: Reload Window`。
2. 回到 `payments.feature`，再試一次 F12。這兩個步驟都應該會出現 `Undefined step`，因為 `ch01` 底下沒有 `features` 目錄。
3. 將 `cucumber.glue` 還原為 `["**/*.steps.js"]`，儲存並重新載入視窗，確認兩個步驟都能跳回原來的定義。

其他搜尋模式可以參考 [Cucumber 擴充套件的設定文件](https://github.com/cucumber/vscode#cucumberglue)。

## 退款後又買了同一本書

對照 [refunds.feature](refunds.feature) 的第一個和最後一個情境。假設兩位讀者都在購書後七日內申請退款，只有其中一位曾經對這本書使用過七日閱讀滿意保證。兩人的申請結果會有什麼不同？

## 請 AI 幫忙核對

把 `payments.feature` 和下面這段提示詞一起交給 AI，再對照第二個情境的 `Then` 和兩個 `And`，看看 AI 有沒有漏掉任何一項。

```text
顧客只付了一次錢，書店卻兩次收到相同的付款成功通知。
請根據我提供的規格，列出書店應該檢查的項目和各自的預期結果。
光看這些紀錄，能不能確定金流平台只扣了一次款？請說明理由。
```
