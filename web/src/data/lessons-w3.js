import { OFFICIAL_LINKS } from './curriculum-meta.js';

export const LESSONS_W3 = [
  {
    id: '10',
    world: 3,
    title: 'AnyMoCap 流水線：C3D 與 BVH',
    subtitle: '把實驗室光學標記與慣性動捕 (Xsens) 變成個人化骨架與動態曲線',
    estimatedMinutes: 8,
    xpReward: 140,
    tags: ['AnyMoCap', 'C3D / BVH', 'Marker Tracking'],
    diagramType: 'anymocap-flow',
    microCards: [
      {
        tag: '統一框架',
        title: 'AnyMoCap 把繁瑣的動捕設定模組化',
        body: '不論你用 Vicon/Qualisys (.c3d) 還是 Xsens (.bvh)，都能走同一套雙階段管線。',
        bullets: [
          'LabSpecificData：設定座標系朝向 (Z-up→Y-up)、測力板型態與濾波。',
          'SubjectSpecificData：輸入受試者身高、體重與靜態標記。'
        ]
      },
      {
        tag: '雙步求解',
        title: '先 ParameterIdentification，再 RunAnalysis',
        body: '第一階段反推骨頭長度與貼點偏移，存成 .anyset 檔供動態試驗重複使用！',
        bullets: [
          '靜態標定 (Static Trial) 只跑一次，同受試者所有動態動作共用。',
          '動態分析：自動串接 Marker Tracking → 逆動力學。'
        ]
      },
      {
        tag: '品質門檻',
        title: 'Marker Tracking Error 是審稿第一道關卡',
        body: '虛擬 Marker 與實測 C3D Marker 的 RMS 距離決定運動學可信度。',
        bullets: [
          '一般建議平均追蹤誤差 < 2 cm（高動態處 < 3 cm）。',
          '若單點誤差暴衝，優先檢查貼點對調或皮膚晃動 (STA)。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：忽略 C3D 單位與 Z-up / Y-up 重力對齊',
      mistake: '載入 Qualisys C3D 後整個人體躺平在地板上，或是重力方向垂直穿過肚子。',
      fix: '檢查 LabSpecificData.any 的 Gravity 與 RotateTransform（通常 Z-up 需繞 X 轉 -90° 轉進 AnyBody Y-up）。'
    },
    deepDive: {
      title: '進階細節：OptimizeFlag 與虛擬標記權重策略',
      items: [
        {
          heading: '哪些參數該開 OptimizeFlag = ON？',
          text: '骨骼長度（股骨、脛骨、軀幹）通常開最佳化；但肩峰或易受皮膚滑動影響的軟組織 Marker，建議鎖定權重 (WeightX/Y/Z) 避免算出扭曲骨長。'
        },
        {
          heading: 'AMMR 3.0 → 8.2 相容提醒',
          text: '官方 AnyInputC3D 在較新版本持續改進，若把他人 7.x 舊範例搬到 8.x，請留意 Console 的 deprecation 警告並對照 AMMR/Application/MocapExamples。'
        }
      ]
    },
    flowSimulator: {
      title: 'AnyMoCap 靜態標定到動態分析流水線',
      description: '點按步驟追蹤 .c3d/.bvh 檔案怎麼變成關節力矩與肌力。',
      nodes: [
        { id: 'raw', icon: '📹', label: 'C3D / BVH' },
        { id: 'pid', icon: '📐', label: 'ParamIdent' },
        { id: 'trk', icon: '🎯', label: 'Marker Track' },
        { id: 'id', icon: '⚡', label: 'InverseDyn' }
      ],
      scenarios: [
        {
          name: '正常雙階段分析',
          steps: [
            { activeNode: 'raw', badge: 'Input', text: '載入 C3D 座標、測力板資料與受試者身高體重。', payload: 'AnyInputC3D C3D = { FileName = "trial.c3d"; };' },
            { activeNode: 'pid', badge: 'Calib', text: '最佳化骨長與 Marker 局部偏移，輸出 .anyset。', payload: 'Saved: S01_OptimizedParams.anyset' },
            { activeNode: 'trk', badge: 'Soft', text: '用 OverDeterminateSolver 追蹤每幀 Marker 軌跡。', payload: 'Mean Marker Error = 1.18 cm (PASS)' },
            { activeNode: 'id', badge: 'Solved', text: '套用測力板外力解算關節力矩與肌力！', payload: 'Joint Forces Exported' }
          ]
        },
        {
          name: '錯誤：左右 Marker 名稱對調',
          steps: [
            { activeNode: 'raw', badge: 'Swap', text: 'LASI 與 RASI 貼點標籤寫反，骨盆被拉扯翻轉 180°。', payload: 'LASI ↔ RASI swapped' },
            { activeNode: 'pid', badge: 'Blow Up', text: '最佳化為了湊齊距離，算出離譜的骨盆寬度或發散。', payload: 'PelvisWidth = 1.42 m (ERROR)' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你使用 Xsens MVN 慣性動捕 (.bvh) 搭配 AnyMoCap 分析搬運與划船動作，審稿人問：「沒用光學 Vicon 的話，你們如何控制整體位移漂移與驗證運動學誤差？」',
      question: '最專業的回覆策略是？',
      options: [
        {
          label: '說明採用 BVH_Xsens_OptimizeOrigin 消除原點偏差、執行靜態校準並報告與基準角度或追蹤誤差的量化對比',
          isBest: true,
          consequence: '展現對 IMU 漂移特性的熟悉，且知道正確對應的 AMMR 範例工具！',
          explanation: '場外/划船機實測常用 IMU，透明交代原點校準與 drift 限制是加分關鍵。'
        },
        {
          label: '回覆「IMU 絕對沒有任何飄移或誤差」',
          isBest: false,
          consequence: '嚴重不符合感測器物理特性，立即失去審稿人信任。',
          explanation: '磁干擾與積分漂移是 IMU 的公認特性。'
        },
        {
          label: '直接把錯誤 frames 刪掉不交代',
          isBest: false,
          consequence: '資料完整性問題，可能觸發學術倫理疑慮。',
          explanation: '須明確說明資料篩選準則與補插方法。'
        }
      ],
      methodsSnippet: 'Motion capture kinematics were processed via the AMMR AnyMoCap framework. Subject-specific segment lengths and marker offsets were identified from a static reference trial (mean residual tracking error < 1.5 cm) prior to dynamic inverse kinematics and inverse dynamics.'
    },
    codePuzzle: {
      title: '組合 AnyMoCap 常用操作序列巨集',
      language: 'anyscript',
      prompt: '依序排出導入 C3D 並指定標記追蹤的標準結構：',
      blocks: [
        '#include "<ANYBODY_PATH_AMMR>/Tools/AnyMocap/AnyMocapModel.any"',
        '#define MOCAP_C3DSETTINGS_USE_FORCEPLATES ON',
        'Main.ModelSetup.TrialSpecificData = {',
        '  TrialFileName = "Rowing_Trial01"; };'
      ],
      answerOrder: [1, 2, 3, 0],
      hint: '先用 #define 設測力板開關，打開 TrialSpecificData 填檔名，最後 include AnyMocapModel.any。'
    },
    flashcards: [
      { en: 'AnyMoCap Framework', zh: 'AnyBody 統一動捕框架', desc: '支援 C3D 光學標記與 BVH 慣性動捕的模組化分析架構。' },
      { en: 'RunParameterIdentification', zh: '參數識別（靜態標定）', desc: '依實測 Marker 反推受試者骨長與局部貼點偏移，輸出 .anyset。' },
      { en: 'STA (Soft Tissue Artifact)', zh: '軟組織晃動偽影', desc: '皮膚相對骨頭滑動造成的量測誤差，通常以多點 Soft 追蹤抑制。' }
    ],
    quiz: [
      {
        question: '在 AnyMoCap 雙階段流程中，哪個輸出檔會記錄最佳化後的個人骨長？',
        options: ['.anyset', '.stl', '.docx'],
        answerIndex: 0,
        explanation: 'RunParameterIdentification 將結果存成 .anyset 給動態試驗讀取。'
      },
      {
        question: '檢核光學 MoCap 運動學品質時，平均 Marker Tracking Error 通常希望小於？',
        options: ['15 cm', '2 cm', '50 cm'],
        answerIndex: 1,
        explanation: '多數 Q1/Q2 生物力學研究要求 RMS 追蹤誤差控制在約 1.5–2 cm 內。'
      }
    ],
    localFiles: [
      'AMMR/Application/MocapExamples/Plug-in-gait_Simple/FullBody.main.any',
      'AMMR/Application/MocapExamples/BVH_BoxLift',
      'AMMR/Application/MocapExamples/BVH_Xsens_OptimizeOrigin'
    ],
    officialLinks: [
      { label: 'Making Things Move 教材', url: 'https://anyscript.org/tutorials/Motion_Capture_Movement/intro.html' },
      { label: 'Forum 搜尋 AnyMoCap', url: `${OFFICIAL_LINKS.forum}search?q=AnyMoCap+tracking+error` }
    ]
  },
  {
    id: '11',
    world: 3,
    title: '無測力板救星：GRF Prediction',
    subtitle: '掌握接觸節點預測地面/坐墊/腳踏反力，與審稿必問的誤差驗證邊界',
    estimatedMinutes: 7,
    xpReward: 140,
    tags: ['GRF Prediction', 'Contact Nodes', '無測力板'],
    diagramType: 'grf-prediction',
    microCards: [
      {
        tag: '核心原理',
        title: '把「猜外力」塞進肌肉徵召最佳化裡一起解！',
        body: '當場外或划船機沒有昂貴測力板時，AnyBody 可透過腳底/臀部預測節點同時解出反作用力。',
        bullets: [
          '每個預測節點包含 1 法向力 + 4 方向切向摩擦分量 (AnyGeneralMuscle)。',
          '只要系統夠貼近地面（高度與速度閾值內），接觸自動開啟。'
        ]
      },
      {
        tag: '適用情境',
        title: '雙腳交替、坐姿、甚至工業現場都能用',
        body: '搭配 Xsens 慣性動捕或手機無標記姿態估計 (OpenCap/雙相機) 超級好用。',
        bullets: [
          'AMMR 範例 BVH_BoxLift 就直接用 GRF Prediction 處理雙腳反力。',
          '可延伸到座椅支撐反力或划船腳踏板無感測情境。'
        ]
      },
      {
        tag: '方法學邊界',
        title: '法向垂直力最準，M-L 側向與 CoP 須小心！',
        body: '研究顯示雙腳同時承重（如深蹲/雙腿劃船推蹬）時，左右分配對不對稱姿態較敏感。',
        bullets: [
          '若能補上鞋墊壓力或單軸踏板力感測，可大幅提升準度。',
          '論文必引用 GRF Prediction 驗證基準（如 Fluit / Skals / Moro 2026）。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：Height / Velocity Threshold 設錯導致「人浮在空中」',
      mistake: '鞋底厚度 3 cm 沒算進去，HeightThreshold 仍設 0.01 m，造成接觸節點全程沒觸發，求解直接爆 Feasibility error！',
      fix: '在 Model View 打開接觸球視覺化，確認站立期所有節點都在綠色接觸區內，再調整 LimitDistLow/High 與摩擦係數 μ。'
    },
    deepDive: {
      title: '進階細節：Contact Node Strength 與摩擦錐參數',
      items: [
        {
          heading: '為何預測反力的 StrengthRatio 通常設很高？',
          text: '因為接觸反力不該比肌肉更「貴」，讓最佳化優先透過地面反力平衡重力，同時靠距離權重函數平滑切換騰空與著地過渡。',
          formula: '|F_shear| ≤ μ · F_normal,   F_normal ≥ 0'
        },
        {
          heading: 'Q1/Q2 工業現場比較（Moro et al., 2026）',
          text: 'AnyBody GRF Prediction 與 OpenSim OpenGRF 相比，在垂直 GRF 與 L4/L5 預測上表現穩健，但在雙腳對稱承重與不平地面上仍應說明驗證限制。'
        }
      ]
    },
    flowSimulator: {
      title: 'GRF Prediction 接觸觸發與力求解流程',
      description: '點按步驟看腳底感測節點如何在無測力板下算出地面反力。',
      nodes: [
        { id: 'pos', icon: '👟', label: '足底節點' },
        { id: 'thr', icon: '📏', label: '高度/速度閾值' },
        { id: 'opt', icon: '⚖️', label: '聯合最佳化' },
        { id: 'grf', icon: '⬆️', label: '預測 GRF' }
      ],
      scenarios: [
        {
          name: '正常著地支撐',
          steps: [
            { activeNode: 'pos', badge: 'Check', text: '鞋底 25 個虛擬節點貼近實驗室地板平面。', payload: 'z_dist = 0.012 m, v_rel = 0.08 m/s' },
            { activeNode: 'thr', badge: 'ON', text: '落入高度與速度閾值內，平滑開啟法向與摩擦肌。', payload: 'Weight = 0.94 (Active)' },
            { activeNode: 'opt', badge: 'Solve', text: '與全身 300 條肌肉同時求最小化目標函數。', payload: 'Jointly Solving Muscles + GRF' },
            { activeNode: 'grf', badge: 'Output', text: '得出連續平滑的地面反力向量與壓力中心 (CoP)。', payload: 'Fz = 715 N, CoP OK' }
          ]
        },
        {
          name: '錯誤：鞋底太厚未觸發',
          steps: [
            { activeNode: 'thr', badge: 'OFF', text: '鞋子高度 0.035 m > LimitDistHigh (0.025 m)，全部接觸點關閉！', payload: 'Active Nodes = 0' },
            { activeNode: 'opt', badge: 'FAIL', text: '沒有地面反力撐住重力，InverseDynamics 立刻無解崩潰。', payload: 'ERROR: Recruitment feasibility failed' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你在工廠現場沒有測力板，使用 AnyBody GRF Prediction 估算搬運時腰椎負荷。審稿人問：「沒有實測 GRF，憑什麼相信算出來的 L4/L5 壓迫力準確？」',
      question: '最強而有力的回應是什麼？',
      options: [
        {
          label: '引用已知 GRF Prediction 驗證研究（含垂直力/關節力 RMSE 與 r 值），補充高度/摩擦參數敏感度測試，並坦承雙腳不對稱分配與 CoP 誤差限制',
          isBest: true,
          consequence: '符合人因與生醫頂刊對現場無測力板研究的接受標準！',
          explanation: '現場實驗難以架設測力板，重點是完整交代驗證依據與限制。'
        },
        {
          label: '宣稱「AnyBody 預測的地面反力與 Kistler 測力板完全零誤差」',
          isBest: false,
          consequence: '與文獻實測事實明顯不符，會被立即打槍。',
          explanation: '預測力在剪力方向與快速衝擊時段存在已知誤差。'
        },
        {
          label: '不交代使用 GRF Prediction，讓審稿人以為有測力板',
          isBest: false,
          consequence: '嚴重隱瞞實驗方法，有違反學術誠信風險！',
          explanation: '邊界條件必須完全透明。'
        }
      ],
      methodsSnippet: 'In the absence of force plates, ground reaction forces and moments were predicted using AnyBody’s built-in conditional contact algorithm (25 foot-sole contact nodes per foot with friction coefficient μ = 0.8), which has been previously validated for lifting and gait tasks.'
    },
    codePuzzle: {
      title: '設定 Foot Contact 接觸閾值與摩擦參數',
      language: 'anyscript',
      prompt: '依序組裝避免鞋底太厚未觸發的預測節點設定：',
      blocks: [
        'FootPlateConditionalContact FootContact = {',
        '  Settings.LimitDistHigh = 0.045;',
        '  Settings.LimitVelHigh = 0.8;',
        '  Settings.FrictionCoefficient = 0.8; };'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先開接觸物件，依序放上距離閾值、速度閾值與摩擦係數。'
    },
    flashcards: [
      { en: 'GRF Prediction', zh: '地面反力預測', desc: '透過條件接觸節點與肌肉徵召同步解算無測力板狀態下的反作用力。' },
      { en: 'LimitDistHigh / LimitVelHigh', zh: '接觸距離與速度閾值', desc: '控制腳底多近、多慢時啟動接觸反力，須納入鞋底厚度考量。' },
      { en: 'FrictionCoefficient (μ)', zh: '靜摩擦係數', desc: '限制最大切向剪力 ≤ μ × 法向力，防止接觸面異常抓地。' }
    ],
    quiz: [
      {
        question: '在工廠穿工作靴做 GRF Prediction，若忘記調整 LimitDistHigh 容易發生？',
        options: ['接觸節點沒開啟導致求解無可行解', 'Python 版本自動升級', '骨骼變透明'],
        answerIndex: 0,
        explanation: '厚鞋底墊高足底標記距離，若超過閾值接觸力會全關掉。'
      },
      {
        question: 'GRF Prediction 在哪種分量通常驗證準度最高？',
        options: ['垂直法向力 (Vertical GRF)', '足底扭轉自由力矩', '快速衝擊剎那的 M-L 側向微震'],
        answerIndex: 0,
        explanation: '重力平衡約束最強，因此垂直分量誤差最小、波形最穩。'
      }
    ],
    localFiles: [
      'AMMR/Application/MocapExamples/Plug-in-gait_Simple/FullBody_GRFPrediction.main.any',
      'AMMR/Application/MocapExamples/BVH_BoxLift',
      'AMMR/Application/Examples/StandingPosturePredictionWithLoad'
    ],
    officialLinks: [
      { label: 'Forum 搜尋 GRF Prediction', url: `${OFFICIAL_LINKS.forum}search?q=GRF+prediction+threshold` },
      { label: '官方 Publications 搜尋 GRF', url: OFFICIAL_LINKS.publications }
    ]
  },
  {
    id: '12',
    world: 3,
    title: '人體縮放與個人化：Scaling 到 Morphing',
    subtitle: '比對 ScalingLengthMassFat、XYZ 縮放與 MRI/CT RBF 骨骼變形',
    estimatedMinutes: 8,
    xpReward: 150,
    tags: ['Scaling', 'Morphing', 'RBF', 'MRI/CT'],
    diagramType: 'scaling-morph',
    microCards: [
      {
        tag: '三層個人化',
        title: '從身高體重到 CT/MRI 專屬骨頭，精度成本大不同',
        body: '不需要每個題目都去掃 CT！依研究問題挑最剛好的個人化層級。',
        bullets: [
          'Level 1 (LengthMassFat)：身高/體重/體脂百分比（人因/大樣本最快）。',
          'Level 2 (XYZ Scaling)：依 MoCap 骨標實測各軸長寬（步態/運動表現）。'
        ]
      },
      {
        tag: '進階變形',
        title: 'Level 3：RBF 骨骼變形 (AnyFunTransform3DRBF)',
        body: '透過醫學影像 (CT/MRI) 特徵點對齊，連帶變形骨頭幾何與肌肉附著點！',
        bullets: [
          '適合骨科植體、關節炎變形骨與旋轉肌袖路徑研究。',
          'AMMR 支援 StatisticalScalingPlugin（統計形狀模型）。'
        ]
      },
      {
        tag: '別忘了肌力',
        title: '縮放骨長≠縮放肌力！Scaling 同步影響 F₀',
        body: 'BMI 與體脂率會直接決定有效肌肉橫截面積 (PCSA) 與最大等長肌力。',
        bullets: [
          'LengthMassFat 自動依 Frank/Winters 公式扣掉脂肪重調整肌力。',
          '高齡肌少症或頂尖選手研究可手動調整 StrengthScaleFactor。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：忽略肌肉力量縮放就直接比較男女或老人與青年',
      mistake: '把 75 歲肌少症長者的骨長縮好了，卻沿用 25 歲健康青年的肌肉強度常數，導致活化度嚴重低估！',
      fix: '依據體脂率與年齡/肌力實測調整 StrengthScaleFactor 或 BMI 修正模型，並在論文中做 ±10% 肌力敏感度檢查。'
    },
    deepDive: {
      title: '進階細節：RBF Morphing 與肌肉路徑同步變形',
      items: [
        {
          heading: 'AnyFunTransform3DRBF 的關鍵好處',
          text: '使用徑向基函數 (Radial Basis Function) 建立平滑非剛性映射，將 AMMR 標準骨轉換到病患 CT/MRI 骨表面，同時自動帶著附著點、關節中心與 Wrapping Surface 一起搬家！'
        },
        {
          heading: 'Q1 骨科趨勢（Jung et al., 2026）',
          text: '結合自動化 MRI 分割與 AnyBody 個人化管道，能大幅降低單純剛性縮放對膝/髖關節接觸力峰值產生的個體偏差。'
        }
      ]
    },
    flowSimulator: {
      title: '受試者個人化縮放升級路徑',
      description: '點按步驟看身高體重與 MRI 特徵點如何依序改造標準 AMMR 模型。',
      nodes: [
        { id: 'std', icon: '🧍', label: '標準 AMMR' },
        { id: 'lmf', icon: '📏', label: 'LengthMassFat' },
        { id: 'rbf', icon: '🧠', label: 'RBF Morphing' },
        { id: 'str', icon: '💪', label: '肌力縮放 F₀' }
      ],
      scenarios: [
        {
          name: 'MRI 病患專屬建模（骨科）',
          steps: [
            { activeNode: 'std', badge: 'Base', text: '載入標準 AAUHuman 骨盆與股骨模板。', payload: 'Template: LegTLEM2.1' },
            { activeNode: 'lmf', badge: 'Linear', text: '先以粗略身高體重做全域比例對齊。', payload: 'Height = 1.72 m, Mass = 68 kg' },
            { activeNode: 'rbf', badge: 'Non-Rigid', text: '依 MRI 網格控制點以 RBF 平滑扭曲骨骼與肌肉起止點。', payload: 'Surface Error < 1.2 mm' },
            { activeNode: 'str', badge: 'Strength', text: '依體脂率與 MVC 實測修正各肌群最大強度。', payload: 'StrengthScaleFactor Applied' }
          ]
        },
        {
          name: '錯誤：高BMI未扣脂肪重',
          steps: [
            { activeNode: 'str', badge: 'TRAP', text: '直接把總體重 110 kg 當成純肌肉量比例放大！', payload: 'Fat% ignored → Overestimated F0' },
            { activeNode: 'str', badge: 'Bias', text: '算出肥胖受試者比奧運選手還要強壯，活化度嚴重失真。', payload: 'Use ScalingLengthMassFat!' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你做的是划船選手族群研究，只使用身高體重線性縮放 (ScalingLengthMassFat)。審稿人問：「沒用 MRI 個人化骨骼幾何，這樣對關節力的影響多大？」',
      question: '哪一種回答最得體？',
      options: [
        {
          label: '明確交代此為大樣本健康成人常用的 Level-1 縮放，補充受試者實測骨標校準，並在 Limitations 指出缺乏影像專屬幾何之影響與 ±10% 敏感度',
          isBest: true,
          consequence: '合理對應研究目的與資源邊界，審稿人認可並接受！',
          explanation: '並非每篇運動科學/人因論文都需要昂貴 MRI，重點是邊界透明與敏感度驗證。'
        },
        {
          label: '宣稱「身高體重縮放與 MRI 骨頭變形結果完全相同」',
          isBest: false,
          consequence: '明顯違背骨科建模已知文獻，會遭強力質疑。',
          explanation: '股骨前傾角與頸幹角等局部變異無法只靠身高捕捉。'
        },
        {
          label: '假裝自己有使用 CT 重建但沒放影像處理細節',
          isBest: false,
          consequence: '絕不可虛構方法，違反學術倫理。',
          explanation: '誠實呈現真實方法永遠是唯一原則。'
        }
      ],
      methodsSnippet: 'Generic AMMR body models were scaled to each participant using the ScalingLengthMassFat law based on measured stature, body mass, and estimated body fat percentage. Muscle strength was scaled accordingly, and absence of medical-imaging-based bone morphing is acknowledged in the study limitations.'
    },
    codePuzzle: {
      title: '啟用 LengthMassFat 縮放法則',
      language: 'anyscript',
      prompt: '組裝指定體重、身高與脂肪率的標準個人化設定：',
      blocks: [
        '#define BM_SCALING _SCALING_LENGTHMASSFAT_',
        'Main.HumanModel.Anthropometrics = {',
        '  BodyMass = 74.0; BodyHeight = 1.78;',
        '  FatPercent = 18.0; };'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先設 Scaling 巨集，再開 Anthropometrics 區塊填入體重身高與體脂率。'
    },
    flashcards: [
      { en: 'ScalingLengthMassFat', zh: '長度–質量–體脂縮放法', desc: 'AMMR 內建最常用法則，會同步依脂肪率調整肌肉橫截面積與肌力。' },
      { en: 'AnyFunTransform3DRBF', zh: '徑向基函數 3D 變形', desc: '用於 MRI/CT 病患專屬骨骼 Morphing，連帶平滑遷移肌肉起止點。' },
      { en: 'StatisticalScalingPlugin', zh: '統計形狀縮放外掛', desc: '利用統計骨骼形狀模型預測非線性個人解剖變異。' }
    ],
    quiz: [
      {
        question: '若想針對高體脂率受試者避免高估肌力，哪個 AMMR 縮放法最合適？',
        options: ['Uniform Scaling', 'ScalingLengthMassFat', '完全不縮放'],
        answerIndex: 1,
        explanation: 'LengthMassFat 會扣除脂肪比例再計算有效肌力強度。'
      },
      {
        question: '將病患 MRI 股骨幾何套進 AMMR 模板並保持肌肉起止點貼合，應使用？',
        options: ['AnyFunTransform3DRBF', 'AnyForce3D', 'AnyInputC3D'],
        answerIndex: 0,
        explanation: 'RBF 非剛性變換能平滑對應骨骼與內部附著節點。'
      }
    ],
    localFiles: [
      'AMMR/Application/Examples/StandingModelScalingDisplay',
      'AMMR/Application/Examples/StatisticalScalingPlugin',
      'AMMR/Body/AAUHuman/Scaling'
    ],
    officialLinks: [
      { label: 'Scaling 官方教材', url: 'https://anyscript.org/tutorials/Scaling/index.html' },
      { label: 'Forum 搜尋 Morphing RBF', url: `${OFFICIAL_LINKS.forum}search?q=RBF+morphing+scaling` }
    ]
  },
  {
    id: '13',
    world: 3,
    title: 'AnyScript 進階工程化：巨集與模板',
    subtitle: '掌握 Class Templates、#define/#ifdef 條件切換與 Python Hook (AnyFunEx)',
    estimatedMinutes: 7,
    xpReward: 140,
    tags: ['#class_template', '#ifdef', 'AnyFunEx'],
    diagramType: 'script-macros',
    microCards: [
      {
        tag: '告別複製貼上',
        title: '#class_template 讓你寫一次零件、呼叫一百次',
        body: '要做雙側外骨骼、20 個接觸球或 10 種划船坐姿實驗？包裝成模板一秒重複用。',
        bullets: [
          '支援參數傳入（#var、參考框、顏色、剛度）。',
          '改一行模板，全身所有實例自動同步更新！'
        ]
      },
      {
        tag: '實驗切換神器',
        title: '#ifdef / #ifndef 一鍵切換有無外骨骼對照組',
        body: '不需要維護「無外骨骼版_final_v3.any」一堆檔案，用開關就能保證基準完全一致。',
        bullets: [
          '搭配 AnyPyTools 的 define_dict 可自動批次掃描數十組實驗條件！',
          '極大降低手動複製改檔引入的人為錯誤。'
        ]
      },
      {
        tag: '跨語言橋樑',
        title: 'AnyFunEx：把複雜數學或 AI 模型掛進 AnyScript',
        body: '當內建表達式寫不下自訂肌肉公式或機器學習預測時，直接呼叫外部 Python 函數！',
        bullets: [
          'AnyBody 會將向量傳入 Python 計算後再回傳求解器。',
          '適合進階神經網路 Surrogate 或非線性彈簧定律。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：寫滿 10 份幾乎一樣的資料夾手動改參數',
      mistake: '為了測 5 種划頻 × 2 種握距，複製 10 個資料夾手動改數字，後來發現一個坐標打錯要連改 10 遍還漏改 1 個！',
      fix: '永遠把實驗變因抽成頂層 #define 或 AnyDesignVar，讓同一份 Main.any 透過 #ifdef 或 Python AnyPyTools 自動切換跑完。'
    },
    deepDive: {
      title: '進階細節：AnyDesignVar 與參數化追蹤',
      items: [
        {
          heading: 'AnyDesignVar vs #define',
          text: '#define 在「載入前」就展開（適合切換結構/增減物件）；AnyDesignVar 可在「載入後」透過 AnyPyTools 動態修改數值而不用重頭 Load，速度更快！',
          formula: '#ifndef USE_EXO\n  #define USE_EXO 0\n#endif\n#if USE_EXO == 1\n  #include "Exoskeleton.any"\n#endif'
        }
      ]
    },
    flowSimulator: {
      title: '單一主腳本 × 巨集開關批次實驗架構',
      description: '點按步驟看一份乾淨的主程式如何自動生出 Control 與 Exo 兩組數據。',
      nodes: [
        { id: 'def', icon: '🏷️', label: '#define 參數' },
        { id: 'pre', icon: '🔀', label: '#if 條件載入' },
        { id: 'tpl', icon: '🧱', label: 'Class Template' },
        { id: 'out', icon: '📦', label: '統一輸出' }
      ],
      scenarios: [
        {
          name: '實驗組 (USE_EXO = 1)',
          steps: [
            { activeNode: 'def', badge: 'Flag', text: 'AnyPyTools 動態注入 USE_EXO = 1 與 ExoTorque = 35。', payload: 'define_dict = {"USE_EXO": 1}' },
            { activeNode: 'pre', badge: 'Include', text: '條件展開外骨骼零件與單向綁帶接觸。', payload: '#if USE_EXO == 1 → Load Exo' },
            { activeNode: 'tpl', badge: 'Reuse', text: '用同一套接觸球模板同時建立左右綁帶。', payload: 'ContactPad LeftPad / RightPad' },
            { activeNode: 'out', badge: 'Saved', text: '結果存入結構化 HDF5 / dict 供 Python 繪圖。', payload: 'Output/Exo_35Nm.h5' }
          ]
        },
        {
          name: '對照組 (USE_EXO = 0)',
          steps: [
            { activeNode: 'pre', badge: 'Skip', text: '完全跳過外骨骼模組，保留完全相同的受試者與動作！', payload: '#if USE_EXO == 0 → Baseline' },
            { activeNode: 'out', badge: 'Clean', text: '嚴格控制變因，確保組間差異 100% 來自外骨骼本身。', payload: 'Output/Baseline.h5' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你做了一個 36 組條件（3 負重 × 3 姿態 × 4 外骨骼剛度）的實驗，審稿人懷疑：「條件這麼多，你們怎麼確保每個模擬檔案除了目標變因外，其他設定完全一致？」',
      question: '最能展現工程嚴謹度的回答是什麼？',
      options: [
        {
          label: '說明所有條件皆由單一版本控制的主腳本驅動，透過 #define / AnyDesignVar 與 AnyPyTools 自動注入參數並保留執行 log',
          isBest: true,
          consequence: '再現性滿分，完全杜絕人工複製貼上的失誤質疑！',
          explanation: '自動化參數管理是 Q1 期刊加分亮點。'
        },
        {
          label: '回答「我們人工複製了 36 個資料夾並目視檢查沒有改錯」',
          isBest: false,
          consequence: '目視檢查難免漏網，且一旦要重跑修一個 Bug 會崩潰。',
          explanation: '人工多份複製是重現性大敵。'
        },
        {
          label: '說「我們把其他條件刪掉只留 2 組比較」',
          isBest: false,
          consequence: '平白犧牲研究完整度與論文影響力。',
          explanation: '應該改進腳本架構而非砍掉好實驗。'
        }
      ],
      methodsSnippet: 'All 36 experimental conditions were executed programmatically from a single version-controlled AnyScript master model using preprocessor macros (#define/#ifdef) and AnyDesignVar parameters orchestrated via AnyPyTools, ensuring identical baseline constraints across conditions.'
    },
    codePuzzle: {
      title: '用 #if 條件切換有無外骨骼實驗',
      language: 'anyscript',
      prompt: '組裝一段透過 USE_EXO 切換載入外骨骼檔案的前處理語法：',
      blocks: [
        '#ifndef USE_EXO',
        '  #define USE_EXO 0',
        '#endif',
        '#if USE_EXO == 1\n  #include "Exoskeleton.any"\n#endif'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先設預設值保護 (#ifndef → #define → #endif)，再用 #if 判斷是否載入。'
    },
    flashcards: [
      { en: '#class_template', zh: 'AnyScript 類別模板', desc: '封裝重複使用的感測點、外骨骼綁帶或接觸球，大幅提升程式維護性。' },
      { en: 'AnyDesignVar', zh: '動態設計變數', desc: '可在不重新 Load 模型的情況下由 Python 修改，大幅加速參數掃描。' },
      { en: 'AnyFunEx', zh: '外部函數介面', desc: '允許 AnyScript 在求解過程中直接呼叫 Python / C++ 自訂函數。' }
    ],
    quiz: [
      {
        question: '若想在不重新載入整個模型的前提下，用 Python 快速修改 100 次剛度數值，應該用？',
        options: ['AnyDesignVar', '手動開 GUI 改文字', '重新安裝 AnyBody'],
        answerIndex: 0,
        explanation: 'AnyDesignVar 專為載入後動態替換數值設計，速度極快。'
      },
      {
        question: '#ifdef 與 #if 最主要用於解決什麼痛點？',
        options: ['從單一主腳本安全切換對照組與實驗組，避免複製一堆資料夾', '增加檔案大小', '自動畫論文折線圖'],
        answerIndex: 0,
        explanation: '單一主程式搭配條件巨集可確保控制變因完全一致。'
      }
    ],
    localFiles: [
      'anyscript-demos/ClassExamples/AnyFunEx/AnyFunEx.any',
      'anyscript-demos/ClassExamples/AnyFunEx/AnyFunEx.py',
      'Documentation/',
      'AMMR/Body/AAUHuman/BodyModels/GenericBodyModel/Helper.ClassTemplates.any'
    ],
    officialLinks: [
      { label: 'Advanced Script Features 教材', url: 'https://anyscript.org/tutorials/Advanced_script_features/index.html' },
      { label: 'Forum 搜尋 AnyFunEx Python', url: `${OFFICIAL_LINKS.forum}search?q=AnyFunEx+python` }
    ]
  }
];
