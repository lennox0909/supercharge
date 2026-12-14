---
title: 像除錯系統一樣管理專注力
en_title: Debugging Your Attention Like a Production System
date: 2026-12-12 09:30:00 +0800
topic: engineering
topic_label: 工程 Engineering
stage: budding
summary: 把專注力視為高成本的單執行緒運算資源：從 Context Switching、中斷成本與批次處理的角度，重新設計每天的深度工作節奏。
tags: [focus, deep-work, engineering-habits]
---

工程師在調校系統效能時，對 **Context Switching（脈絡切換）** 的代價非常敏感——執行緒切換過於頻繁，CPU 就會把大量週期耗在保存與載入狀態，而不是推進真正的工作。然而回到自己的日常行程，我們卻經常允許通知、即時通訊與零碎會議每 15 分鐘就打斷大腦一次。

## 專注力瓶頸的三個訊號

如果一天結束時覺得很累，卻說不出完成了哪件關鍵推進，通常可以從三個系統指標看出端倪：

1. **中斷頻率過高（High Interrupt Rate）**：未關閉的非同步通知讓大腦長期停留在淺層警戒狀態。
2. **工作記憶體溢出（Working Memory Thrashing）**：同時開啟超過三個未收斂的任務，每次切回來都要重新載入背景脈絡。
3. **缺乏明確的完成定義（Undefined Done State）**：任務粒度太大（例如「重構認證模組」），導致啟動門檻過高而轉去處理簡單的雜事。

## 三個可立即落地的工程解法

### 把非同步訊息改為批次輪詢（Batch Polling）

即時通訊預設是 Push 模式，但深度工作需要 Pull 模式。將回覆訊息集中在固定時段（例如 11:30 與 16:30）批次處理，既不會漏掉重要溝通，也能把上午保留成完整的連續區塊。

### 用「單一暫存區」卸載腦中雜念

寫程式或寫作到一半冒出新想法時，不要立刻切分頁去查。把它丟進一個純文字 Scratchpad，讓大腦放心釋放這個暫存指標，等這個專注區塊結束後再統一分流。

```text
[Deep Work Block: 90 min]
  Goal: 完成 Jekyll 數位花園篩選腳本與無障礙鍵盤操作
  Interrupt Buffer:
    - 晚點確認 RSS feed 格式
    - 整理逆向思考的案例表格
```

### 在收尾前寫下「下一次的啟動指令」

每天結束工作前花兩分鐘，寫下明天坐下來第一個要做的最小動作（例如「開啟 `_models/inversion.md` 補上事前驗屍範例」）。這相當於為自己的大腦寫入一份乾淨的 Checkpoint，大幅降低隔天的冷啟動成本。
