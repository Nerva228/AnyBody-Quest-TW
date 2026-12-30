import { OFFICIAL_LINKS } from './curriculum-meta.js';

export const LESSONS_W5 = [
  {
    id: '18',
    world: 5,
    title: '骨科 FDK 與 SOLIDWORKS / FEA 耦合',
    subtitle: '解鎖 Force-Dependent Kinematics 微動接觸與 AnyMechOutputFileForceExport',
    estimatedMinutes: 8,
    xpReward: 165,
    tags: ['FDK', 'STL 接觸', 'FEA 耦合', 'SOLIDWORKS'],
    diagramType: 'fdk-fea',
    microCards: [
      {
        tag: '突破剛性關節',
        title: 'FDK 讓「力量」決定關節的微小滑移與微動！',
        body: '一般關節是死硬的運動學軸；FDK 在特定自由度釋放微位移，讓韌帶彈力與軟骨/植體接觸力達平衡。',
        bullets: [
          '經典應用：人工膝關節 (TKA) 內外滑移、椎間盤/小面關節剛度。',
          'AMMR 內建 KneeSimulator 與 SpineFixationWithForceDepKinematics。'
        ]
      },
      {
        tag: '雙軟體橋樑',
        title: 'MSK → FEA 順序耦合：傳遞完整肌力與邊界力',
        body: '用 AnyMechOutputFileForceExport 把單一剛體（如股骨/L5 椎體）上所有作用力導出給 ANSYS/Abaqus！',
        bullets: [
          '包含肌肉張力、韌帶力、關節反力與慣性項，確保 FEA 局部自平衡！',
          '配合 SOLIDWORKS Exporter 可把客製植體/輔具幾何一鍵轉 AnyScript。'
        ]
      },
      {
        tag: '收斂心法',
        title: 'FDK 最怕太硬、太快、穿透太深',
        body: '計算時間通常是純逆動力學的 5–20 倍，除錯先從粗網格與低剛度開始。',
        bullets: [
          '確保每個 FDK DOF 都有雙向抵抗力（韌帶或彈簧）。',
          '合理設定 ForceTol 容差，先驗證單幀平衡再擴展全週期。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：只丟「關節接觸力」進 ANSYS，漏掉肌肉力與慣性力',
      mistake: '在 FEA 裡固定股骨遠端、只在股骨頭施關節力，忽略了臀肌與股四頭肌拉扯產生的彎矩平衡，應力分布失真 2–3 倍！',
      fix: '永遠使用 AnyMechOutputFileForceExport 輸出該骨節完整自平衡力系（Muscle + Joint + Inertia）並確認殘餘合力趨近 0。'
    },
    deepDive: {
      title: '進階細節：FDK 雙層求解與殘餘容差',
      items: [
        {
          heading: 'FDK 核心平衡條件',
          text: '在內層執行標準逆動力學求解肌力；外層則透過非線性求根器微調指定的 FDK 自由度 α_FDK，直到該方向上的淨殘餘力 F_residual ≈ 0。',
          formula: 'InverseDynamics(α_FDK) → F_res(α_FDK) = 0  (|F_res| < ForceTol)'
        },
        {
          heading: '前沿加速：Neural Network Surrogate（Klooster et al., 2026）',
          text: '若想對植體擺位做上千次 FDK/FEA 最佳化，可先用 AnyPyTools 跑 200–500 組樣本訓練代理模型，速度提升百倍以上！'
        }
      ]
    },
    flowSimulator: {
      title: 'AnyBody → FDK 微動接觸 → FEA 應力傳遞流程',
      description: '點按步驟追蹤「多體肌力」如何無損交棒給有限元素分析。',
      nodes: [
        { id: 'fdk', icon: '🦴', label: 'FDK 微動' },
        { id: 'eq', icon: '⚖️', label: '殘餘力歸零' },
        { id: 'exp', icon: '📤', label: 'ForceExport' },
        { id: 'fea', icon: '🧩', label: 'ANSYS / Abaqus' }
      ],
      scenarios: [
        {
          name: '完整自平衡耦合',
          steps: [
            { activeNode: 'fdk', badge: 'Outer Loop', text: '在膝關節 M-L 與 A-P 軸啟用微位移試探。', payload: 'FDK DOF = 2 (Soft Contact + Ligaments)' },
            { activeNode: 'eq', badge: 'Converge', text: '迭代至殘餘力小於容差，得出真實雙室接觸分佈。', payload: '|F_residual| = 0.08 N < 0.3 N' },
            { activeNode: 'exp', badge: 'Export', text: '匯出股骨或 L5 上全體肌力、關節反力與慣性力。', payload: 'AnyMechOutputFileForceExport → L5.txt' },
            { activeNode: 'fea', badge: 'Stress', text: '在 FEA 匯入自平衡負載，精準評估椎體/骨釘 von Mises 應力！', payload: 'Max Principal Stress Validated' }
          ]
        },
        {
          name: '錯誤：忘記給雙向韌帶剛度',
          steps: [
            { activeNode: 'fdk', badge: 'Unstable', text: '釋放了 A-P 微位移但沒放韌帶拉住，骨頭無限滑走。', payload: 'No Passive Stiffness!' },
            { activeNode: 'eq', badge: 'Diverge', text: '殘餘力劇烈震盪，達到最大迭代次數仍無法收斂。', payload: 'ERROR: FDK failed to converge' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你做了一篇「MSK–FEA 耦合分析植體應力」論文，Reviewer 問：「你的 FEA 股骨模型只施加了關節接觸力嗎？這組負載與 AnyBody 座標對齊、且符合力學自平衡嗎？」',
      question: '最專業的回答做法是什麼？',
      options: [
        {
          label: '明確列出使用 AnyMechOutputFileForceExport 匯出包含肌力、關節反力與慣性項之全體力系，並附上 FEA 邊界固定處反力趨近於 0 的驗證數據',
          isBest: true,
          consequence: '直接展示自平衡耦合的黃金驗證，審稿人立刻放心！',
          explanation: '殘餘反力趨近 0 是 MSK→FEA 座標轉換與力系傳遞無誤的鐵證。'
        },
        {
          label: '回覆「我們只施加了單一壓迫力，應該差不了多少」',
          isBest: false,
          consequence: '漏掉肌肉與慣性會徹底改變彎矩與局部應力集中，極易被退稿。',
          explanation: '多體轉有限元素必須保留完整生理負荷條件。'
        },
        {
          label: '回答「把座標單位從 mm 改 m 是目測擺上去的」',
          isBest: false,
          consequence: '幾何未嚴格對齊會產生巨大的虛假偏心彎矩！',
          explanation: '必須基於相同的解剖座標系轉換矩陣。'
        }
      ],
      methodsSnippet: 'A sequentially coupled musculoskeletal–finite element (MSK–FE) workflow was established. Complete self-equilibrating boundary loads—including muscle, ligament, joint reaction, and inertial forces—were exported via AnyMechOutputFileForceExport from AnyBody and mapped to the FE mesh in the identical anatomical reference frame.'
    },
    codePuzzle: {
      title: '匯出 L5 椎體自平衡力給 FEA',
      language: 'anyscript',
      prompt: '依序組裝將 L5Seg 全部作用力匯出為文字檔的物件：',
      blocks: [
        'AnyMechOutputFileForceExport ForceOut = {',
        '  FileName = "Output/ForceL5.txt";',
        '  AllSegmentsInStudyOnOff = Off;',
        '  AnySeg &L5 = Main.HumanModel.BodyModel.Trunk.SegmentsLumbar.L5Seg; };'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先開匯出物件、設定檔名、關閉全體輸出避免檔案過大，再綁定目標剛體 L5。'
    },
    flashcards: [
      { en: 'FDK (Force-Dependent Kinematics)', zh: '力相關運動學', desc: '允許局部微位移由韌帶剛度與接觸力動態平衡決定，而非剛性鎖死。' },
      { en: 'AnyMechOutputFileForceExport', zh: '力學負載匯出器', desc: '把目標剛體上所有肌力、反力、慣性力打包匯出給 FEA 軟體。' },
      { en: 'Self-Equilibrating Loads', zh: '自平衡負載條件', desc: '全部外力與肌力合力矩為 0，確保 FEA 局部固定約束不產生假性應力。' }
    ],
    quiz: [
      {
        question: '從 AnyBody 匯出邊界條件給 ANSYS/Abaqus 分析單根骨頭應力時，哪種負載最正確？',
        options: ['只放關節接觸力', '包含肌肉力、關節反力與慣性項的完整自平衡力系', '只放體重乘 9.81'],
        answerIndex: 1,
        explanation: '漏掉肌肉與慣性會造成嚴重的彎矩與應力分布偏差。'
      },
      {
        question: '啟用 FDK 時，哪個條件最容易導致計算發散不收斂？',
        options: ['FDK 方向缺乏韌帶/彈簧阻力或接觸剛度過大', '電腦螢幕解析度太高', '檔名使用小寫字母'],
        answerIndex: 0,
        explanation: '必須有合理的被動雙向剛度與平滑接觸參數才能收斂。'
      }
    ],
    localFiles: [
      'AMMR/Application/Examples/KneeSimulator',
      'AMMR/Application/Examples/SpineFixationWithForceDepKinematics',
      'AMMR/Application/Examples/StandingLift/StandingLiftFEA.main.any',
      'anyscript-demos/ClassExamples/AnyOprSetForceDepKin.any',
      'anyscript-demos/ClassExamples/AnyMechOutputFileForceExport.any',
      'Documentation/'
    ],
    officialLinks: [
      { label: 'FDK 官方教材', url: 'https://anyscript.org/tutorials/ForceDependentKinematics/index.html' },
      { label: 'FEA 耦合官方教材', url: 'https://anyscript.org/tutorials/Finite_element_analysis/index.html' }
    ]
  },
  {
    id: '19',
    world: 5,
    title: 'Python 自動化：AnyPyTools 批次引擎',
    subtitle: '掌握 AnyPyProcess 多核平行運算、參數掃描與避開 RLM License -22 陷阱',
    estimatedMinutes: 8,
    xpReward: 165,
    tags: ['AnyPyTools', 'AnyPyProcess', 'batch', 'RLM -22'],
    diagramType: 'anypytools-grid',
    microCards: [
      {
        tag: '解放雙手',
        title: '不要再按 100 次 GUI「RunAnalysis」了！',
        body: 'AnyPyTools 用純 Python 驅動無介面 AnyBodyCon.exe，自動跑完數十位受試者與敏感度掃描！',
        bullets: [
          'macro list 操控：load → classoperation → run → dump。',
          '輸出自動轉 Python dict / NumPy array，無縫接軌 pandas 與 matplotlib。'
        ]
      },
      {
        tag: '經典授權踩坑',
        title: 'Return Code -22：授權席位不夠別硬開多核！',
        body: 'num_processes 若超過你的授權席位（例如單機版還開著 GUI），會立刻爆 License 錯誤！',
        bullets: [
          '批次開跑前先關掉 AnyBody.exe GUI。',
          '個人 node-locked 授權先設 num_processes=1，浮動授權再依席位放大。'
        ]
      },
      {
        tag: '論文級管線',
        title: '一次搞定 Monte Carlo 與統計圖表',
        body: '搭配 scipy/SPM1D，每次改完模型參數一鍵重算全部圖表與 p 值！',
        bullets: [
          '建議開啟 keep_logfiles=True，哪一個試驗爆掉馬上追查。',
          '存下 output .h5，未來畫新圖不必重新模擬。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：開 AnyBody GUI 同時跑 num_processes=8',
      mistake: '在 Jupyter Notebook 直接抄論壇範例 num_processes=5，忘了自己的授權一次只給 1–2 個席位，導致前幾筆全部報 Return code: -22！',
      fix: '確認授權類型（node-locked vs floating），把 num_processes 對齊可用席位，並加上 timeout 與 keep_logfiles=True 做穩健錯誤復原。'
    },
    deepDive: {
      title: '進階細節：Macro Commands 與參數注入加速',
      items: [
        {
          heading: 'SaveResults vs Dump',
          text: 'Dump 指令直接把指定 Output 變數抓回 Python 記憶體（超輕量）；若後續還要進 GUI 查看 3D 骨架動畫，才另外存 .anydata.h5。',
          formula: 'macrolist = [\n  Load("Main.any", defs={"EXO_ASSIST": 0.3}),\n  OperationRun("Main.Studies.InverseDynamicStudy.InverseDynamics"),\n  Dump("Main.Studies.InverseDynamicStudy.Output.Pmet")\n]'
        },
        {
          heading: '避免在 Windows 中文路徑執行 AnyBodyCon',
          text: '部分外部腳本或舊版 C3D 讀取器在含中文或空格的路徑容易失敗，建議將工作區放在純英文短路徑（例如 D:\\AnyBodyWork\\）。'
        }
      ]
    },
    flowSimulator: {
      title: 'AnyPyTools 自動化批次模擬與後處理管線',
      description: '觀察 Python 如何調度 AnyBodyCon、收斂變數並直接產出論文圖表。',
      nodes: [
        { id: 'py', icon: '🐍', label: 'Python Macro' },
        { id: 'cli', icon: '⚙️', label: 'AnyBodyCon' },
        { id: 'res', icon: '📦', label: 'Dict / H5' },
        { id: 'plt', icon: '📈', label: '論文圖表/SPM' }
      ],
      scenarios: [
        {
          name: '穩健批次執行',
          steps: [
            { activeNode: 'py', badge: 'Build', text: '建立 20 組划頻×擺幅參數組合與 macro 清單。', payload: 'app = AnyPyProcess(num_processes=1, keep_logfiles=True)' },
            { activeNode: 'cli', badge: 'Run', text: '靜默呼叫 AnyBodyCon 依序運算（已關閉 GUI 釋放授權）。', payload: '20/20 trials exited with code 0' },
            { activeNode: 'res', badge: 'Dump', text: '自動收集 L4L5、GH 與 Pmet2 陣列存檔快取。', payload: 'results.save("batch_rowing.h5")' },
            { activeNode: 'plt', badge: 'Plot', text: '自動計算 mean ± SD 帶狀圖與 SPM1D 顯著區間！', payload: 'Figure3_Rowing_Metab.svg ready!' }
          ]
        },
        {
          name: '錯誤：授權席位碰撞 (-22)',
          steps: [
            { activeNode: 'cli', badge: 'FAIL -22', text: '同時開了 5 個 AnyBodyCon，授權伺服器回傳無可用席位。', payload: 'Return code: -22 No license available' },
            { activeNode: 'py', badge: 'Fix', text: '降低 num_processes 並關閉 GUI，重跑失敗試驗即可恢復。', payload: 'Retry with num_processes=1 → PASS' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你完成 15 名受試者 × 6 條件 = 90 次模擬，審稿人要求你在 2 週大修內把全部 90 次模擬的徵召準則從 p=3 改用 p=2 重算一次並補表！',
      question: '有建立 AnyPyTools 自動化管線跟手動按 GUI 差多少？',
      options: [
        {
          label: '只改一行 defs={"RECRUIT_P": 2} 重新執行 Python 腳本，晚上睡覺自動跑完 90 組並重畫全套圖表與統計！',
          isBest: true,
          consequence: '大修效率差十倍以上，而且完全不會漏改任何一筆數據！',
          explanation: '這就是為什麼任何想發 Q1/Q2 的 AnyBody 研究者都必須掌握 AnyPyTools。'
        },
        {
          label: '打開 GUI 手動重複載入、修改、按 F7、存檔 90 次',
          isBest: false,
          consequence: '耗時數天且極容易出現一兩筆貼錯數據的人為災難。',
          explanation: '手動重工無法跟上頂刊修稿節奏。'
        },
        {
          label: '回信給審稿人說「太多筆了算不動，請不要要求」',
          isBest: false,
          consequence: '會被直接質疑研究嚴謹度而拒稿。',
          explanation: '敏感度分析是極常見的合理大修要求。'
        }
      ],
      methodsSnippet: 'Batch execution of subject trials and sensitivity perturbations was automated via AnyPyTools (driving AnyBodyCon in headless mode), enabling reproducible extraction of joint reaction forces, muscle activities, and metabolic power directly into Python for statistical analysis.'
    },
    codePuzzle: {
      title: '組裝 AnyPyTools 最小批次腳本',
      language: 'python',
      prompt: '依序組裝載入模型、執行分析並取回 Pmet 的 Python 程式：',
      blocks: [
        'from anypytools import AnyPyProcess, macro_commands as mc',
        'app = AnyPyProcess(num_processes=1, keep_logfiles=True)',
        'mac = [mc.Load("Main.any"), mc.OperationRun("Main.RunAnalysis"), mc.Dump("Main.Studies.InverseDynamicStudy.Output.Pmet")]',
        'res = app.start_macro(mac)'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先 import、初始化 AnyPyProcess、建立 macro list，最後呼叫 start_macro。'
    },
    flashcards: [
      { en: 'AnyPyTools / AnyPyProcess', zh: 'Python 批次驅動工具', desc: '透過命令列驅動 AnyBodyCon.exe，支援參數掃描、蒙地卡羅與資料萃取。' },
      { en: 'RLM Return Code -22', zh: '授權無可用席位錯誤', desc: '通常因同時啟動太多 process 或未關 GUI 導致，降低 num_processes 可解。' },
      { en: 'mc.Dump()', zh: '記憶體變數擷取指令', desc: '直接在巨集內撈回指定 Output 變數至 Python dict，無須匯出龐大暫存檔。' }
    ],
    quiz: [
      {
        question: '在 Jupyter 跑 AnyPyTools 突然跳出 Return code -22 (No license available)，第一件事該檢查？',
        options: ['確認 num_processes 未超過授權上限且關閉 AnyBody.exe GUI', '重裝 Windows', '把電腦音量調大'],
        answerIndex: 0,
        explanation: '這是經典的 RLM 授權併發席位不足警告。'
      },
      {
        question: '哪個設定最能幫助你抓出批次跑 50 筆時「為什麼只有第 37 筆失敗」？',
        options: ['keep_logfiles=True', '關掉螢幕', '刪掉 Main.any'],
        answerIndex: 0,
        explanation: '保留每個 thread 的獨立 log 檔能秒查失敗原因。'
      }
    ],
    localFiles: [
      'anyscript-demos/ClassExamples/AnyFunEx/AnyFunEx.py',
      'Documentation/',
      'AMMR/Application/MocapExamples/ADL_Gait_[beta]'
    ],
    officialLinks: [
      { label: 'AnyPyTools 官方 GitHub', url: OFFICIAL_LINKS.anyPyTools },
      { label: 'Forum 搜尋 AnyPyTools -22', url: `${OFFICIAL_LINKS.forum}search?q=AnyPyTools+license+-22` }
    ]
  },
  {
    id: '20',
    world: 5,
    title: '模型驗證與敏感度分析 (V&V)',
    subtitle: '把關 EMG 正規化波形 r / RMSE / SPM1D、OrthoLoad 體內力驗證與敏感度',
    estimatedMinutes: 8,
    xpReward: 170,
    tags: ['V&V', 'EMG Validation', 'SPM1D', 'Sensitivity'],
    diagramType: 'emg-validation',
    microCards: [
      {
        tag: '審稿護身符',
        title: 'Verification（算對方程）≠ Validation（貼近真實）',
        body: '沒有驗證的模型只是漂亮動畫；Q1/Q2 論文必備至少一種實驗交叉對比！',
        bullets: [
          '肌電驗證：比較模擬活化度 vs 實測 sEMG 的時序與波形相關係數 r。',
          '負荷驗證：對照公開體內植體量測庫（OrthoLoad 髖/膝/脊椎力）。'
        ]
      },
      {
        tag: 'EMG 對比眉角',
        title: '單位不同別硬比絕對值！要看正規化包絡線',
        body: 'sEMG 受到電極阻抗、脂肪厚度影響，標準做法是除 MVIC 或峰值後比較形狀。',
        bullets: [
          '必須校正電生理機電延遲 (Electromechanical Delay, EMD ≈ 30–100 ms)。',
          '搭配 Pearson r / Cross-correlation 或 Sprague-Geers 指標更全面。'
        ]
      },
      {
        tag: '統計升級',
        title: '用 SPM1D 比較整個 0–100% 動作曲線！',
        body: '只挑單一峰值做 t-test 容易遺漏相位偏移，SPM1D 是現代生醫頂刊大熱門。',
        bullets: [
          '一次告訴讀者「在週期的 18%–36% 區間顯著下降」。',
          '敏感度必掃：徵召冪次 p、肌力 ±10%、座高/綁帶錯位偏差。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：忽略 EMD 電機延遲或直接比未正規化肌電伏特值',
      mistake: '直接把 0.2 mV 的 EMG 跟 0.45 的模擬活化度相減算 RMSE，審稿人一看就判定缺乏基本訊號處理常識！',
      fix: 'sEMG 依 SENIAM 規範做帶通濾波→整流→低通包絡線→正規化 (%MVIC 或峰值)，模擬與實測皆正規化至 [0,1] 後再比較波形與 r/時差。'
    },
    deepDive: {
      title: '進階細節：推薦 V&V 報告指標組合',
      items: [
        {
          heading: 'Hicks et al. (2015) 肌肉骨骼驗證指南',
          text: '頂刊 Reviewer 常拿 Hicks 的檢核標準審查論文：是否重現能量/殘差平衡？是否量化輸入誤差？是否比對獨立未參與校正之量測？',
          formula: 'RMS_err = sqrt(mean((a_sim(t) - EMG_norm(t))²))\nr = cov(a_sim, EMG_norm) / (σ_sim · σ_EMG)'
        }
      ]
    },
    flowSimulator: {
      title: 'EMG 波形驗證與敏感度報告流水線',
      description: '點按步驟看實測肌電如何正確對齊並驗證 AnyBody 輸出。',
      nodes: [
        { id: 'emg', icon: '〰️', label: 'SENIAM 濾波' },
        { id: 'emd', icon: '⏱️', label: 'EMD 對齊' },
        { id: 'cor', icon: '📐', label: 'r / RMSE' },
        { id: 'spm', icon: '📊', label: 'SPM1D 檢定' }
      ],
      scenarios: [
        {
          name: 'Q1 標準驗證流程',
          steps: [
            { activeNode: 'emg', badge: 'Filter', text: '帶通 20–450 Hz → 全波整流 → 6 Hz 低通包絡線。', payload: 'Normalized by MVIC (0–1)' },
            { activeNode: 'emd', badge: 'Shift', text: '檢查並討論 50 ms 左右之電生理–力學延遲 (EMD)。', payload: 'Peak lag ≈ 48 ms (Expected)' },
            { activeNode: 'cor', badge: 'Metric', text: '回報目標肌群平均 r = 0.78–0.92，波形趨勢一致！', payload: 'Erector Spinae r = 0.86' },
            { activeNode: 'spm', badge: 'Stats', text: '對 0–100% 週期執行 paired SPM{t} 證明顯著區間。', payload: 'p < 0.01 across 18–39% cycle' }
          ]
        },
        {
          name: '錯誤：只放「像不像」的肉眼截圖',
          steps: [
            { activeNode: 'cor', badge: 'Missing', text: '只說「視覺上與肌電很吻合」，沒給 r 值或延遲統計。', payload: 'Qualitative only → Reviewer Reject!' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你投稿後收到審稿意見：「你們用 sEMG 驗證模擬肌力，但為何模擬峰值總是比 sEMG 峰值晚了大約 50 毫秒？而且只測單一受試者是不是無法代表全體？」',
      question: '最專業且具說服力的回應是？',
      options: [
        {
          label: '解釋約 30–100 ms 的機電延遲 (EMD) 屬正常神經肌肉傳導生理現象，補上 Cross-correlation lag 與全體受試者均值 ± SD 波形 r 值',
          isBest: true,
          consequence: '用生理常識化解疑問，並補齊群體統計證據！',
          explanation: 'EMG 反映動作電位激發，而力學輸出與肌肉活化高峰天然落後數十毫秒。'
        },
        {
          label: '悄悄把 EMG 圖表往右平移 50 ms 不跟審稿人講',
          isBest: false,
          consequence: '不透明的資料操作會毀掉整篇論文公信力。',
          explanation: '任何時間軸對齊都必須透明標註並給出延遲數值。'
        },
        {
          label: '回答「可能是電腦 CPU 運算比較慢所以晚 50 毫秒」',
          isBest: false,
          consequence: '完全混淆計算時間與物理時間軸！',
          explanation: 'CPU 速度不影響模擬物理時間座標。'
        }
      ],
      methodsSnippet: 'Simulated muscle activities were validated against linear-enveloped, normalized surface EMG (20–450 Hz bandpass, full-wave rectification, 6 Hz low-pass) across the full cycle using Pearson correlation coefficients and cross-correlation lag to account for electromechanical delay (~30–80 ms). Time-series differences were assessed via SPM1D (α = 0.05).'
    },
    codePuzzle: {
      title: '計算正規化 EMG 與模擬活化度相關係數',
      language: 'python',
      prompt: '依序組裝正規化並計算波形 r 值與 RMSE 的 Python 程式：',
      blocks: [
        'import numpy as np',
        'emg_n = emg_env / np.max(emg_env); sim_n = sim_act / np.max(sim_act)',
        'r = np.corrcoef(emg_n, sim_n)[0, 1]',
        'rmse = np.sqrt(np.mean((emg_n - sim_n) ** 2))'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先匯入 numpy、做峰值正規化、計算 corrcoef 相關係數，再求 RMSE。'
    },
    flashcards: [
      { en: 'EMD (Electromechanical Delay)', zh: '機電延遲', desc: '肌電訊號出現到真實肌力產生之間約 30–100 ms 的正常生理時差。' },
      { en: 'SPM1D', zh: '一維統計參數映射', desc: '專用於檢定 0–100% 連續動作週期波形顯著差異區的統計框架。' },
      { en: 'Sensitivity Analysis', zh: '參數敏感度分析', desc: '系統性微調假設參數（如徵召冪次 p、肌力 ±10%），證明主結論穩健。' }
    ],
    quiz: [
      {
        question: '模擬肌力峰值比 sEMG 包絡線峰值晚 45–60 ms，最合理的解釋是？',
        options: ['正常的機電延遲 (EMD)', '電腦顯示器更新率太低', 'Excel 欄位錯位'],
        answerIndex: 0,
        explanation: '神經激發至肌肉產生張力需經過化學與肌腱彈性傳導時間。'
      },
      {
        question: '為何頂刊越來越偏好 SPM1D 而非只比單一峰值 t-test？',
        options: ['能檢驗整個連續週期的顯著區間並避免多重比較誤差', '算出來字體比較大', '不用做實驗'],
        answerIndex: 0,
        explanation: 'SPM1D 考量連續波形的時空自相關性，避免 cherry-picking 單一時間點。'
      }
    ],
    localFiles: [
      'Documentation/',
      'AMMR/Application/Examples/KneeForcesExample'
    ],
    officialLinks: [
      { label: 'Validation 教材', url: 'https://anyscript.org/tutorials/Validation_of_models/index.html' },
      { label: '官方 Publications（validation）', url: OFFICIAL_LINKS.publications }
    ]
  },
  {
    id: '21',
    world: 5,
    title: '終極關卡：Q1/Q2 頂刊發表與 Reviewer 攻防',
    subtitle: '掌握 Methods 寫作黃金模板、官方引用規範與 8 大高頻審稿必考題',
    estimatedMinutes: 8,
    xpReward: 200,
    tags: ['Q1/Q2', 'Methods 模板', 'Citations', 'Reviewer 攻防'],
    diagramType: 'q1-roadmap',
    microCards: [
      {
        tag: '目標期刊地圖',
        title: '依主題對號入座，命中率提升 3 倍！',
        body: '同樣是 AnyBody 模擬，包裝角度決定你該投哪本期刊：',
        bullets: [
          '核心力學/驗證：J. Biomech.、Ann. Biomed. Eng.、Med. Eng. Phys.。',
          '外骨骼/人因：Appl. Ergon.、Ergonomics、IEEE TNSRE。',
          '划船/代謝/復健：Front. Bioeng. Biotechnol.、J. Sports Sci.、PLoS One。'
        ]
      },
      {
        tag: 'Methods 黃金結構',
        title: '6 段寫完讓審稿人挑不出毛病',
        body: '照著我們的 V&V Checklist（研究工具分頁）逐一核對：',
        bullets: [
          '① 版本與 DOI → ② 受試者與 Scaling → ③ 座標/關節/Driver (Off)。',
          '④ 肌肉模型與徵召準則 → ⑤ 邊界與代謝 Pmet → ⑥ V&V 與統計。'
        ]
      },
      {
        tag: '致勝心法',
        title: '把「模型限制」主動寫漂亮，反而最防禦！',
        body: '頂刊不期待完美無缺的人體數位分身，而是期待誠實邊界＋強健敏感度。',
        bullets: [
          '主動交代：剛體假設、通用骨骼/節律、共收縮限制與實測誤差。',
          '補充材料提供自訂設定檔與 AnyPyTools 腳本（勿放商業 AMMR）。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：只寫「we used AnyBody」沒引用 Damsgaard 2006 與 AMMR DOI',
      mistake: 'Methods 只有三行帶過軟體設定，導致審稿人判定不可重現，連外審都沒過就 Desk Reject！',
      fix: '永遠完整引用 AnyBody 系統奠基論文（Damsgaard et al., 2006）與你使用的 AMMR 版本 Zenodo DOI，並搭配附表揭露所有 BM_* 參數。'
    },
    deepDive: {
      title: '進階細節：Reviewer 最愛考的 8 大問題速覽',
      items: [
        {
          heading: '1–4 建模核心',
          text: '① 為何選這組肌肉徵召準則 (p=3 vs MinMax)？ ② Reaction.Type 是否全關？ ③ 歐拉角順序會不會碰 Gimbal Lock？ ④ 3E Hill 是否確實完成 Calibration？'
        },
        {
          heading: '5–8 驗證與研究設計',
          text: '⑤ 無測力板/外骨骼介面如何驗證？ ⑥ 有無 EMG r/SPM1D 或體內力對比？ ⑦ 單一峰值還是累積負荷＋分區代謝？ ⑧ 樣本數與參數敏感度是否支撐結論？'
        }
      ]
    },
    flowSimulator: {
      title: '從 AnyBody 模擬到 Q1/Q2 論文接收通關路線',
      description: '點按檢核四大投稿里程碑，確認準備齊全再送出！',
      nodes: [
        { id: 'gap', icon: '💡', label: '研究缺口' },
        { id: 'sim', icon: '⚙️', label: '可重現模擬' },
        { id: 'vv', icon: '✅', label: 'V&V 與敏感度' },
        { id: 'acc', icon: '🎉', label: 'Q1/Q2 Accept' }
      ],
      scenarios: [
        {
          name: '頂刊滿分投稿路徑',
          steps: [
            { activeNode: 'gap', badge: 'Novelty', text: '聚焦真實問題（如划船機分區代謝權衡 / 外骨骼負荷轉移）。', payload: 'Clear Biomechanical Research Question' },
            { activeNode: 'sim', badge: 'Auto', text: '單一主腳本 + AnyPyTools 自動化，留存完整 BM_* 清單。', payload: 'Reproducible Pipeline Ready' },
            { activeNode: 'vv', badge: 'Rigorous', text: 'EMG / 體內力驗證 + 敏感度分析 + SPM1D 全週期統計。', payload: 'VV Checklist 18/18 Checked!' },
            { activeNode: 'acc', badge: 'Accepted', text: '審稿人稱讚方法透明、限制交代誠實、圖表具洞見！', payload: 'Minor Revision → Accepted 🎉' }
          ]
        },
        {
          name: 'Desk Reject 反面教材',
          steps: [
            { activeNode: 'sim', badge: 'Opaque', text: '缺版本、缺徵召準則、沒做 Validation、只截一張彩色模型圖。', payload: 'Insufficient Methodological Rigor' },
            { activeNode: 'vv', badge: 'Reject', text: '編輯直接退稿建議補強實驗驗證後再投。', payload: 'Desk Reject!' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '恭喜走到最後一關！副主編給出「Major Revision」並要求你在 Cover Letter 總結：為何你的 AnyBody 模擬研究對學界具備不可替代的新貢獻？',
      question: '哪一種寫法最能打動主編拍板接收？',
      options: [
        {
          label: '點出「模擬揭示了純實驗量測不到的內部指標（L4/L5 剪力、GH 穩定比、分區 Pmet2），並已完成實驗驗證、敏感度分析與可重現附表」',
          isBest: true,
          consequence: '精準抓住肌肉骨骼模擬的最高價值，成功斬獲 Q1/Q2 Accept！',
          explanation: '能測到的東西不需要模擬，揭示不可侵入量測的內部力學機制才是 AnyBody 的核心賣點。'
        },
        {
          label: '只說「因為我們是用最新 AnyBody 8.0 跑的」',
          isBest: false,
          consequence: '軟體版本更新本身不是科學貢獻！',
          explanation: '頂刊評審看重的是新知識與新發現，而非工具版本。'
        },
        {
          label: '把其他研究團隊貶低一番但沒提出自家驗證證據',
          isBest: false,
          consequence: '失去學術專業度，反而招致審稿人反感。',
          explanation: '理性客觀比較並靠自身數據說話才是王道。'
        }
      ],
      methodsSnippet: 'The musculoskeletal simulation framework builds on Damsgaard et al. (2006) using AnyBody Modeling System v8.0 and AMMR v3.0 (official Zenodo release). Complete BM_* configurations, anatomical definitions, and AnyPyTools automation scripts (excluding proprietary AMMR files) are provided to ensure transparent reproducibility.'
    },
    codePuzzle: {
      title: '組裝 Q1 論文 Methods 必備檢查清單輸出',
      language: 'python',
      prompt: '依序組裝彙整模擬設定 metadata 存成 JSON 的紀錄程式：',
      blocks: [
        'import json',
        'meta = {"ams": "8.0", "ammr": "3.0", "muscle": "3E_HILL", "recruitment": "Poly_p3"}',
        'with open("repro_config.json", "w") as f:',
        '    json.dump(meta, f, indent=2)'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先 import json、定義版本與設定字典、開啟檔案，再執行 json.dump。'
    },
    flashcards: [
      { en: 'Damsgaard et al. (2006)', zh: 'AnyBody 系統奠基必引文獻', desc: 'Simul. Model. Pract. Theory 14(8):1100–1111，幾乎每篇 AnyBody 論文必引。' },
      { en: 'In Silico Internal Metrics', zh: '計算機內部不可測指標', desc: 'L4/L5 壓迫剪力、關節接觸力與分區代謝功是模擬相對純實驗的核心價值。' },
      { en: 'Reproducible Supplement', zh: '合規可重現補充材料', desc: '提供自訂腳本、BM_* 列表與參數 JSON，勿散佈商業 AMMR 原始檔。' }
    ],
    quiz: [
      {
        question: '向審稿人說明為何本研究需要用 AnyBody 肌肉骨骼模擬，最有力的一句話是？',
        options: ['模擬畫面很漂亮', '能無侵入量化實測不到的內部關節反力、肌力分配與分區代謝功', '可以不用寫結論'],
        answerIndex: 1,
        explanation: '揭示不可直接量測的內部生物力學機制，正是模擬不可取代的貢獻。'
      },
      {
        question: '分享可重現程式碼到期刊補充材料時，絕對不能包含？',
        options: ['自己的 Main 配置檔與參數清單', 'Python 後處理與繪圖腳本', '整包複製的商業 AMMR / Documentation 原始檔'],
        answerIndex: 2,
        explanation: '須遵守 AnyBody Technology SLA，僅分享原創腳本並引用官方 AMMR 版本。'
      }
    ],
    localFiles: [
      'Documentation/',
      'AMMR/Application/Examples/',
      'anyscript-demos/ClassExamples/'
    ],
    officialLinks: [
      { label: '官方 Publications（找目標期刊範本）', url: OFFICIAL_LINKS.publications },
      { label: 'AnyScript Tutorials 總覽', url: OFFICIAL_LINKS.tutorials },
      { label: 'AnyScript Forum', url: OFFICIAL_LINKS.forum }
    ]
  }
];
