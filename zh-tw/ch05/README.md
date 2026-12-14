# 第 5 章補充｜不同語言的步驟定義

第 5.6 節補充的跨語言範例。Python 與 Java 各自使用相同的兩個 Gherkin 情境，驗證尚未完成退款及未填寫說明時不得結案，並確認案件狀態不變。

這兩份範例是另外撰寫的教學程式，只用記憶體中的資料模擬兩條規則，不是 Ippo Books 原始碼，也沒有連線至書店或資料庫。每個情境只讓一項條件不符，不藉此決定兩項條件都不符時的拒絕原因優先順序。

## Python：Behave

進入 `python` 目錄。建議使用 Python 3.10 以上，先建立並啟用虛擬環境，再執行：

```sh
python -m pip install -r requirements.txt
python -m behave
```

預期兩個情境、六個步驟通過。對照 [步驟定義](python/features/steps/case_steps.py)，觀察 `{reason}` 如何傳給函式。

## Java：Cucumber-JVM

進入 `java` 目錄，準備 JDK 17 以上及 Maven 3.9 以上：

```sh
mvn test
```

預期兩個情境通過。對照 [步驟定義](java/src/test/java/example/bdd/CaseSteps.java)，觀察正規表示式擷取的拒絕原因如何傳給方法。

## 在 VS Code 中閱讀

請分別以 `python` 或 `java` 為工作區根目錄，使用各自的 `.vscode/settings.json`。不要把兩種語言的步驟定義放進同一個 Cucumber 擴充套件的搜尋範圍，否則相同句子可能對應多個定義。

若從整個隨書範例或 `zh-tw` 根目錄開啟，原有設定只搜尋 JavaScript 步驟定義，跨語言範例顯示未定義是正常的。編輯器的導覽不代表測試已經執行。

## 延伸閱讀

- [Behave 教學](https://behave.readthedocs.io/en/stable/tutorial/)
- [Cucumber-JVM](https://cucumber.io/docs/installation/java/)
