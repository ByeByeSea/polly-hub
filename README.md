# Polly 的珍藏（合併版 PWA hub）

一個外部入口統整全部收藏，五個分頁，每則原文連結原封不動：

| 分頁 | 資料檔 | 內容 |
|---|---|---|
| 珍藏日報 | `data-ribao.json` | 每日期數、主題標籤、搜尋、IG 縮圖 |
| 閱讀角落 | `data-yuedu.json` | 教育實驗室全部文章：搜尋、🎲 抽一篇、最新 10、瀏覽全部（吸收教育實驗室總整理）、仔仔／阿梨分開的已讀紀錄 |
| Ai資訊 | `data-ai.json` | FB 關於Ai＋IG Ai 收藏，依來源篩選、搜尋 |
| IG收藏櫃 | `data-ig.json` | 全部收藏櫃名與篇數，可搜尋（逐篇清單在 IG App） |
| 河溪相框 | `data-hexi.json` | 已確認的相框設計，掃描進度註明 |

## 結構

- `index.html` — 入口殼＋分頁導覽，各分頁 JSON 點開才載入（lazy-load）
- `manifest.webmanifest` / `sw.js` / `icon.svg` — PWA：手機加到主畫面、離線可看已載入內容；HTML 與 JSON 採 network-first，新資料立刻生效
- `preview.html` — 單檔預覽版（資料內嵌，閱讀角落只含最新 200 篇）

## 每日更新怎麼運作

Muse 這邊每天同步後，把各分頁 JSON 更新並 commit 到 repo，GitHub Pages 固定連結自動是最新版：

- 珍藏日報：每天 08:00 出刊後更新 `data-ribao.json`
- 閱讀角落：每天 05:00 同步後更新 `data-yuedu.json`（有變化才推）
- Ai資訊／IG收藏櫃／河溪相框：隨每日 FB/IG 同步與河溪掃描更新對應 JSON

## 待辦（上線前）

1. Polly 建公開 repo 並授權 Muse GitHub App 存取該 repo
2. 推上 repo、開 GitHub Pages（main 分支、root）
3. 每日排程改推這個 repo（取代或併行現有兩個 PWA repo，確認後再退場舊的）
