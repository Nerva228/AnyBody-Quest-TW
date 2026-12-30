import { OFFICIAL_LINKS } from './curriculum-meta.js';

export const LESSONS_W4 = [
  {
    id: '14',
    world: 4,
    title: '主戰場 ①：脊椎人因與背部外骨骼',
    subtitle: '掌握 L4/L5 壓迫與剪力、腹內壓 (IAP) 卸載與被動/主動外骨骼減負設計',
    estimatedMinutes: 9,
    xpReward: 165,
    tags: ['L4/L5', 'IAP 腹內壓', 'Exoskeleton', 'NIOSH 3400N'],
    diagramType: 'spine-exo',
    sandboxLink: 'spine-exo',
    microCards: [
      {
        tag: '核心風險指標',
        title: 'L4/L5 壓迫力 (NIOSH 3400 N) 與剪力缺一不可',
        body: '搬運與前傾時力臂拉長，即使只提 15 kg 箱子，腰椎壓迫力也常飆破 3000 N！',
        bullets: [
          'Compression：評估椎間盤與終板微骨折風險（參考 3400 N 警示線）。',
          'Shear：評估前傾滑脫與小面關節剪力負荷。'
        ]
      },
      {
        tag: '人體隱藏護甲',
        title: '腹內壓 (IAP) 幫你的腰椎分擔伸直力矩',
        body: 'AMMR Trunk 模型透過腹肌收縮產生的腹內壓桶效應，把部分彎矩轉成正向卸載！',
        bullets: [
          '可比較開啟與關閉 IAP 對 L4/L5 壓迫力的差異。',
          '憋氣搬重與核心訓練背後的力學真相就在這裡。'
        ]
      },
      {
        tag: '外骨骼兩面刃',
        title: '背減負了，但負荷可能「轉移」到膝蓋或綁帶！',
        body: '評估外骨骼不能只秀 L4/L5 下降 25%，一定要同時檢查全身熱力圖與次級負荷。',
        bullets: [
          'AMMR ExoskeletonTrunk 與 StandingLift 是絕佳起手模板。',
          '檢查大腿綁帶剪力與髖/膝伸肌是否反而增加負擔。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：只對脊椎施純力矩 (AnyMoment3D) 假裝有外骨骼',
      mistake: '省麻煩直接在 L4/L5 加一個伸直力矩就號稱模擬完外骨骼，完全漏掉了外骨骼胸墊與腿墊推壓皮膚的寄生剪力！',
      fix: '概念快篩可用理想力矩（參考 Rasmussen 2025），但要投 Q1/Q2 實體評估必須補上雙向力偶接觸點（AnyGeneralMuscle）與關節轉軸錯位分析。'
    },
    deepDive: {
      title: '進階細節：L4/L5 力平衡與外骨骼設計甜蜜點',
      items: [
        {
          heading: '簡易彎腰力臂放大倍數',
          text: '軀幹質心與手部箱子距離 L4/L5 的水平力臂約 0.3–0.5 m，而豎脊肌力臂僅約 0.05 m（相差 6–10 倍！），因此手重每多 1 kg，椎間盤壓迫暴增數十牛頓。',
          formula: 'F_disc ≈ (m_trunk·g·d_t + m_load·g·d_l - M_exo) / r_erector + Weight_above'
        },
        {
          heading: '全身負荷轉移熱力圖（Tröster et al., 2025）',
          text: '在評估職業外骨骼時，同時繪製脊椎、肩、髖、膝的負荷增減百分比熱力圖，視覺化極具頂刊說服力。'
        }
      ]
    },
    flowSimulator: {
      title: '背部外骨骼搬運減負與負荷轉移模擬流程',
      description: '點按步驟比較無外骨骼 vs 穿戴被動背部外骨骼的受力路徑。',
      nodes: [
        { id: 'box', icon: '📦', label: '搬運負重' },
        { id: 'exo', icon: '🦾', label: '外骨骼彈簧' },
        { id: 'cuff', icon: '🩹', label: '胸/腿綁帶' },
        { id: 'disc', icon: '🦴', label: 'L4/L5 負荷' }
      ],
      scenarios: [
        {
          name: '理想助力外骨骼（35% 輔助）',
          steps: [
            { activeNode: 'box', badge: 'Load', text: '前傾 45° 搬起 15 kg 箱子，初始彎矩極大。', payload: 'M_required ≈ 225 N·m' },
            { activeNode: 'exo', badge: 'Assist', text: '背部氣彈簧/碳纖維片產生反向伸直輔助矩。', payload: 'M_exo = 78 N·m (35%)' },
            { activeNode: 'cuff', badge: 'Interface', text: '反作用力經胸墊與腿帶單向推壓傳遞至軀幹與大腿。', payload: 'AnyGeneralMuscle Push OK' },
            { activeNode: 'disc', badge: 'Reduced', text: '豎脊肌徵召大幅下降，L4/L5 壓迫力跌破警示區！', payload: 'L4/L5: 3820 N → 2740 N (-28%)' }
          ]
        },
        {
          name: '負面情境：過度輔助',
          steps: [
            { activeNode: 'exo', badge: 'Too High', text: '助力過強 (80%)，工人要彎腰撿東西還得先靠腹肌往下壓！', payload: 'M_exo = 180 N·m (Over-assisted)' },
            { activeNode: 'disc', badge: 'Transfer', text: '腹肌與髂腰肌共收縮暴增，反而產生新的前向壓迫與不適。', payload: 'Flexor Activity Spiked!' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你投稿人因工程 Q1 期刊證明背部外骨骼能降低 L4/L5 壓迫力 24%，Reviewer 反問：「你們只顯示腰椎減少，那肩頸、膝關節與皮膚介面壓力有沒有代償增加？另外為何沒比較 stoop vs squat 姿態？」',
      question: '該怎麼回應最有格局？',
      options: [
        {
          label: '補上全身關鍵關節負荷變化表（肩/髖/膝/綁帶法向力與剪力），並討論 stoop vs semi-squat 搬運姿態的交互效益',
          isBest: true,
          consequence: '主動展示「無隱藏副作用」的系統級評估，審稿人給予高度評價！',
          explanation: '參考 Daroudi 2026 與 Tröster 2025，全身評估才是現代外骨骼頂刊標準。'
        },
        {
          label: '回覆「本研究只關心腰椎，其他關節痛不關我們的事」',
          isBest: false,
          consequence: '忽略負荷轉移是人因外骨骼研究最忌諱的盲點。',
          explanation: '實際穿戴者常因肩壓或膝痛而放棄使用外骨骼。'
        },
        {
          label: '宣稱「外骨骼把力量直接消滅，不會轉移到任何部位」',
          isBest: false,
          consequence: '違反牛頓第三定律！',
          explanation: '力矩只能重分配與支撐傳遞，不可能憑空消失。'
        }
      ],
      methodsSnippet: 'Spinal loading was evaluated using SelectedOutput.Trunk.JointReactionForce (L4L5Compression and L4L5Shear) alongside secondary joint loading at the hips and knees to detect potential load redistribution. Exoskeleton assistance torques were applied through unilateral cuff contact interfaces rather than direct joint moments.'
    },
    codePuzzle: {
      title: '擷取 L4/L5 壓迫與剪力指標',
      language: 'anyscript',
      prompt: '組裝正確讀取 L4/L5 壓迫力與剪力的 AnyOutputFun / 參考路徑：',
      blocks: [
        'AnyFolder SpineOutputs = {',
        '  AnyVar Comp = Main.HumanModel.BodyModel.SelectedOutput',
        '    .Trunk.JointReactionForce.L4L5Compression;',
        '  AnyVar Shear = Main.HumanModel.BodyModel.SelectedOutput.Trunk.JointReactionForce.L4L5Shear; };'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先開 SpineOutputs，再依序取 L4L5Compression 與 L4L5Shear。'
    },
    flashcards: [
      { en: 'NIOSH 3400 N Limit', zh: 'NIOSH 腰椎壓迫警示值', desc: '超過 3400 N 列為下背傷害高風險門檻（6400 N 為最大容許上限）。' },
      { en: 'IAP (Intra-Abdominal Pressure)', zh: '腹內壓卸載機制', desc: '腹壁與橫膈協同產生內壓推高胸廓，分擔腰椎伸直力矩。' },
      { en: 'Load Redistribution', zh: '負荷轉移效應', desc: '外骨骼減輕目標部位的同時，可能將剪力或力矩轉嫁給髖、膝或綁帶。' }
    ],
    quiz: [
      {
        question: '為何搬運時前傾角度越大，L4/L5 壓迫力會暴增如此多？',
        options: ['重力變大', '重物水平力臂遠大於豎脊肌力臂，產生 6–10 倍槓桿放大', '肌肉數量變少'],
        answerIndex: 1,
        explanation: '極短的豎脊肌內力臂需要輸出數倍於外部重量的張力，全數壓回椎間盤。'
      },
      {
        question: '評估職業外骨骼最加分的補充分析是？',
        options: ['同時檢查髖/膝/綁帶剪力是否有負荷轉移', '只畫一張 logo 圖', '隱藏所有高於 3400 N 的數據'],
        answerIndex: 0,
        explanation: '全身負荷轉移評估是避免「救了腰卻傷了膝/皮膚」的關鍵。'
      }
    ],
    localFiles: [
      'AMMR/Application/Examples/ExoskeletonTrunk',
      'AMMR/Application/Examples/StandingLift/StandingLift.main.any',
      'AMMR/Body/AAUHuman/Trunk'
    ],
    officialLinks: [
      { label: '官方 Publications（exoskeleton）', url: OFFICIAL_LINKS.publications },
      { label: 'Forum 搜尋 L4L5 exoskeleton', url: `${OFFICIAL_LINKS.forum}search?q=L4L5+exoskeleton` }
    ]
  },
  {
    id: '15',
    world: 4,
    title: '主戰場 ②：肩臂 GH 穩定與旋轉肌袖復健',
    subtitle: '掌握盂肱關節穩定比、旋轉肌袖撕裂模擬代償與肩外骨骼/復健機設計',
    estimatedMinutes: 8,
    xpReward: 160,
    tags: ['GH Joint', '旋轉肌袖', '穩定比', '上肢復健'],
    diagramType: 'shoulder-gh',
    sandboxLink: 'shoulder-rehab',
    microCards: [
      {
        tag: '高難度關節',
        title: '肩關節像「高爾夫球放在球座上」',
        body: '肱骨頭大、關節盂淺，主要靠肌肉動態壓迫維持穩定（而非骨頭卡死）。',
        bullets: [
          '三角肌抬手時產生極強的「向上剪力 (Superior Shear)」。',
          '旋轉肌袖（棘上/棘下/肩胛下肌）負責把球「吸壓」回窩裡！'
        ]
      },
      {
        tag: '定量病理',
        title: '撕裂模擬：下調目標肌強度，觀察誰跳出來代償',
        body: '在 AnyBody 中將棘上肌/棘下肌 StrengthFactor 降到 0%–50% 即可模擬撕裂嚴重度。',
        bullets: [
          '關鍵指標：GH 穩定比 = |剪力| / 壓迫力（越高越容易夾擠/脫位）。',
          '參考 Nakashima 2025：比較不同撕裂等級的代償策略變化。'
        ]
      },
      {
        tag: '復健與輔具',
        title: '上肢外骨骼與輪椅推演對照 AMMR 範例',
        body: '抬手輔助能同時降低三角肌活化度與肩峰下向上剪力，保護術後縫合處。',
        bullets: [
          '記得檢查肩胛肱骨節律 (Scapulohumeral Rhythm) 是否合理。',
          '避開第 03 課的 YXY 0° 萬向節鎖奇異區！'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：忽略肩關節方向性穩定約束 (GH Reactions)',
      mistake: '把旋轉肌袖全部關閉模擬撕裂，卻忘了 AnyBody 預設對 GH 合力方向施加嚴格錐形穩定約束，導致直接無可行解！',
      fix: '檢查 GH_Reactions_Include 設定：若要評估不穩定/半脫位傾向，應追蹤 SI/AP 剪力與壓迫比，而非單看有無報錯。'
    },
    deepDive: {
      title: '進階細節：GH 穩定比公式與逆向人工肩關節',
      items: [
        {
          heading: 'Glenohumeral Stability Ratio (SR)',
          text: '比較關節切向剪力（上下 + 前後合成）與軸向壓迫力之比值，反映肱骨頭滑出關節盂的傾向；SR 越高代表不穩與肩峰夾擠風險越高。',
          formula: 'SR = sqrt(F_AP² + F_SI²) / |F_Compression|'
        },
        {
          heading: '術後復健與逆向人工肩 (rTSA)',
          text: '結合骨科幾何與肌肉代償（如 Lin et al., 2026），可在開刀前比較肌腱轉位與上關節囊重建的力學權衡。'
        }
      ]
    },
    flowSimulator: {
      title: '旋轉肌袖撕裂程度對 GH 穩定的連鎖反應',
      description: '切換健康 vs 重度撕裂，觀察三角肌剪力如何失衡。',
      nodes: [
        { id: 'delt', icon: '🔺', label: '三角肌上拉' },
        { id: 'cuff', icon: '🛡️', label: '旋轉肌袖壓迫' },
        { id: 'gh', icon: '⚪', label: 'GH 穩定比' },
        { id: 'exo', icon: '🤖', label: '復健輔具卸載' }
      ],
      scenarios: [
        {
          name: '健康肩關節（外展 90°）',
          steps: [
            { activeNode: 'delt', badge: 'Lift', text: '三角肌產生抬手力矩，附帶向上剪力。', payload: 'Deltoid Shear = +195 N' },
            { activeNode: 'cuff', badge: 'Stabilize', text: '棘上肌/棘下肌/肩胛下肌強力下拉並壓緊窩面。', payload: 'Compression = 480 N' },
            { activeNode: 'gh', badge: 'Stable', text: '合成力向量穩穩落在關節盂中央安全錐內！', payload: 'Stability Ratio = 0.28 (SAFE)' }
          ]
        },
        {
          name: '重度撕裂（未穿復健支撐）',
          steps: [
            { activeNode: 'cuff', badge: 'Weak 70%', text: '旋轉肌袖失去下壓鎖定力，由大圓肌與闊背肌勉強代償。', payload: 'Cuff Strength = 30%' },
            { activeNode: 'gh', badge: 'Risk!', text: '向上剪力無法抵消，stability ratio 飆高、夾擠風險暴增！', payload: 'Stability Ratio = 0.64 (HIGH RISK)' },
            { activeNode: 'exo', badge: 'Rescue', text: '開啟復健重力補償輔具後，需求矩下降使 GH 穩定回升！', payload: 'Support 40% → SR drops to 0.36' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你模擬巨大旋轉肌袖撕裂患者的抬手復健動作，Reviewer 問：「現實中嚴重撕裂的患者會不自覺『聳肩』代償，你的 AMMR 肩關節驅動有允許肩胛骨改變嗎？」',
      question: '哪一種回答與建模策略最到位？',
      options: [
        {
          label: '承認預設固定肩胛肱骨節律會限制聳肩代償，補充病患實測肩胛骨運動學或討論此為模型關鍵限制與未來改良方向',
          isBest: true,
          consequence: '點出肩關節模擬最核心的臨床真知灼見，審稿人非常佩服！',
          explanation: '預設肩胛節律取自健康成人，病理族群確實常伴隨肩胛運動障礙。'
        },
        {
          label: '回覆「肩胛骨在人體裡本來就不會動，只有肱骨在轉」',
          isBest: false,
          consequence: '嚴重基礎解剖錯誤！',
          explanation: '外展 180° 中約有 60° 來自肩胛骨上旋。'
        },
        {
          label: '不交代肩胛肱骨節律，直接說模擬完全等同於真實病人',
          isBest: false,
          consequence: '容易被抓出過度推論 (Overclaiming)。',
          explanation: '病理肩模擬務必清楚區分通用節律與實測節律。'
        }
      ],
      methodsSnippet: 'Glenohumeral joint stability was quantified via distraction, anterior–posterior, and superior–inferior reaction components. Rotator cuff tears were simulated by progressively scaling target muscle strengths; limitations regarding healthy default scapulohumeral rhythm versus pathological shrugging are explicitly noted.'
    },
    codePuzzle: {
      title: '調降棘上肌強度模擬撕裂狀態',
      language: 'anyscript',
      prompt: '依序組裝調整棘上肌強度 / F0 比例的覆寫設定：',
      blocks: [
        'Main.HumanModel.BodyModel.Right.ShoulderArm.Mus',
        '  .supraspinatus_1.MuscleModel = {',
        '    F0 = 0.3 * .OriginalF0;',
        '  };'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '依階層路徑指向肌肉物件，修改其 F0 參數並閉合區塊。'
    },
    flashcards: [
      { en: 'GH Stability Ratio (SR)', zh: '肩盂肱關節穩定比', desc: '切向剪力對軸向壓迫力之比值；越大代表越容易向上滑移/夾擠。' },
      { en: 'Scapulohumeral Rhythm', zh: '肩胛肱骨節律', desc: '抬手時肱骨與肩胛骨的協同旋轉比例（約 2:1）。' },
      { en: 'Rotator Cuff Compensation', zh: '旋轉肌袖撕裂代償', desc: '主穩定肌無力時，其他肌群過度活化維持關節穩定與舉手功能。' }
    ],
    quiz: [
      {
        question: '三角肌單獨收縮抬手時，若少了旋轉肌袖協同，最容易出現？',
        options: ['肱骨頭向上滑移夾擠（Superior Shear 飆高）', '膝蓋彎曲', '脊椎拉長'],
        answerIndex: 0,
        explanation: '三角肌線方向向上偏斜，需靠旋轉肌袖提供向下與內壓的力偶平衡。'
      },
      {
        question: '在旋轉肌袖撕裂模擬中，應特別檢驗哪個 AMMR 預設假設是否合理？',
        options: ['健康人的肩胛肱骨節律', '重力常數 9.81', '檔案編碼 UTF-8'],
        answerIndex: 0,
        explanation: '真實患者常伴隨聳肩代償，預設節律未必反映病理動作。'
      }
    ],
    localFiles: [
      'AMMR/Body/AAUHuman/Arm',
      'AMMR/Application/Examples/ArmCurl/ArmCurl.Main.any',
      'AMMR/Application/Examples/ShoulderBag/ShoulderBag.Main.any',
      'AMMR/Application/Examples/WheelChairRancho'
    ],
    officialLinks: [
      { label: '官方 Publications（shoulder/rehab）', url: OFFICIAL_LINKS.publications },
      { label: 'Forum 搜尋 glenohumeral rotator cuff', url: `${OFFICIAL_LINKS.forum}search?q=glenohumeral+rotator+cuff` }
    ]
  },
  {
    id: '16',
    world: 4,
    title: '主戰場 ③：Concept2 划船機全身閉鏈建模',
    subtitle: '拆解 Catch→Drive→Finish→Recovery 四期姿態、手把拉力、滑座滑動與腳踏反力',
    estimatedMinutes: 10,
    xpReward: 180,
    tags: ['Rowing Ergometer', 'Closed-Chain', 'Concept2', '4 Phases'],
    diagramType: 'rowing-phases',
    sandboxLink: 'rowing',
    microCards: [
      {
        tag: '閉鏈挑戰',
        title: '划船機 = 三點接觸的高難度閉鏈機構！',
        body: '人同時抓住手把、坐在滑座上、踩住腳踏板，形成經典 Closed-Kinematic Chain。',
        bullets: [
          'Drive 期：腳踩 → 髖伸 → 背擺 → 手拉的順序動能鏈。',
          'Recovery 期：手先放 → 體前傾 → 屈膝滾回 Catch 準備。'
        ]
      },
      {
        tag: '機構建法',
        title: '把 Concept2 簡化成 3 個剛體：軌道 / 滑座 / 手把',
        body: '從 AMMR SeatedHuman 出發，不需要畫出飛輪齒輪內部，只要精準保留力學邊界！',
        bullets: [
          '滑座：Prismatic Joint（沿水平 X 軸滑動 1 DOF，單向支撐骨盆）。',
          '手把：依實測拉力曲線或飛輪阻尼公式透過 AnyForce3D 施加。'
        ]
      },
      {
        tag: '自由度檢查',
        title: '閉鏈模型最常犯：腳、屁股、手同時鎖死報超約束',
        body: '保持總體自由度剛好等於驅動量，或善用 CType = {Soft} 吸收量測微誤差。',
        bullets: [
          '將膝/髖/腰/肩角度改由實測 MoCap 或平滑 Fourier 函數驅動。',
          '所有主動人體關節必設 Reaction.Type = {Off};！'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：讓滑座與腳踏板同時提供無限雙向拉推力',
      mistake: 'Finish 後仰瞬間，雙向約束讓骨盆黏在滑座、腳底像綁死水泥地板，低估了髂腰肌與腹肌煞車拉回的真實負擔。',
      fix: '骨盆↔滑座與腳底↔踏板法向皆用單向推力 (AnyGeneralMuscle)；僅在確定有腳套扣帶時額外加上有限向上的拉力約束！'
    },
    deepDive: {
      title: '進階細節：四期划船動力學與飛輪等效阻力',
      items: [
        {
          heading: 'Concept2 飛輪阻力近似概念',
          text: '風阻飛輪的瞬時扭矩與轉速平方相關 (τ_drag = k·ω²)，拉槳 Drive 期手把拉力通常在週期 15%–35% 處攀升至峰值（依選手等級可達 400–900 N）。',
          formula: 'F_handle(t) = F_peak · sin(π · s)   [during Drive phase]\nτ_flywheel = I · ω̇ + k · ω²'
        },
        {
          heading: '為什麼論文要分期呈現（0–100% Stroke Cycle）？',
          text: '將每槳時間正規化至 0–100%，明確標示 Catch (0%)、Drive (0–42%)、Finish (42%) 與 Recovery (42–100%)，才能與 EMG、心肺代謝及國際文獻直接對齊！'
        }
      ]
    },
    flowSimulator: {
      title: '划船機四期全身姿態與閉鏈力傳遞',
      description: '逐步點按體驗一槳內手把、滑座與腳踏的受力主角如何交棒。',
      nodes: [
        { id: 'catch', icon: '⚡', label: 'Catch 0%' },
        { id: 'drive', icon: '🚀', label: 'Drive 22%' },
        { id: 'fin', icon: '🔙', label: 'Finish 42%' },
        { id: 'rec', icon: '🌊', label: 'Recovery 75%' }
      ],
      scenarios: [
        {
          name: '完整高效划槳週期',
          steps: [
            { activeNode: 'catch', badge: '0% Catch', text: '小腿近垂直、軀幹前傾 ~25°、手臂伸直抓緊手把準備發力。', payload: 'HandleForce ≈ 60 N | Knee Flex ≈ 115°' },
            { activeNode: 'drive', badge: '22% Drive', text: '股四頭肌與臀大肌猛推踏板，手把拉力與腰椎壓迫直衝高峰！', payload: 'HandleForce = 560 N | Peak L4/L5!' },
            { activeNode: 'fin', badge: '42% Finish', text: '腿伸直、軀幹後仰 ~22°、手把拉至胸骨下緣結束作功。', payload: 'HandleForce ≈ 140 N | Elbow Flex 105°' },
            { activeNode: 'rec', badge: '75% Recovery', text: '飛輪慣性滑行，手先釋放、軀幹微前傾、屈膝低耗能滑回 Catch。', payload: 'HandleForce ≈ 15 N | Low Pmet' }
          ]
        },
        {
          name: '新手錯姿：提早彎腰拉手',
          steps: [
            { activeNode: 'drive', badge: 'Mistake!', text: '腿還沒推開就急著猛拉背肌，腰椎承受額外前傾剪力！', payload: 'Excess Trunk Flexion → +28% L4/L5 Shear' },
            { activeNode: 'fin', badge: 'Fatigue', text: '下背豎脊肌提早力竭，手臂代謝佔比異常升高。', payload: 'Inefficient Upper-limb Overload' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你建立了一個 Concept2 滑座式划船機全身閉鏈模型，審稿人問：「划船機手把鏈條角度隨 Catch 到 Finish 會上下傾斜變化，你們如何處理手把力方向與腳踏板反力？」',
      question: '哪一種建模描述最扎實？',
      options: [
        {
          label: '建立連接飛輪出繩點與手把的 AnyKinPLine 動態計算真實鏈條拉力方向，並以單向接觸元素搭配實測踏板力/腳套約束驗證平衡',
          isBest: true,
          consequence: '精準處理了鏈條角度動態變化與閉鏈力學細節，極具頂刊說服力！',
          explanation: '鏈條仰角變化會直接改變肩關節屈伸力矩與腰椎剪力。'
        },
        {
          label: '假設手把全程只受到固定水平 400 N 常數力',
          isBest: false,
          consequence: '嚴重偏離真實划船鐘形力曲線與 Recovery 零阻力狀態。',
          explanation: '常數力會把 Recovery 期算得比拉槳還累，結論無效。'
        },
        {
          label: '完全不建滑座與腳踏板，讓受試者浮在空中拉手把',
          isBest: false,
          consequence: '違反動力學邊界條件，全身會往飛輪飛過去！',
          explanation: '必須有腳踏反力與滑座支撐才能維持平衡。'
        }
      ],
      methodsSnippet: 'The sliding-seat rowing ergometer (Concept2) was modeled as a closed kinematic chain comprising a 1-DOF prismatic seat track, foot-stretcher support, and a dynamic handle-chain vector linking the handle node to the flywheel exit pulley. Handle pulling force followed the measured bell-shaped drive profile, returning to near-zero during recovery.'
    },
    codePuzzle: {
      title: '建立划船機滑座 1-DOF 滑動關節',
      language: 'anyscript',
      prompt: '依序組裝限制滑座只能沿 Global X 軸前後滑動的 Prismatic 關節：',
      blocks: [
        'AnyPrismaticJoint SeatTrack = {',
        '  Axis = x;',
        '  AnyRefFrame &Rail = Main.Environment.ErgFrame;',
        '  AnyRefFrame &Seat = Main.Environment.SlidingSeat; };'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先開 AnyPrismaticJoint、指定滑動軸 Axis = x、最後連結軌道與滑座參考框。'
    },
    flashcards: [
      { en: 'Closed Kinematic Chain', zh: '閉鏈運動系統', desc: '手把、滑座與腳踏同時與人體接觸，須嚴格檢查 DOF 與超約束。' },
      { en: 'Catch → Drive → Finish → Recovery', zh: '划船四期週期', desc: '將動作正規化 0–100% 便于比較姿態時序、峰值力與分區代謝。' },
      { en: 'Sliding Seat (Prismatic)', zh: '滑座滑動關節', desc: '1-DOF 平移副，法向提供支撐力而軸向受限於真實軌道滾動阻力。' }
    ],
    quiz: [
      {
        question: '在 Concept2 划船機四期中，手把拉力與 L4/L5 負荷峰值通常出現在哪一期？',
        options: ['Recovery（滑回期）', 'Drive（推蹬拉槳期）', '完全靜止時'],
        answerIndex: 1,
        explanation: 'Drive 期下肢推蹬加上軀幹拉背合力驅動飛輪，負荷達最高峰。'
      },
      {
        question: '模擬划船機滑座前後滑動自由度，應優先選用哪種 AnyBody 關節？',
        options: ['AnySphericalJoint', 'AnyPrismaticJoint', 'AnyStdJoint (全鎖死)'],
        answerIndex: 1,
        explanation: 'Prismatic Joint 精準保留 1 個沿軌道平移的自由度。'
      }
    ],
    localFiles: [
      'AMMR/Application/Examples/SeatedHuman/SeatedHuman.main.any',
      'AMMR/Application/Examples/CrossTrainer/CrossTrainer.main.any',
      'anyscript-demos/Demo.SliderCrank2D.any'
    ],
    officialLinks: [
      { label: '官方 Publications（rowing/ergometer）', url: OFFICIAL_LINKS.publications },
      { label: 'Forum 搜尋 rowing ergometer', url: `${OFFICIAL_LINKS.forum}search?q=rowing+ergometer` }
    ]
  },
  {
    id: '17',
    world: 4,
    title: '主戰場 ③ 進階：划船機肌力、關節反力與分區代謝',
    subtitle: '把全身 Pmet2 拆成下肢/軀幹/上肢佔比，探索划頻 × 軀幹擺幅的最佳化題目',
    estimatedMinutes: 9,
    xpReward: 180,
    tags: ['Pmet2 分區', 'Joint Forces', 'Stroke Rate', 'Q1 題目'],
    diagramType: 'rowing-metab',
    sandboxLink: 'rowing',
    microCards: [
      {
        tag: '三大核心指標',
        title: '一篇 Q1 划船機論文的黃金指標三角',
        body: '把外顯運動姿態串連到「能量效率 × 傷害風險」，論文層次立刻拉高！',
        bullets: [
          '肌力時序：股四頭 → 臀大/豎脊 → 背闊/二頭（依 Drive 接力）。',
          '關節負荷：L4/L5 壓迫剪力、膝 PF/TF 壓迫、肩 GH 剪力。',
          '代謝分區：Pmet2 拆解下肢 vs 軀幹 vs 上肢能量佔比 (%)。'
        ]
      },
      {
        tag: '黃金研究變因',
        title: '划頻 × 阻力檔位 × 軀幹擺幅的權衡 (Trade-off)',
        body: '同樣維持 250 W 輸出，高划頻輕拉 vs 低划頻重拉結果完全不同！',
        bullets: [
          '低划頻重拉：L4/L5 峰值較高，偏重下肢與背部爆發力。',
          '高划頻輕拉：內部往返慣性功上升，全身 Pmet 可能反而更高！'
        ]
      },
      {
        tag: '實驗驗證攻略',
        title: '結合手把力規 + 表面肌電 + VO₂ 呼吸代謝儀',
        body: '對照 PMC9549202 坐姿測功研究框架，就能建出超扎實的多模態驗證！',
        bullets: [
          'EMG 驗證 4–6 條關鍵肌群（股直肌、股二頭、豎脊肌、背闊肌等）。',
          'VO₂ 驗證不同條件（如不同划頻或座墊傾角）的代謝相對變化趨勢。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：只報告「峰值力」卻忽略整個週期的「累積衝量與代謝功」',
      mistake: '看到低划頻每槳 L4/L5 峰值比較高就說一定比較傷腰，卻沒算高划頻每分鐘多了 35% 的重複壓迫次數與總代謝！',
      fix: '永遠同步報告「單槳峰值 (Peak)」、「時間積分累積負荷 (Impulse / Cumulative Load)」與「每瓦功對應代謝成本 (mMP / Mechanical Power)」！'
    },
    deepDive: {
      title: '進階細節：分區能量佔比 (Rel mMP) 與 Q1/Q2 延伸題目靈感',
      items: [
        {
          heading: '機械效率與分區相對佔比公式',
          text: '同時量化肌肉做功效率與各區承擔率，最能幫教練或輔具設計師判斷疲勞瓶頸所在。',
          formula: 'Rel_mMP_group = (∫ Pmet2_group dt) / (∫ Pmet_total dt) × 100%\nGross_Eff = P_ergometer_avg / Pmet_total_avg'
        },
        {
          heading: '高潛力 Q1/Q2 題目方向',
          text: '① 不同軀幹前傾/後仰擺幅對 L4/L5 累積負荷與 Pmet2 佔比之影響；② 動態滑座 (Dynamic) vs 固定滑座 (Static) 划船機的慣性耗能差異；③ 划船機座墊/腳踏板傾角人體工學最佳化！'
        }
      ]
    },
    flowSimulator: {
      title: '划船機「同功率 250 W」高低划頻權衡比較',
      description: '點按切換策略，看 AnyPyTools 掃描出來的高低划頻優劣勢。',
      nodes: [
        { id: 'set', icon: '🎛️', label: '固定 250 W' },
        { id: 'peak', icon: '⛰️', label: 'L4/L5 峰值' },
        { id: 'pmet', icon: '🔥', label: '慣性代謝 Pmet' },
        { id: 'opt', icon: '🏆', label: '最佳甜蜜點' }
      ],
      scenarios: [
        {
          name: '低划頻重拉（20 SPM）',
          steps: [
            { activeNode: 'set', badge: '20 SPM', text: '單槳必須輸出較高的平均拉力來維持 250 W。', payload: 'Peak Handle ≈ 620 N' },
            { activeNode: 'peak', badge: 'High Peak', text: 'L4/L5 瞬間壓迫與剪力衝高。', payload: 'L4/L5 Peak ≈ 3650 N' },
            { activeNode: 'pmet', badge: 'Efficient', text: '往復加速身體質量次數少，額外慣性耗能較低。', payload: 'Lower Internal Work' }
          ]
        },
        {
          name: '高划頻輕拉（34 SPM）',
          steps: [
            { activeNode: 'peak', badge: 'Lower Peak', text: '單槳峰值力下降，腰椎瞬間壓力稍微緩和。', payload: 'L4/L5 Peak ≈ 2950 N' },
            { activeNode: 'pmet', badge: 'Higher Cost', text: '每秒頻繁加速/煞車身體與滑座，代謝飆升！', payload: 'Pmet +14% (Higher Internal Work)' },
            { activeNode: 'opt', badge: 'Sweet Spot', text: '透過 AnyPyTools 找出「低傷害風險 × 低代謝」的最佳區間！', payload: 'Pareto Front: 24–28 SPM' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你投稿運動生物力學期刊，比較不同划頻在相同平均功率下的全身肌肉代謝與 L4/L5 負荷，審稿人問：「你們如何定義上肢、軀幹與下肢肌群的歸屬？多關節雙跨肌怎麼歸類？」',
      question: '哪一種方法學交代最無可挑剔？',
      options: [
        {
          label: '比照既有測功儀文獻（如 PMC9549202）以解剖止點 (Insertion) 明確列出三區包含的所有肌肉名稱表（放 Supplementary Table），並對照敏感度',
          isBest: true,
          consequence: '分類規則客觀透明且具文獻依據，完全消除隨意分組質疑！',
          explanation: '例如股直肌跨髖膝屬下肢，闊背肌止於肱骨歸上肢（並於附表完整列出）。'
        },
        {
          label: '回覆「我們憑感覺大概把靠近肚子的放軀幹」',
          isBest: false,
          consequence: '缺乏客觀可重現定義，審稿人立刻要求重算。',
          explanation: '任何群組彙整都必須給出明確肌肉清單。'
        },
        {
          label: '把跨關節肌同時算進兩區（重複計算，總和變成 130%）',
          isBest: false,
          consequence: '嚴重數學與物理錯誤，能源守恆都不成立！',
          explanation: '分區代謝總和必須嚴格等於全身 Pmet（100%）。'
        }
      ],
      methodsSnippet: 'To partition total muscular metabolic power (Pmet), all modeled muscle branches were mutually exclusively assigned via MetabolicMuscles2 (Pmet2) to lower-limb, trunk, or upper-limb groups based on anatomical insertion sites (Supplementary Table S2), ensuring regional contributions summed strictly to 100%.'
    },
    codePuzzle: {
      title: '用 Python 計算划船週期三區代謝佔比',
      language: 'python',
      prompt: '依序組裝將 Pmet2 時序積分並轉成百分比的程式碼：',
      blocks: [
        'import numpy as np',
        'e_tot = np.trapezoid(pmet_total, t)',
        'rel_leg = 100.0 * np.trapezoid(pmet_leg, t) / e_tot',
        'print(f"Lower-limb mMP share: {rel_leg:.1f}%")'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先匯入 numpy、積分總能量、計算下肢能量百分比，最後輸出結果。'
    },
    flashcards: [
      { en: 'Rel mMP (Regional Share)', zh: '分區代謝能量佔比', desc: '各區（下肢/軀幹/上肢）能量積分除以總能量，加總必等於 100%。' },
      { en: 'Internal Work', zh: '內部慣性做功', desc: '高划頻下往復加減速自身肢體所耗費的非推進能量，推高總 Pmet。' },
      { en: 'Peak vs Cumulative Load', zh: '單次峰值 vs 累積負荷', desc: '比較高低頻動作時須同步報告，避免只看單槳峰值誤判傷害風險。' }
    ],
    quiz: [
      {
        question: '在同樣 250 W 平均功率下，把划頻拉得非常高時，通常會觀察到？',
        options: ['單槳峰值力下降，但往復慣性耗能使總 Pmet 上升', '總 Pmet 變成負值', '腰椎負荷歸零'],
        answerIndex: 0,
        explanation: '身體品質往復加速頻率提高會增加內部功消耗。'
      },
      {
        question: '建立下肢/軀幹/上肢 Pmet2 分區時，哪個檢查絕對不可少？',
        options: ['每條肌束互斥歸類，確保三區總和 = 100% 總 Pmet', '把闊背肌同時算進兩區', '關閉所有腿部肌肉'],
        answerIndex: 0,
        explanation: '重複歸類或漏算會直接破壞能量守恆與結論可信度。'
      }
    ],
    localFiles: [
      'anyscript-demos/ClassExamples/AnyMetabModel.any',
      'anyscript-demos/ClassExamples/AnyMuscleModel3E_Metabolics',
      'AMMR/Application/Examples/CrossTrainer/CrossTrainer.main.any',
      'Documentation/'
    ],
    officialLinks: [
      { label: 'PMC9549202 分區代謝範本', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9549202/' },
      { label: '官方 Publications（1350+ 篇）', url: OFFICIAL_LINKS.publications }
    ]
  }
];
