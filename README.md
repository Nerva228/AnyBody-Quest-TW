# AnyBody-Quest-TW｜AnyBody 8.0 生物力學互動闖關學習網

專為**台灣繁體中文（`zh-Hant-TW`）手機行動學習**與 **Q1/Q2 生物力學論文研究**打造的 **AnyBody Modeling System 8.0 / AMMR 3.0** 互動式 PWA 學習平台。

- 📱 **手機即時學習網址（免費 GitHub Pages）**：<https://nerva228.github.io/AnyBody-Quest-TW/>
- 🧩 **架構**：零框架、零第三方 npm 套件，純 ES Module + SVG 即時物理運算
- 🔒 **版權隔離（方案 A 雙 Repo 分離）**：
  - 本 **Public Repo（`AnyBody-Quest-TW`）** 僅存放 **100% 原創繁中互動教學內容、客製 SVG、沙盒運算與外部連結**，絕不包含任何商業軟體檔案。
  - 隨商業授權附帶的本機 `AnyBody.8.0` 參考資料夾（`AMMR`、`anyscript-demos`、`Documentation`），僅存放於個人 **Private Repo（[`Nerva228/My-AnyBody-Tutorial`](https://github.com/Nerva228/My-AnyBody-Tutorial)）**（內嵌的 `Python` 執行環境不需備份）。

---

## 🗺️ 5 大世界 × 21 關學習地圖

| 世界 | 關卡 | 主題核心 |
|---|---|---|
| **世界 1** | `01`–`05` | **幾何骨頭、旋轉與驅動**：AMMR 3.0 地圖、骨頭與 ISB 座標／Wrapping、旋轉順序（XYZ/ZXY/YXY＋萬向節鎖）、6 大關節＋4 種驅動波形＋`Soft/Hard`＋`Reaction.Type = Off` 陷阱、人機接觸與 `AnyGeneralMuscle` |
| **世界 2** | `06`–`09` | **逆動力學與代謝引擎**：求解器黑箱管線、Simple vs 3-Element Hill 肌肉校正、肌肉徵召最佳化（Polynomial / MinMax / AuxLinear）、代謝功耗 `Pmet`/`Pmet2`（Margaria / Bhargava / Umberger） |
| **世界 3** | `10`–`13` | **動作捕捉與個人化**：AnyMoCap（C3D/BVH）、無測力板 GRF Prediction、Scaling 與 MRI/CT Morphing、Class Templates 與 `#define` 巨集 |
| **世界 4** | `14`–`17` | **三大研究主戰場**：脊椎人因與外骨骼（L4/L5）、肩臂 GH 穩定與旋轉肌袖復健、**Concept2 滑座式划船機（Rowing Ergometer）閉鏈全身建模**、**划船機肌力/關節反力與分區代謝 `Pmet2` 最佳化** |
| **世界 5** | `18`–`21` | **FDK/FEA、Python 與 Q1/Q2 發表**：FDK 與 SOLIDWORKS/FEA 耦合、`AnyPyTools` 多核批次與 RLM `-22` 避坑、EMG/體內力 V&V 驗證與敏感度、Q1/Q2 Methods 寫法與 Reviewer 攻防 |

---

## 📱 5 分頁手機 App 功能

1. **🗺️ 地圖圖譜**：頂部切換「5 世界逐關地圖」↔「6 區互動人體骨骼圖譜（Body Atlas）」
2. **🧪 力學沙盒**（隨時開放）：
   - 旋轉順序（XYZ/ZXY/YXY＋萬向節鎖）＋驅動波形＋`Reaction.Type` 陷阱
   - Concept2 划船機 Ergometer 全身姿態×受力×分區代謝 `Pmet2`（支援動態播放）
   - 脊椎搬運×外骨骼助力×肌肉徵召冪次 `p`
   - 肩臂外展×旋轉肌袖撕裂代償
3. **📚 研究工具**（隨時開放）：Q1/Q2 論文靈感庫、AMMR 3.0 `SelectedOutput` 路徑速查卡、AnyScript Forum 除錯急救箱、18 項 V&V 投稿清單（可匯出 Markdown）、官方資源與 Private Repo 同步指令
4. **🃏 術語牌庫**：中英雙標 3D 翻牌卡（待複習／已精通篩選）
5. **🏆 成就同步**：XP／等級／徽章、「研究員自由模式」一鍵全解鎖開關、**GitHub Gist 跨裝置同步**、JSON 備份還原、PWA 版號自動偵測更新

---

## 🔄 手機自動同步更新流程

1. 任何課程內容或功能調整後，merge / push 到本 Repo 的 `main` 分支。
2. GitHub Actions（`.github/workflows/deploy-pages.yml`）會自動驗證 21 堂課、執行單元測試、打包 `./web/dist`（產生新版 `version.json` 與 SW 版號）並部署至 <https://nerva228.github.io/AnyBody-Quest-TW/>。
3. 手機開啟 App（或切換回前景）時會自動比對 `version.json`，有新版即跳出「**立即更新**」橫幅。

---

## 🔐 GitHub Gist 跨裝置進度同步（選用）

App 的學習進度、XP、術語牌庫與投稿 V&V Checklist 預設存於瀏覽器 `localStorage`。如需跨裝置同步：

1. 前往 GitHub：**Settings → Developer settings → Personal access tokens → Tokens (classic)**。
2. 建立 Token，**只勾選 `gist` 權限**（建議效期選 `90 days` 或自訂 6–12 個月）。
3. 貼進 App **🏆 成就同步** 分頁並儲存即可（Token **只存於各裝置瀏覽器 `localStorage`**，絕不進入程式碼或 Repo）。

---

## 🧪 本機開發與驗證指令

```bash
npm --prefix web run validate   # 驗證 21 堂課與研究資料結構
npm --prefix web test           # 執行物理引擎與狀態合併單元測試
npm --prefix web run build      # 建置靜態 PWA 至 web/dist
npm --prefix web run preview    # 本機預覽 web/dist
```

---

## 🔗 官方參考資源與授權聲明

- AnyBody Publications：<https://www.anybodytech.com/resources/anybodypublications/>
- AnyBody Tutorials：<https://anyscript.org/tutorials/index.html>
- AnyScript Forum：<https://forum.anyscript.org/>

> 本專案為個人原創學習輔助工具，與 AnyBody Technology A/S 無官方隸屬關係。AnyBody™、AMMR™ 與 AnyScript™ 為 AnyBody Technology A/S 之商標。本 Repo 不含任何官方文件原文、官方截圖或軟體安裝檔案。
