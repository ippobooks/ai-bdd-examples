# 第 2 章練習提示詞

把 [coupons.feature](coupons.feature) 和 [coupon-preview.before.test.ts](coupon-preview.before.test.ts) 交給 AI，先保留補測後的版本，等做完再核對。

## 盤點試算測試

```text
請閱讀優惠碼規格中第 6、7 個情境，分別討論名額已滿，
以及優惠碼或書籍狀態不符。只核對價格試算，先不討論結帳。

請把情境裡的拒絕條件分開列出來，逐一比對 rejectedCases。
列出每項條件、對應的測試資料，以及 expect 實際檢查的結果。
缺少對應資料的項目請標示「這段程式碼未見驗證」。
先不要修改程式碼。
```

## 補上缺少的測試資料

```text
請依剛才的核對結果，為每個缺少的條件各補一組測試資料。
保留原來的資料和迴圈。每次只改變一個條件，並說明理由。

原本的 coupon 適用於這本書，書籍預設為已上架。
bookStatus 可以指定書籍狀態，unlisted 表示已下架。
請列出補完的 rejectedCases，無須執行測試。
```
