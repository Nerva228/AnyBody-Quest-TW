import { OFFICIAL_LINKS } from './curriculum-meta.js';

export const LESSONS_W2 = [
  {
    id: '06',
    world: 2,
    title: '求解器黑箱解密：從載入到逆動力學',
    subtitle: '搞懂 InitialConditions → Kinematics → InverseDynamics 的真實順序與超定求解',
    estimatedMinutes: 7,
    xpReward: 130,
    tags: ['InitialConditions', 'Kinematics', 'InverseDynamics'],
    diagramType: 'solver-pipeline',
    microCards: [
      {
        tag: '三階段流水線',
        title: 'AnyBody 不是一鍵算完，而是依序解三套方程',
        body: '每一關報錯對應不同的求解階段，看懂順序就能秒鎖定問題在哪。',
        bullets: [
          'InitialConditions：找出 tStart 當下的合理起始姿態（Newton-Raphson）。',
          'Kinematics：逐幀解全體位置、速度與加速度（不碰任何力）。'
        ]
      },
      {
        tag: '動力學核心',
        title: 'InverseDynamics 才是算肌力與關節反力的關卡',
        body: '它拿著運動學算出的加速度與已知外力，反推每個關節所需的淨力矩與肌力。',
        bullets: [
          '牛頓-歐拉平衡：ΣF = m·a、ΣM = I·α + ω × (I·ω)。',
          '若有 3E Hill 肌肉，前一步必須先跑 Calibration！'
        ]
      },
      {
        tag: '時間步長',
        title: 'nStep 決定解析度與運算時間',
        body: '除錯時先用 nStep = 5 快速跑通，出論文數據再加密到與取樣率相符。',
        bullets: [
          '加速度來自位置二階微分：太稀疏會漏掉衝擊峰值。',
          '划船機拉槳建議至少 50–100 步／完整週期 (0–100%)。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：Kinematics 還沒過就一直調肌肉參數',
      mistake: '看到報錯就亂改肌肉強度或徵召冪次 p，卻沒發現錯誤其實停在 InitialConditions 或 Kinematics 階段。',
      fix: '永遠看訊息欄最後一行的階段名稱：位置/角度錯就查 Joint & Driver；肌力過載/無可行解才查 Force & Muscle。'
    },
    deepDive: {
      title: '進階細節：AnyBodyStudy 的 Solver 設定與 RunAnalysis',
      items: [
        {
          heading: 'InverseDynamics.Criterion 與運動學容差',
          text: 'Kinematics 預設使用 OverDeterminateSolver 處理 Soft 約束，並以 KinematicTol 控制殘差；過嚴的容差會拖慢甚至卡住複雜閉鏈模型。',
          formula: 'InitialConditions → (Calibration) → Kinematics → InverseDynamics'
        },
        {
          heading: 'AMMR 內建 RunAnalysis 序列',
          text: '大多數官方 MoCap 與範例已在 AnyOperationSequence 裡幫你串好順序，熟悉底層後就能用 AnyPyTools 精準呼叫單一步驟除錯。'
        }
      ]
    },
    flowSimulator: {
      title: 'AnyBodyStudy 四步執行管線',
      description: '逐步點按觀察資料（位置 → 速度/加速度 → 力矩 → 肌力）怎麼往下傳。',
      nodes: [
        { id: 'ic', icon: '🎯', label: 'InitialCond' },
        { id: 'cal', icon: '📏', label: 'Calibration' },
        { id: 'kin', icon: '🏃', label: 'Kinematics' },
        { id: 'id', icon: '🔥', label: 'InverseDyn' }
      ],
      scenarios: [
        {
          name: '標準完整流程',
          steps: [
            { activeNode: 'ic', badge: 't = tStart', text: '把所有骨節對齊初始姿勢（猜測值離真實太遠會不收斂）。', payload: 'InitialConditions: Converged in 4 iter' },
            { activeNode: 'cal', badge: 'Optional', text: '3E Hill 肌肉依極端關節角度校正肌腱靜止長度 Lt0。', payload: 'Calibration: Updated 290 muscle tendons' },
            { activeNode: 'kin', badge: 'Pure Motion', text: '求解每個時間步的 r, Axes, v, ω, a, α（此時不管重量）。', payload: 'Kinematics: 100/100 steps solved' },
            { activeNode: 'id', badge: 'Forces', text: '解牛頓-歐拉平衡 + 肌肉徵召最佳化，輸出肌力與關節反力！', payload: 'InverseDynamics: MaxAct = 0.72 OK' }
          ]
        },
        {
          name: '錯誤：初始姿態差太多',
          steps: [
            { activeNode: 'ic', badge: 'FAIL', text: '骨頭初始位置 r0 翻轉 180°，牛頓法找不到最近的收斂解。', payload: 'ERROR: Kinematic constraints failed at tStart' },
            { activeNode: 'kin', badge: 'Blocked', text: '後續階段全部中止，完全不會進入力學計算！', payload: 'Check Mannequin.Posture initial angles' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '審稿人問：「在你們的划船機逆動力學分析中，是否有執行任何額外的運動學濾波？時間步長 nStep 設多少，是否足夠捕捉加速度峰值？」',
      question: '最扎實的回覆做法是什麼？',
      options: [
        {
          label: '交代原始運動資料的濾波截止頻率（如 4th-order Butterworth 6–10 Hz），並做 nStep 加密敏感度測試證明峰值變化 < 2%',
          isBest: true,
          consequence: '兼具實驗訊號處理嚴謹度與數值收斂證明，無懈可擊！',
          explanation: '逆動力學對加速度噪聲極敏感，截止頻率與步長收斂是頂刊基本功。'
        },
        {
          label: '回覆「預設 nStep = 10 應該夠用，所以我們沒濾波也沒有檢查」',
          isBest: false,
          consequence: '10 步涵蓋整個划船週期會漏掉關鍵拉槳峰值且高頻雜訊嚴重放大。',
          explanation: '二階微分會把高頻雜訊放大 ω² 倍。'
        },
        {
          label: '說「AnyBody 會自動在 Kinematics 幫我們濾波到最佳頻率」',
          isBest: false,
          consequence: '除非主動掛載 AnyFunButterworthFilter，否則系統不會替你決定最佳截止頻率。',
          explanation: '濾波參數必須由研究者依殘差分析決定並明確報告。'
        }
      ],
      methodsSnippet: 'Kinematic trajectories were low-pass filtered using a zero-lag 4th-order Butterworth filter (cutoff: 6 Hz). Inverse dynamics simulations were solved across 100 normalized time steps per stroke cycle; a step-refinement check (200 steps) confirmed <1.5% change in peak joint reaction forces.'
    },
    codePuzzle: {
      title: '設定完整的 AnyBodyStudy 時間與重力',
      language: 'anyscript',
      prompt: '組裝一個涵蓋 0–2 秒、共 100 步的標準 Y-up 研究容器：',
      blocks: [
        'AnyBodyStudy Study = {',
        '  AnyFolder &Model = .Model;',
        '  Gravity = {0.0, -9.81, 0.0};',
        '  tStart = 0; tEnd = 2.0; nStep = 100; };'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先宣告 Study、連結 Model、設定重力方向，最後填寫時間起迄與步數。'
    },
    flashcards: [
      { en: 'InitialConditions', zh: '初始條件求解', desc: '將所有剛體對齊 tStart 當下滿足約束的起始姿態。' },
      { en: 'OverDeterminateSolver', zh: '超定運動學求解器', desc: '透過加權最小平方法同時追蹤數量超過 DOF 的 Soft 約束。' },
      { en: 'Inverse Dynamics', zh: '逆動力學', desc: '已知動作與外力，反求關節淨力矩、肌力與內部關節反力。' }
    ],
    quiz: [
      {
        question: '若想調整某條肌肉的力量上限，在哪個階段出錯才需要去調？',
        options: ['InitialConditions', 'Kinematics', 'InverseDynamics'],
        answerIndex: 2,
        explanation: '前兩階段純看幾何運動學，完全不涉及肌肉與力量。'
      },
      {
        question: '為何逆動力學對原始動作雜訊特別敏感？',
        options: ['因為加速度是位置的二階微分', '因為重力常數不準', '因為文字編碼不同'],
        answerIndex: 0,
        explanation: '二階微分會急劇放大高頻量測雜訊，必須適當低通濾波。'
      }
    ],
    localFiles: [
      'anyscript-demos/ClassExamples/AnyBodyStudy.MechObjectExclude.any',
      'AMMR/Application/Examples/StandingModel/StandingModel.Main.any'
    ],
    officialLinks: [
      { label: 'A Study of Studies 教材', url: 'https://anyscript.org/tutorials/A_study_of_studies/index.html' },
      { label: 'Forum 搜尋 OverDeterminateSolver', url: `${OFFICIAL_LINKS.forum}search?q=OverDeterminateSolver` }
    ]
  },
  {
    id: '07',
    world: 2,
    title: '肌肉模型與校正：Simple vs 3E Hill',
    subtitle: '搞懂肌力–長度–速度曲線 (F-L-V) 與為何算代謝功耗一定要做 Calibration',
    estimatedMinutes: 8,
    xpReward: 150,
    tags: ['3E Hill', 'Calibration', 'F-L-V 曲線'],
    diagramType: 'hill-muscle',
    microCards: [
      {
        tag: 'Simple 肌肉',
        title: '常數最大肌力 F₀：快、穩，但不懂疲勞與速度',
        body: 'Simple 模型無視肌肉現在是拉長還是縮短，一律給定固定最大等長肌力。',
        bullets: [
          '適合早期模型除錯、快篩關節反力與大方向比較。',
          '缺點：無法精準反映離心/向心代謝與極端關節角度弱化。'
        ]
      },
      {
        tag: '3-Element Hill',
        title: 'CE + PE + SE：還原真實生理彈性與收縮速度',
        body: '三元素模型包含收縮元 (CE)、被動並聯元 (PE) 與串聯肌腱彈性元 (SE)。',
        bullets: [
          '能捕捉肌纖維長度 (Lce) 與收縮速度 (v_ce) 對最大出力的影響。',
          '算划船機衝刺、跑跳與代謝功耗 Pmet 的頂刊首選！'
        ]
      },
      {
        tag: '必做儀式',
        title: '沒有 Calibration 的 3E Hill 比 Simple 更危險',
        body: '縮放身高後骨頭變長，但肌腱靜止長度 (Lt0) 沒跟著調，會導致肌肉過緊或失能！',
        bullets: [
          'AnyBody 透過 Calibration 把模型擺到特定姿態反推最佳 Lt0。',
          '記得在 InverseDynamics 之前先跑一次 RunCalibration。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：開了 _MUSCLES_3E_HILL_ 卻忘記跑 Calibration',
      mistake: '直接在 Main.any 打開 Hill 肌肉就跑 InverseDynamics，結果部分股四頭肌被拉扯出巨大被動力，或肌力瞬間過載 > 3.0！',
      fix: '永遠把 Calibration 排在 InverseDynamics 前面（或透過 AnyOperationSequence 綁進 RunAnalysis），並檢查所有肌肉 Fiber Length 都在生理區間。'
    },
    deepDive: {
      title: '進階細節：Hill 肌肉方程與被動力陷阱',
      items: [
        {
          heading: '三元素力平衡公式',
          text: '總肌力由主動收縮元與被動彈性元合成，經羽狀角 α 投影後等於串聯肌腱張力。',
          formula: 'F_m = (a · f_L(l̃) · f_V(ṽ) + f_PE(l̃)) · F_0 · cos(α) = F_SE(l_t)'
        },
        {
          heading: 'Q1/Q2 敏感度檢查建議',
          text: '當受試者進行極端深蹲或划船 Catch 大屈曲姿態時，PE 被動力可能偏高。務必確認校正模式（1-par vs 2-par Calibration）是否與論文先前做法一致。'
        }
      ]
    },
    flowSimulator: {
      title: '3E Hill 肌肉校正與力平衡流程',
      description: '比較「有校正」與「未校正」在相同關節角度下的肌纖維張力狀態。',
      nodes: [
        { id: 'scale', icon: '📐', label: '骨骼縮放' },
        { id: 'cal', icon: '🔧', label: 'Calibration' },
        { id: 'flv', icon: '📈', label: 'F-L-V 曲線' },
        { id: 'act', icon: '⚡', label: '肌力與 Pmet' }
      ],
      scenarios: [
        {
          name: '有執行 Calibration',
          steps: [
            { activeNode: 'scale', badge: 'Scale', text: '身高 185 cm 划船選手，股骨長度放大 1.08 倍。', payload: 'FemurLen = 0.46 m' },
            { activeNode: 'cal', badge: 'Tune Lt0', text: '在參考姿態調整肌腱長度 Lt0，讓 CE 回到最佳長度 L0。', payload: 'l̃_ce = 0.98 (Optimal!)' },
            { activeNode: 'flv', badge: 'Healthy', text: '拉槳推進時處於 F-L 曲線高原區，效率最佳。', payload: 'f_L ≈ 0.96, f_PE ≈ 0.02' },
            { activeNode: 'act', badge: 'Accurate', text: '算出合理活化度與真實向心/離心代謝功耗！', payload: 'MaxAct = 0.68, Pmet Valid' }
          ]
        },
        {
          name: '跳過 Calibration（踩雷）',
          steps: [
            { activeNode: 'scale', badge: 'Mismatch', text: '骨頭拉長但肌腱停在預設短長度，肌肉像橡皮筋被硬拉開。', payload: 'l̃_ce = 1.48 (Overstretched!)' },
            { activeNode: 'act', badge: 'Spiked', text: '被動張力暴衝，造成不真實的關節壓迫力峰值。', payload: 'f_PE > 0.60 → Biased Joint Force!' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你用 3-Element Hill 肌肉估算划船選手快速拉槳的代謝功耗，Reviewer 問：「你們的肌腱靜止長度 (Lt0) 怎麼校正？如果只用 Simple 模型結果會差多少？」',
      question: '最能加分的回答策略是什麼？',
      options: [
        {
          label: '清楚說明採用的 Calibration 型態（如 2-parameter），解釋 Simple 模型缺乏收縮速度效應會嚴重低估高速向心代謝消耗',
          isBest: true,
          consequence: '直接展示對肌肉生理與 AnyBody 求解器細節的深度理解！',
          explanation: '在動態測功儀任務中，Hill 肌肉的 F-V 效應對代謝功耗至關重要。'
        },
        {
          label: '回答「Simple 和 3E Hill 的代謝功耗算出來完全一樣，只是名字不同」',
          isBest: false,
          consequence: '完全錯誤，審稿人會懷疑整篇模擬的可靠性。',
          explanation: 'Hill 才能捕捉長度與離心/向心收縮速度差異。'
        },
        {
          label: '承認忘了做 Calibration，但說這不影響關節反力',
          isBest: false,
          consequence: '未校正的巨大被動力會直接改變關節反力！',
          explanation: '主動與被動肌力皆會作用於關節接觸力。'
        }
      ],
      methodsSnippet: 'Lower-limb and trunk muscles were modeled using the three-element Hill-type formulation (_MUSCLES_3E_HILL_) to capture force–length–velocity behavior and eccentric/concentric metabolic energetics. Muscle-tendon parameters were calibrated prior to inverse dynamics using the built-in AMMR calibration sequence.'
    },
    codePuzzle: {
      title: '切換腿部與手臂為 3E Hill 肌肉',
      language: 'anyscript',
      prompt: '依序組裝啟用 Hill 肌肉與校正巨集的設定片段：',
      blocks: [
        '#define BM_LEG_MUSCLES_BOTH _MUSCLES_3E_HILL_',
        '#define BM_ARM_MUSCLES_BOTH _MUSCLES_3E_HILL_',
        '#define BM_CALIBRATION_TYPE _CALIBRATION_TYPE_2PAR_',
        '#include "<ANYBODY_PATH_AMMR>/Body/AAUHuman/HumanModel.any"'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '所有 BM_* 巨集都要排在 include HumanModel.any 之前。'
    },
    flashcards: [
      { en: 'CE / PE / SE (Hill Model)', zh: '三元素 Hill 肌肉', desc: '收縮元 (CE)、並聯被動彈性元 (PE) 與串聯肌腱元 (SE)。' },
      { en: 'Calibration (Lt0)', zh: '肌腱靜止長度校正', desc: '骨骼縮放後重新調整肌腱長度，確保肌纖維落回最佳出力區。' },
      { en: 'Force–Velocity Relation', zh: '力–速度關係', desc: '向心收縮越快最大出力越低，離心拉長時則可承受更大張力。' }
    ],
    quiz: [
      {
        question: '開啟 _MUSCLES_3E_HILL_ 後，必須先做哪個步驟？',
        options: ['立刻跑 FEA 匯出', '執行 Calibration 校正肌腱長度', '關掉 Gravity'],
        answerIndex: 1,
        explanation: '未校正的 Hill 肌肉會出現過緊被動力或力量異常衰減。'
      },
      {
        question: '若只是快速除錯一個全新動作捕捉模型的 DOF，應該先用哪種肌肉？',
        options: ['Simple 肌肉（速度快、穩定）', '3E Hill 肌肉', '完全不設任何肌肉'],
        answerIndex: 0,
        explanation: '開發初期用 Simple 快速驗證運動學與反力，確定穩定再切 Hill。'
      }
    ],
    localFiles: [
      'anyscript-demos/ClassExamples/AnyMuscleModel3E.any',
      'anyscript-demos/Demo.Arm2D.Mus3E.any',
      'AMMR/Body/AAUHuman/BodyModels/GenericBodyModel/CalibrationSequence.any'
    ],
    officialLinks: [
      { label: 'Muscle Modeling 教材', url: 'https://anyscript.org/tutorials/Muscle_modeling/index.html' },
      { label: 'Forum 搜尋 3E Hill Calibration', url: `${OFFICIAL_LINKS.forum}search?q=3E+Hill+calibration` }
    ]
  },
  {
    id: '08',
    world: 2,
    title: '肌肉徵召最佳化：解開冗餘謎題',
    subtitle: '掌握 Polynomial p=2,3、Min/Max、AuxLinear 與為何「共收縮」是最難關卡',
    estimatedMinutes: 8,
    xpReward: 150,
    tags: ['Muscle Recruitment', 'Polynomial p=3', 'MinMax'],
    diagramType: 'recruitment-curve',
    sandboxLink: 'spine-exo',
    microCards: [
      {
        tag: '冗餘問題',
        title: '肌肉數 >> 關節自由度 → 無限多組解',
        body: '人體有數百條肌肉控制數十個關節，光靠牛頓平衡解不出單一肌力分配。',
        bullets: [
          'AnyBody 用最佳化目標函數 G(f/N) 挑出「最省力/最不易疲勞」的一組。',
          '本質假設：大腦優先追求最小化最大相對活化度。'
        ]
      },
      {
        tag: '冪次 p 的魔力',
        title: 'p 越大，協同肌越團結分擔！',
        body: 'Polynomial 準則中，調整 p 值會直接決定力量集中在強肌還是平均分散。',
        bullets: [
          'p = 1（線性）：只讓力臂最大那條孤軍奮戰。',
          'p = 3（AnyBody 預設）：兼顧生理協同分擔與數值平滑。',
          'Min/Max (p → ∞)：極致平均，並伴隨顯著協同與部分共收縮。'
        ]
      },
      {
        tag: '最大限制',
        title: '純最小化最佳化天生低估「拮抗肌共收縮」',
        body: '在疼痛、老化、不穩或初學者動作中，大腦會同時繃緊主動與拮抗肌！',
        bullets: [
          '剛性或疼痛患者（如 OA/下背痛）易低估真實關節壓迫力。',
          '論文可透過 EMG 輔助或敏感度測試說明此限制。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：改用 p = 1 或沒說明徵召準則就投 Q1 期刊',
      mistake: '投稿時完全沒交代 Criterion.Type 與 Power，或直接抄預設值卻無法回答審稿人「為何不用 p = 2 或 Min/Max？」。',
      fix: '在脊椎/外骨骼研究中，建議執行 p = 2 vs p = 3 vs Min/Max 敏感度對照表（參考 Behjati Ashtiani et al., 2026），證明主結論穩健不變！'
    },
    deepDive: {
      title: '進階細節：AnyBody 徵召最佳化數學式與 AuxLinear',
      items: [
        {
          heading: 'Polynomial 目標函數',
          text: '將每束肌肉力量 f_i 除以最大強度 N_i 後取 p 次方加總最小化，並受限於動態平衡矩陣 C·f = d 與非負約束 f_i ≥ 0。',
          formula: 'min G = Σ (f_i / N_i)^p   s.t.  C · f = d,  0 ≤ f_i ≤ N_i'
        },
        {
          heading: '為什麼論文愛用 MR_Polynomial + Power = 3？',
          text: '研究顯示立方準則對應肌肉疲勞時間的最小化，且對大多數日常與負重動作具備良好的平滑度與與 EMG 趨勢一致性。'
        }
      ]
    },
    flowSimulator: {
      title: '同一關節力矩在 p=1 / p=3 / MinMax 下的分配差異',
      description: '點按步驟觀察最佳化求解器如何平衡肌肉強度與力臂。',
      nodes: [
        { id: 'eq', icon: '⚖️', label: '平衡方程 C·f=d' },
        { id: 'crit', icon: '📊', label: '準則 Power=p' },
        { id: 'opt', icon: '🎯', label: '最佳化求解' },
        { id: 'act', icon: '📉', label: '協同肌分配' }
      ],
      scenarios: [
        {
          name: 'Polynomial p = 3（預設推薦）',
          steps: [
            { activeNode: 'eq', badge: 'Constraint', text: '維持 L4/L5 伸直平衡力矩 180 N·m。', payload: 'C · f = 180 N·m' },
            { activeNode: 'crit', badge: 'p = 3', text: '大幅懲罰單一肌肉接近滿載 (0.9³ >> 0.45³)。', payload: 'Criterion.Type = MR_Polynomial; Power = 3;' },
            { activeNode: 'opt', badge: 'Smooth', text: '豎脊肌與多裂肌按力臂與強度平滑分擔。', payload: 'Primary: 0.42 | Synergist: 0.35' },
            { activeNode: 'act', badge: 'Balanced', text: '與正常受試者表面肌電 (sEMG) 相關性佳！', payload: 'Balanced Synergy' }
          ]
        },
        {
          name: 'Polynomial p = 1（線性極端）',
          steps: [
            { activeNode: 'crit', badge: 'p = 1', text: '只看「力量/力臂」效率最高的那一條。', payload: 'Criterion.Type = MR_Polynomial; Power = 1;' },
            { activeNode: 'act', badge: 'Winner-takes-all', text: '主力肌肉衝到極限，協同肌幾乎歸零！', payload: 'Primary: 0.92 | Synergist: 0.00' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你投出脊椎外骨骼搬運研究，審稿人質問：「已知疼痛或穿戴陌生外骨骼時會誘發拮抗肌共收縮，AnyBody 的預設 p=3 最佳化會不會低估 L4/L5 壓迫力？」',
      question: '哪一種回覆最容易直接過關？',
      options: [
        {
          label: '補充 p=2, p=3 與 Min/Max 的敏感度分析，證明外骨骼減負百分比趨勢一致；並引用文獻與限制章節誠實討論共收縮低估風險',
          isBest: true,
          consequence: '既正面面對方法學本質弱點，又用數據守護核心結論！',
          explanation: '審稿人最欣賞「知道模型邊界且用敏感度分析驗證結論穩健」的作者。'
        },
        {
          label: '反駁說「AnyBody 的最佳化準則能完美預測所有人類的共收縮」',
          isBest: false,
          consequence: '明顯違反已知生物力學共識，幾乎必遭拒絕。',
          explanation: '純前饋最佳化除非引入 EMG 驅動約束，否則難以預測非最優共收縮。'
        },
        {
          label: '把徵召冪次改寫成 p=0.5',
          isBest: false,
          consequence: '目標函數不再凸 (Non-convex)，求解失去生理意義與唯一性。',
          explanation: '肌肉徵召多項式冪次必須 ≥ 1（常用 2–3）。'
        }
      ],
      methodsSnippet: 'Muscle redundancy was resolved via inverse dynamics optimization minimizing the sum of cubed muscle activities (MR_Polynomial, Power = 3). A sensitivity analysis comparing Power = 2, Power = 3, and MinMaxAux criteria confirmed that relative unloading trends remained consistent across recruitment formulations.'
    },
    codePuzzle: {
      title: '設定 InverseDynamics 徵召準則',
      language: 'anyscript',
      prompt: '組裝使用 Polynomial p=3 並開啟 AuxLinear 穩定項的設定：',
      blocks: [
        'InverseDynamics.Criterion = {',
        '  Type = MR_Polynomial;',
        '  Power = 3;',
        '  AuxLinearTerm.Weight = 0.001; };'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先開 Criterion 區塊，依序設定 Type、Power 與輔助線性權重。'
    },
    flashcards: [
      { en: 'Muscle Redundancy', zh: '肌肉冗餘問題', desc: '肌肉數量遠超關節自由度，導致靜力/動力學方程式有無限多組解。' },
      { en: 'MR_Polynomial (p=3)', zh: '立方多項式徵召準則', desc: 'AnyBody 預設準則；最小化 Σ(f/N)³，強調協同肌群分擔與最小疲勞。' },
      { en: 'Co-contraction', zh: '拮抗肌共收縮', desc: '主動與拮抗肌同時繃緊穩定關節；純最小化準則容易低估此效應。' }
    ],
    quiz: [
      {
        question: '當 Polynomial 冪次從 p=1 增加到 p=3 時，肌肉分工有何變化？',
        options: ['更集中到單一肌肉', '更平均分散給協同肌', '所有肌力歸零'],
        answerIndex: 1,
        explanation: '高次方嚴格懲罰單一肌肉高活化度，迫使協同肌共同分擔。'
      },
      {
        question: '針對外骨骼/下背痛研究，審稿人最愛考哪個最佳化弱點？',
        options: ['難以預測拮抗肌共收縮', '軟體畫面顏色不夠亮', '檔案副檔名太長'],
        answerIndex: 0,
        explanation: '應以 EMG 對照與多準則敏感度分析補強說服力。'
      }
    ],
    localFiles: [
      'anyscript-demos/ClassExamples/AnyForceConOnMuscleActivity.any',
      'anyscript-demos/ClassExamples/AnyRecruitedActuator.any',
      'AMMR/Application/Examples/StandingLift/StandingLift.main.any'
    ],
    officialLinks: [
      { label: 'Muscle Recruitment 教材', url: 'https://anyscript.org/tutorials/MuscleRecruitment/index.html' },
      { label: 'Forum 搜尋 MR_MinMaxAux', url: `${OFFICIAL_LINKS.forum}search?q=MR_MinMaxAux+recruitment` }
    ]
  },
  {
    id: '09',
    world: 2,
    title: '代謝功耗引擎：Pmet 與分區能量',
    subtitle: '掌握 Margaria / Bhargava / Umberger 三大模型，拆解上肢/軀幹/下肢 Pmet2',
    estimatedMinutes: 9,
    xpReward: 160,
    tags: ['Pmet / Pmet2', 'Umberger', 'MetabolicMuscles2'],
    diagramType: 'pmet-breakdown',
    sandboxLink: 'rowing',
    microCards: [
      {
        tag: '三大代謝模型',
        title: 'AnyMetabModel：依論文領域選對熱力學公式',
        body: '同樣的肌力曲線，用不同代謝模型算出的絕對瓦數 (W) 可能差 15–30%！',
        bullets: [
          'Margaria：經典效率常數（向心 25% / 離心 -120%），簡潔好解釋。',
          'Bhargava / Umberger：結合 Hill 纖維長度與收縮速度，更貼近實測 VO₂。'
        ]
      },
      {
        tag: '分區密技',
        title: 'Pmet 是全身總功耗，Pmet2 讓你精準分區！',
        body: '划船機與外骨骼研究最想知道「到底省了哪一區肌肉的能量？」',
        bullets: [
          'Pmet：InverseDynamicStudy 內所有肌肉總代謝功率 (W)。',
          'Pmet2：搭配 MetabolicMuscles2 指定上肢/軀幹/下肢肌群獨立計算！'
        ]
      },
      {
        tag: '對照心法',
        title: '模擬 mMP vs 呼吸代謝儀 (VO₂) 怎麼比？',
        body: '肌肉模擬不含基礎代謝、心肺呼吸肌與無氧糖解，因此通常低於全身實測代謝！',
        bullets: [
          '論文著重比較不同坐姿/外骨骼條件下的「相對變化 %」與趨勢。',
          '參考 PMC9549202 坐姿測功儀研究：同步報告總 VO₂ 與肌群相對佔比。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：用預設 Simple 肌肉跑 Pmet2 卻未綁定 MetabolicMuscles2',
      mistake: '發現 Pmet 和 Pmet2 數值一模一樣，且高速向心划船的能量效率曲線看起來怪怪的。',
      fix: '參考本機 anyscript-demos/ClassExamples/AnyMetabModel.any，將腿/軀幹/臂切 _MUSCLES_3E_HILL_ 並顯式指定目標肌群到 MetabolicMuscles2。'
    },
    deepDive: {
      title: '進階細節：Margaria 與分區相對代謝公式',
      items: [
        {
          heading: 'Margaria 效率模型核心式',
          text: '機械功率 Pm = −F·v，向心 (Pm > 0) 除以正效率 η_con，離心 (Pm < 0) 則反映較低的能量消耗成本。',
          formula: 'P_met = (P_m / 0.25)  [concentric, P_m ≥ 0]\nP_met = (P_m / -1.20) [eccentric,  P_m < 0]'
        },
        {
          heading: '多肌束 (Multi-band) 肌肉加總防呆',
          text: 'AnyBody 的背闊肌或豎脊肌可能由數十條 muscle bands 組成。用 Python 或 MetabolicMuscles2 彙整分區時，切記加總所有 band 不可只抓第 1 條！'
        }
      ]
    },
    flowSimulator: {
      title: '划船機 / 外骨骼分區代謝 Pmet2 計算流程',
      description: '看 AnyBody 如何從單束肌力與收縮速度推導出三大身體分區能量佔比。',
      nodes: [
        { id: 'hill', icon: '💪', label: 'Hill 肌力/速度' },
        { id: 'mod', icon: '🔥', label: 'AnyMetabModel' },
        { id: 'grp', icon: '🗂️', label: 'MetabolicMuscles2' },
        { id: 'rep', icon: '📊', label: '分區佔比 %' }
      ],
      scenarios: [
        {
          name: '正確分區設定（划船機）',
          steps: [
            { activeNode: 'hill', badge: 'Input', text: '取得每束肌肉的瞬時張力 F_m 與收縮速度 v_ce。', payload: 'F_m (N), v_ce (m/s)' },
            { activeNode: 'mod', badge: 'Model', text: '套用 AnyMetabModelUmberger 或 Margaria 算出單束功率。', payload: 'MetabolicModel2 = Umberger' },
            { activeNode: 'grp', badge: 'Group', text: '將肌束依解剖附著分成上肢／軀幹／下肢群組。', payload: 'Rel_mMP = Pmet_group / Pmet_total' },
            { activeNode: 'rep', badge: 'Insight', text: '量化不同划頻與軀幹後仰角對三區耗能的轉移！', payload: 'Leg 48% · Trunk 29% · Arm 23%' }
          ]
        },
        {
          name: '常見誤區：直接等於 VO₂',
          steps: [
            { activeNode: 'mod', badge: 'Note', text: '肌肉代謝總和僅涵蓋骨骼肌主動收縮耗能。', payload: 'mMP < Whole-body VO2' },
            { activeNode: 'rep', badge: 'Caution', text: '未扣除基礎代謝率 (BMR) 與心肺功直接聲稱相等會被電！', payload: 'Always report delta % or add BMR note' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你將 AnyBody 算出的划船機 Pmet（約 650 W）與氣體分析儀實測總代謝功率（約 1020 W）放在同張圖，審稿人問：「為何模擬值少了快 350 W？這是不是代表模型失效？」',
      question: '最精準且具說服力的辯護是什麼？',
      options: [
        {
          label: '解釋 AnyBody mMP 僅計算已建模骨骼肌之主動功與熱耗，不包含基礎代謝、心肺呼吸肌與無氧成分；應比較條件間的相對趨勢與變化量',
          isBest: true,
          consequence: '這正是 PMC9549202 等頂刊標準論述，完美化解數值落差質疑！',
          explanation: '實測 MP > 模擬 mMP 且差距隨強度增加是預期生理現象。'
        },
        {
          label: '將所有肌肉的效率 η 隨意調低到 0.15，強行凑齊 1020 W',
          isBest: false,
          consequence: '缺乏生理依據的參數湊數，一旦被追問就會露餡。',
          explanation: '不應arbitrary調整已知生理模型常數來硬貼合總代謝。'
        },
        {
          label: '刪除呼吸代謝儀實驗數據不提',
          isBest: false,
          consequence: '放棄極有價值的實驗交叉對照證據，損失 Q1 發表籌碼。',
          explanation: '坦誠解釋差異來源比隱藏實驗資料更有說服力。'
        }
      ],
      methodsSnippet: 'Muscular metabolic power (mMP) was computed via InverseDynamicStudy.Output.Pmet and Pmet2 (using MetabolicMuscles2 for upper-limb, trunk, and lower-limb partitioning). Consistent with prior literature, simulated mMP reflects modeled skeletal muscle demand excluding basal metabolic rate and cardiorespiratory overhead, so relative differences across conditions were emphasized.'
    },
    codePuzzle: {
      title: '設定 AnyMetabModel 並輸出分區 Pmet2',
      language: 'anyscript',
      prompt: '組裝正確綁定目標肌群並採用 Umberger/Margaria 替代量測的設定：',
      blocks: [
        'InverseDynamicStudy = {',
        '  AnyMetabModelMargaria MetabModel = { ... };',
        '  MetabolicModel2 = &MetabModel;',
        '  MetabolicMuscles2 = { &LegMus, &TrunkMus }; };'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '在 Study 中先定義代謝模型，再指派給 MetabolicModel2 與要加總的肌群清單。'
    },
    flashcards: [
      { en: 'Pmet', zh: '全身總肌肉代謝功耗', desc: 'InverseDynamicStudy 內所有啟用肌肉的總瞬時能量消耗 (W)。' },
      { en: 'Pmet2 / MetabolicMuscles2', zh: '自訂分區代謝功耗', desc: '只計算指定肌群的代謝功率，適合拆解上肢/軀幹/下肢能量佔比。' },
      { en: 'Umberger / Bhargava / Margaria', zh: '三大肌肉代謝模型', desc: 'Margaria 採固定效率；Bhargava 與 Umberger 則考慮活化、長度與速度熱耗。' }
    ],
    quiz: [
      {
        question: '為何 AnyBody 模擬出的全身 Pmet 通常低於呼吸氣體分析儀測得的總代謝功率？',
        options: ['模擬單位寫成 kW', '模擬未包含基礎代謝、心肺呼吸肌與未建模肌群耗能', '重力設成 0'],
        answerIndex: 1,
        explanation: '應以相對趨勢變化 (%) 與分區佔比作為核心比較指標。'
      },
      {
        question: '想把划船機代謝拆成「下肢 vs 軀幹 vs 上肢」，應該查哪個範例最直接？',
        options: ['anyscript-demos/ClassExamples/AnyMetabModel.any', 'StandingModel', 'MaxForceNeckModel'],
        answerIndex: 0,
        explanation: 'AnyMetabModel.any 直接示範 Pmet2 與自訂代謝模型接法。'
      }
    ],
    localFiles: [
      'anyscript-demos/ClassExamples/AnyMetabModel.any',
      'anyscript-demos/ClassExamples/AnyMuscleModel3E_Metabolics',
      'AMMR/Application/Examples/CrossTrainer/CrossTrainer.main.any',
      'AMMR/Application/Examples/BikeModel/BikeModel-FullBody.main.any'
    ],
    officialLinks: [
      { label: 'Forum 搜尋 Pmet2', url: `${OFFICIAL_LINKS.forum}search?q=Pmet2+MetabolicMuscles2` },
      { label: 'PMC9549202 測功儀代謝論文', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9549202/' }
    ]
  }
];
