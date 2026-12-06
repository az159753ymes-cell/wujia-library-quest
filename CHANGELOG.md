# 版本更新紀錄（CHANGELOG）

## v1.1.0（2026-12-07）

### 新增功能
- 支援依 iPad Safari 實際可視高度（Visual Viewport）動態調整遊戲畫布。
- 開場對話自動換行規則新增支援問號「？」。

### 修復問題
- 修正平板開場館名可能被工具列裁切、底部露出背景底色與頁面可上下滑動的問題。
- 修正進場與開場人物雙腳被裁切，以及橫向 1024×700 第 5 段對話框碰到學生手部的問題。
- 調整館員與學生對話框高度與尖角位置，保留四角圓弧與指向尖角，避開衣服並從伸出手上方指向學生。
- 更新 `index.html` 靜態資源版本參數，確保平板重新開啟時載入新版畫面。

### 異動檔案清單
- `index.html`
- `script.js`
- `styles.css`
- `tests/story-flow.test.cjs`
- `tests/tablet-browser.test.cjs`
- `系統架構書.md`
- `教師使用說明.md`
- `CHANGELOG.md`
