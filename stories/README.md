# 小故事卡（stories/）

唸給仔仔和阿梨聽的五分鐘小故事卡收藏，題材取自閱讀角落。
這是一個獨立的 PWA（`stories/index.html`），不影響 Polly Hub 首頁與其他欄目。

## 現有故事卡

| 檔案 | 標題 | 日期 |
| --- | --- | --- |
| `hope-diamond.html` | 一顆坐郵車旅行的藍色鑽石（希望之鑽） | 2026-12-16 |
| `christmas-truce.html` | 平安夜，敵人唱起同一首歌（聖誕休戰） | 2026-12-17 |
| `meshtastic.html` | 沒訊號，也能傳話（Meshtastic） | 2026-12-17 |
| `physiological-sigh.html` | 連吸兩口氣，慢慢吐出來（生理性嘆息） | 2026-12-17 |
| `ai-detective.html` | 嫌疑犯會說謊的城市（AI 偵探） | 2026-12-17 |
| `sperm-whale-sleep.html` | 站著睡覺的巨人 | 2026-12-17 |
| `magnet-fire.html` | 磁鐵隔空吸火 | 2026-12-17 |
| `solar-glass.html` | 會發電的玻璃 | 2026-12-17 |
| `water-from-air.html` | 在沙漠裡，從空氣裡擠出水來 | 2026-12-17 |
| `alishan-train.html` | 會碰壁的紅色小火車 | 2026-12-17 |
| `gold-museum.html` | 搖一搖，淘出金子 | 2026-12-17 |
| `origami-space.html` | 摺紙上太空 | 2026-12-17 |
| `crab-molting.html` | 倒退著走出自己 | 2026-12-17 |
| `robot-hand.html` | 會輕輕拿雞蛋的機器人手掌 | 2026-12-17 |
| `secret-exchange.html` | 公開交換秘密 | 2026-12-17 |

## 新增一張故事卡時

1. 把新的故事卡 HTML 放進 `stories/`（自包含單檔，圖片內嵌）。
2. 在 `stories/index.html` 的清單最上方加一張卡片連結。
3. 把新檔案路徑加進 `stories/sw.js` 的 `ASSETS`，並把 `CACHE` 版本號 +1（例如 `stories-v1` → `stories-v2`），讓已安裝的 PWA 更新。
4. 更新本檔案的表格。
5. 開 PR 合併後，GitHub Pages 會自動更新。
