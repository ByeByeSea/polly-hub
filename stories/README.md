# 小故事卡（stories/）

唸給仔仔和阿梨聽的五分鐘小故事卡收藏，題材取自閱讀角落。
這是一個獨立的 PWA（`stories/index.html`），不影響 Polly Hub 首頁與其他欄目。

## 現有故事卡

| 檔案 | 標題 | 日期 |
| --- | --- | --- |
| `first-principles.html` | 把問題拆到最底層（第一性原理） | 2026-12-22 |
| `see-doctor.html` | 用英文看醫生 |
| `take-mrt.html` | 用英文搭捷運 |
| `zoo.html` | 用英文逛動物園 |
| `birthday-party.html` | 用英文過生日派對 |
| `weather.html` | 用英文聊天氣 |
| `snowman.html` | 用英文堆雪人 |
| `buy-fruit.html` | 用英文在超市買水果 |
| `phone-call.html` | 用英文打電話 |
| `ask-time.html` | 用英文問時間 |
| `swimming-pool.html` | 用英文去游泳池 |
| `buy-gift.html` | 用英文買一份禮物 |
| `ask-directions.html` | 用英文問路：廁所在哪裡？ |
| `borrow-things.html` | 在學校用英文借東西 |
| `winter-solstice.html` | 把太陽吃回來（冬至湯圓） |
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
| `egypt-pyramid.html` | 兩百三十萬塊石頭的接力賽 | 2026-12-17 |
| `moomin-museum.html` | 一棟比大人還高的藍色小屋 | 2026-12-17 |
| `brain-muscle.html` | 大腦像肌肉，越練越壯 | 2026-12-17 |
| `bird-name.html` | 名字是第一張地圖 | 2026-12-17 |
| `rubber-ducks.html` | 黃色小鴨的海洋旅行 | 2026-12-17 |
| `squirrel-forest.html` | 忘記的那一顆，長成了森林 | 2026-12-17 |
| `sneeze.html` | 噴嚏不能憋 | 2026-12-17 |
| `voice-game.html` | 用說話做遊戲 | 2026-12-17 |
| `good-questions.html` | 好問題的魔法 | 2026-12-17 |
| `exponential.html` | 一粒米變成一座山 | 2026-12-17 |
| `word-travelers.html` | 單字旅行者 | 2026-12-17 |
| `orange-color.html` | 橘子先，還是顏色先？ | 2026-12-17 |
| `map-lies.html` | 地圖為什麼會騙人？ | 2026-12-17 |
| `mariana-trench.html` | 地球上最深的地方 | 2026-12-17 |
| `green-sahara.html` | 沙漠底下，藏著一座湖 | 2026-12-17 |
| `kuroshio.html` | 台灣旁邊的暖流高速公路 | 2026-12-17 |
| `date-line.html` | 今天和昨天只隔一條線 | 2026-12-17 |
| `spinning-earth.html` | 地球在轉，我們為什麼沒感覺？ | 2026-12-17 |
| `order-food.html` | 用英文點一份餐 | 2026-12-17 |
| `introduce-myself.html` | Hi! 用英文介紹自己 | 2026-12-17 |
| `fraction-pizza.html` | 披薩切一切，分數跑出來 | 2026-12-17 |
| `symmetry.html` | 世界是對稱的嗎？ | 2026-12-17 |
| `first-aid.html` | 流鼻血、燙傷怎麼辦？ | 2026-12-17 |

## 新增一張故事卡時

1. 把新的故事卡 HTML 放進 `stories/`（自包含單檔，圖片內嵌）。
2. 在 `stories/index.html` 的清單最上方加一張卡片連結。
3. 把新檔案路徑加進 `stories/sw.js` 的 `ASSETS`，並把 `CACHE` 版本號 +1（例如 `stories-v1` → `stories-v2`），讓已安裝的 PWA 更新。
4. 更新本檔案的表格。
5. 開 PR 合併後，GitHub Pages 會自動更新。
