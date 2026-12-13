Feature: 書籍下架與停止存取

  Scenario: 書籍下架後的購買與存取權限
    Given 有一本已上架的電子書，提供線上閱讀與 EPUB 下載
    And 讀者 A 已購買該書，且已購權益仍有效
    And 讀者 B 尚未購買該書
    When 管理員將該書下架
    Then 讀者 B 不能購買該書
    And 讀者 A 仍可線上閱讀該書並下載 EPUB

  Scenario: 書籍停止存取後的購買與存取權限
    Given 有一本已上架的電子書，提供線上閱讀與 EPUB 下載
    And 讀者 A 已購買該書，且已購權益仍有效
    And 讀者 B 尚未購買該書
    When 管理員將該書設為停止存取並填寫公開原因
    Then 讀者 B 不能購買該書
    And 讀者 A 不能線上閱讀該書，也不能下載 EPUB
