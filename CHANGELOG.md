# 版本更新紀錄（CHANGELOG）

## v1.2.4（2026-12-07）

### 修復問題
- 縮小結局學生遞零食階段（`handover`）的對話框字級、內距與按鈕尺寸，並將對話框往左微調至 `right: 31%`，避免擋住人物或零食包裝。
- 更新 `index.html` 版本參數為 `ending-handover-20261207j`。

### 異動檔案清單
- `styles.css`
- `index.html`
- `CHANGELOG.md`

## v1.2.3（2026-12-07）

### 修復問題
- 將最後休館畫面的館員對話框往左下方拉近至 `left: 26%; top: 14%`，讓尖角緊鄰左側館員，不再離館員太遠。
- 更新 `index.html` 版本參數為 `ending-librarian-20261207i`。

### 異動檔案清單
- `styles.css`
- `index.html`
- `CHANGELOG.md`

## v1.2.2（2026-12-07）

### 修復問題
- 結局對話（學生、巧達、館員）的說話者標籤加上與開場一致的圓角底色（學生青藍、巧達淺紫、館員淺綠）。
- 放大結局學生與巧達對話框的標題與內文字級（內文由 18px 放大至 20px～25px），讓閱讀體驗與前面一致。
- 縮小結局畫面的巧達角色尺寸（橫向由 68% 縮為 52%、直向縮為 34%），並微調巧達對話框位置。
- 更新 `index.html` 版本參數為 `ending-polish-20261207h`。

### 異動檔案清單
- `styles.css`
- `index.html`
- `CHANGELOG.md`

## v1.2.1（2026-12-07）

### 清理與瘦身
- 移除 `assets/` 中 27 張未使用的舊版 PNG 圖片（48.83 MB）與 `assets/books/` 中 3 張已被 `-large.webp` 取代的舊書封。
- 移除 `tools/sort-lesson-outro.html` 與 `backups/` 內大量舊版備份及測試暫存檔（共釋放約 1.51 GB 本機空間）。
- 正式專案僅保留現役網頁程式、說明文件、測試檔、16 張 WebP 圖檔、1 支教學影片與 20 張現役書封（合計約 3.32 MB）。

### 異動檔案清單
- 刪除 `assets/*.png`（27 個檔案）
- 刪除 `assets/books/0010331984.webp`、`0010491944.webp`、`0010755603.webp`
- 刪除 `tools/sort-lesson-outro.html`
- 更新 `CHANGELOG.md`

## v1.2.0（2026-12-07）

### 新增功能
- 拼圖獎勵頁每輪拼好 3 片後，不再自動跳頁，改於原本下方 3 片拼圖的空位正中央顯示「拼好了！」按鈕，由學生點擊後再進入下一關（或結局）。

### 修復問題
- 同步更新拼圖單元測試、平板版面測試與 `index.html` 版本參數（`puzzle-done-20261207g`）。

### 異動檔案清單
- `index.html`
- `styles.css`
- `script.js`
- `tests/puzzle.test.cjs`
- `tests/tablet-browser.test.cjs`
- `CHANGELOG.md`

## v1.1.5（2026-12-07）

### 新增功能
- 第二關示範影片改為播放完畢後才顯示「開始排序挑戰」按鈕（若因省電模式等原因無法自動播放，會自動顯示按鈕避免卡關）。

### 修復問題
- 將「書背上的密碼」書脊圖與各關卡 CSS 背景圖於首頁載入時轉為記憶體內嵌資料（Data URL）寫入 CSS 變數，徹底解決 iPad Safari 切換至書背介紹與第二關示範頁時背景延遲出現的問題。
- 放大第二關示範影片（`#sortVideo`）尺寸並放寬卡片寬度，讓平板上觀看示範更清晰。
- 更新 `index.html` 版本參數為 `video-big-bg-instant-20261207f`。

### 異動檔案清單
- `script.js`
- `styles.css`
- `index.html`
- `CHANGELOG.md`

## v1.1.4（2026-12-07）

### 修復問題
- 將開場第 4～6 段飄浮飛書（`.story-loose-book`）往右上方調整至 `right: 12%; top: 6%` 並收斂飄動範圍，避免被館員或學生的對話框遮擋。
- 更新 `index.html` 版本參數為 `loose-book-20261207e`。

### 異動檔案清單
- `styles.css`
- `index.html`
- `CHANGELOG.md`

## v1.1.3（2026-12-07）

### 修復問題
- 改為在開場頁面載入完成後即提前於背景預載並解碼全部場景圖、角色圖、書脊圖、拼圖、20 本書封與教學影片（以極小隱藏 DOM 維持 iPad Safari 圖片解碼快取，並避免影片搶佔圖片頻寬），解決後面關卡背景與書背圖片延遲出現的問題。
- 放大「書背上的密碼」（`#sortIntro`）頁面的標題、說明內文、步驟標籤、按鈕與書脊數字字級，提升平板閱讀清晰度。
- 更新 `index.html` 版本參數為 `preload-all-20261207d`。

### 異動檔案清單
- `index.html`
- `script.js`
- `styles.css`
- `CHANGELOG.md`

## v1.1.2（2026-12-07）

### 修復問題
- 加速拼圖圖案顯示：進館時提前將 `assets/snack.webp` 轉為記憶體內嵌資料（Data URL），避免 iPad Safari 每次繪製 SVG 拼圖時重新抓取或延遲解碼。
- 加速第一關書封顯示：進入巧達對話與任務一介紹時，提前抽選並預載解碼當局 2 本題目書封，點進題目與切換反差題時即可即時顯示。
- 更新 `index.html` 版本參數為 `preload-speed-20261207c`。

### 異動檔案清單
- `script.js`
- `index.html`
- `CHANGELOG.md`

## v1.1.1（2026-12-07）

### 修復問題
- 縮短館員說話時與對話框之間的距離（將橫向對話框往左拉近至 `left: 25.5%` 並微調高度至 `bottom: 31%`），讓尖角緊鄰館員且仍完全避開裙襬與右側學生。
- 加寬館員與學生對話框（橫向最大寬度至 `min(45.5vw, 600px)`、直向至 `min(86vw, 620px)`）並微調字級與標題單行顯示，修正「書……自己飛起來了？」與其他較長對白因框寬不足自動折行的問題。
- 更新 `index.html` 版本參數為 `tablet-dialogue-20261207b`。

### 異動檔案清單
- `styles.css`
- `index.html`
- `tests/tablet-browser.test.cjs`
- `CHANGELOG.md`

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
