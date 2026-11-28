# 風行春漾 React 網站（Figma 拆件版）

設計來源：Figma `C3n5ptFfvZuDc4pZzcseIp`，主要頁面 `1:2`、學校頁 `160:80`、學校卡 `160:130`、曲目彈窗 `290:35`、展開選單 `175:52`。

## 啟動

```bash
npm install
npm run dev
```

使用 Vite + React + 原生 CSS，未使用 Tailwind。`vite.config.js` 啟用 React 自動 JSX 轉換；`src/main.jsx` 保持指定內容，`src/App.jsx` 按區塊引用所有元件。

## 修改指南

- `src/data/content.js`：六所學校、七首曲目、社團介紹及 footer 單位內容；新增圖片 import 後填入 `image` 或 `logo`。
- `src/components/Header.jsx`：頂部固定導覽及漢堡選單。
- `src/components/Home.jsx`：首頁 891px 高主題視覺，現為文字示意。原設計是四張主題字圖片。
- `src/components/About.jsx`：三段式公演／團體／指揮介紹，點擊可展開並捲動長文字。
- `src/components/Schools.jsx`：卡片與學校介紹彈窗，圖片、Logo、文案保留可替換。
- `src/components/Program.jsx`：七首曲目與可捲動的介紹彈窗。
- `src/components/Team.jsx`、`Ensemble.jsx`、`Visit.jsx`：Figma 頁面未完整提供，暫時保留清楚的佔位區。
- `src/styles.css`：樣式入口，依序載入共用與元件樣式，請保留載入順序以維持 CSS 覆蓋關係。
- `src/global.css`：全域樣式、共用區塊樣式與 CSS 顏色變數。
- `src/components/*.css`：對應元件的樣式；`Placeholder.css` 和 `Modal.css` 分別提供共用圖片佔位與彈窗樣式。Team、Ensemble、Visit 目前共用 `global.css` 中的佔位區樣式，沒有各自的 CSS。

## 尚需自行放入的圖片

Figma MCP 回傳的是有時效的素材連結，執行環境無法直接取得這些圖片，因此為避免專案引用過期遠端 URL，**沒有把截圖當作首頁，也沒有以錯誤圖片替代**。請把原圖下載後放在 `src/assets/`，在 `content.js` 或對應 JSX 中 import。Figma 目前可見的社團照片包括：玉虹 DSCF0967、嵐軒 IMG_6142、咸池 images、霏雪 IMG_9835，其他兩張在來源中為白色佔位圖。

## 與原稿差異

Figma 原稿為 428px 手機版，首頁與學校頁分別是兩個獨立 Frame。依你提供的 `App.jsx` 架構，本版本將它們合併成一個可捲動的單頁網站。尺寸與主要卡片樣式盡量保留；首頁標題圖片、部分詳細文案、人員名單、演出資訊尚無可驗證的完整素材，採用佔位內容，並非像素級完整還原。
