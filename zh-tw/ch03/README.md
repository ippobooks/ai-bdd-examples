# 第 3 章練習｜請 AI 逐項核對範例表和測試

書籍下架後，沒買過這本書的讀者 B 不能建立新訂單，也不能兌換優惠碼。如果書店進一步把這本書設為「停止存取」，這兩種操作也都應該遭到拒絕。兩種狀態、兩種操作，測試程式實際檢查了幾種組合？

這是《AI + BDD 實戰入門》第 3.5 節的練習。只要有這個目錄裡的檔案就可以開始，無須安裝測試工具或執行程式。

## 先自己核對一次

1. 開啟 [book-access.feature](book-access.feature)，讀過 `Background`，再把 `Examples` 裡的「已下架」和「停止存取」兩列分別代入 `Scenario Outline`。這次只看讀者 B 的預期結果。
2. 開啟 [book-operating-status.test.ts](book-operating-status.test.ts)，找到「片段二」。每次呼叫 `change` 時，第二個參數是要改成的狀態。`unlisted` 表示已下架，`access_stopped` 表示停止存取。
3. 先假設兩次呼叫 `change` 都成功了。從片段二的每個 `expect` 往前找最近一次呼叫 `change` 的地方。當時書籍處於哪一種狀態？程式檢查的是建立新訂單（`checkout`），還是兌換優惠碼（`redeem_book_coupon`）？

## 再請 AI 核對

把上面兩個檔案附在同一則對話訊息裡，再貼上 [prompts.md](prompts.md) 的第一段提示詞。如果工具不接受這兩種副檔名，直接貼上兩個檔案的文字內容也可以。

<details>
<summary>做完練習後，展開核對答案</summary>

片段二有三個 `expect`，都檢查操作是否因為書籍不可購買（`BOOK_NOT_PURCHASABLE`）而失敗。

| 書籍狀態 | 建立新訂單 | 兌換優惠碼 |
| --- | --- | --- |
| 已下架 | 第 1 個 `expect` | 第 2 個 `expect` |
| 停止存取 | 第 3 個 `expect` | 這段程式碼未見驗證 |

第二次呼叫 `change` 之後，程式只呼叫了 `checkout`。唯一一次呼叫 `redeem_book_coupon` 時，書籍還處於「已下架」狀態。這段程式碼沒有檢查停止存取後能否兌換優惠碼。至於其他測試有沒有檢查這一項，光看這段節錄無法判斷。

</details>

## 延伸練習

試著用 [第二段提示詞](prompts.md#作者和管理員的權限) 核對「片段一」和規格檔的最後一個情境。作者和管理員先後嘗試恢復存取，程式分別檢查了哪些結果？

兩段測試各自使用不同的測試用書。檔案保留了書中的程式碼，省略了資料庫設定和輔助函式的實作，無法單獨執行。

## 第 3.2、3.3 節的 Gherkin 寫法對照

- 第 3.2 節先讀 [抽出共同前提之前](before-background.feature) 的兩個情境，再看 [改用 Background 之後](with-background.feature) 的寫法。第二個情境開始時，書籍處於哪一種狀態？
- 第 3.3 節試著把 [範例表](book-access.feature) 裡的「停止存取」那一列展開，再跟 [三個展開後的情境](expanded.feature) 比對。
