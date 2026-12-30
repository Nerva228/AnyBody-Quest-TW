import { OFFICIAL_LINKS } from './curriculum-meta.js';

export const LESSONS_W1 = [
  {
    id: '01',
    world: 1,
    title: 'AMMR 3.0 全身模型地圖',
    subtitle: '跳過新手村廢話，直接拆解 Body / Application 分工與 BM_* 開關哲學',
    estimatedMinutes: 7,
    xpReward: 120,
    tags: ['AMMR 3.0', 'BM_* 巨集', 'BodyModel'],
    diagramType: 'ammr-map',
    microCards: [
      {
        tag: '核心分工',
        title: 'AMMR 只有兩大塊：人體零件庫 vs 應用場景',
        body: '改模型最怕亂動底層檔案。先分清這兩層，之後升級 AMS 8.x 才不會整包爆掉。',
        bullets: [
          'Body/AAUHuman：通用骨骼、關節與肌肉庫（盡量不要直接改這層）。',
          'Application/Examples：你的實驗腳本，透過 #include 叫用人體模型。'
        ]
      },
      {
        tag: '無痛客製',
        title: '用 BM_* 巨集開關人體部位，免手工刪骨頭',
        body: '在引入 HumanModel.any 之前宣告 #define，系統會自動重新組裝所需零件與自由度。',
        bullets: [
          '關掉不研究的細部手部或肌肉可大幅加速運算。',
          '要算代謝功耗 (Pmet) 時，先切換成 _MUSCLES_3E_HILL_。'
        ]
      },
      {
        tag: '從範例出發',
        title: '研究員起手式：選最接近的官方模板魔改',
        body: '不要從零手刻人體 300 條肌肉，直接複製對應 Application 出發效率最高。',
        bullets: [
          '站立搬運/外骨骼 → StandingModel 或 StandingLift。',
          '划船機/座姿作業 → SeatedHuman 搭配自訂滑座與外力。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：直接改 Body/AAUHuman 底層檔案',
      mistake: '為了讓膝蓋多一個自由度或調肌力，直接覆寫安裝目錄裡的 AMMR/Body 檔，結果所有其他範例全部連環報錯。',
      fix: '永遠把 AMMR 複製到獨立工作目錄，並優先透過 BM_* 參數與 Main.any 外部 #define / class_template 覆寫。'
    },
    deepDive: {
      title: '進階細節：AMMR 3.0 載入順序與論文重現性',
      items: [
        {
          heading: '#include 順序決定一切',
          text: 'AnyScript 前處理器 (Preprocessor) 依序讀取 #define，因此所有 BM_* 宣告必須寫在 #include "<ANYBODY_PATH_AMMR>/Body/AAUHuman/HumanModel.any" 之前，寫在後面不會生效。',
          formula: '#define BM_LEG_MUSCLES_BOTH _MUSCLES_3E_HILL_\n#include "<ANYBODY_PATH_AMMR>/libdef.any"\n#include "HumanModel.any"'
        },
        {
          heading: 'Q1 論文 Methods 必交代',
          text: '寫出 AMS 8.0.x、AMMR 3.0.x 版本號並引用官方 Zenodo DOI，附上完整 BM_* 設定表，能大幅提升審稿人對重現性的信任。'
        }
      ]
    },
    flowSimulator: {
      title: 'AMMR 3.0 模型載入與組裝流程',
      description: '逐步觀察 AnyBody 按下 Load (F7) 時，如何把 BM_* 開關轉成可運算的樹狀物件。',
      nodes: [
        { id: 'lib', icon: '📦', label: 'libdef.any' },
        { id: 'bm', icon: '🎛️', label: 'BM_* 設定' },
        { id: 'body', icon: '🦴', label: 'HumanModel' },
        { id: 'study', icon: '⚙️', label: 'AnyBodyStudy' }
      ],
      scenarios: [
        {
          name: '正確載入順序',
          steps: [
            { activeNode: 'lib', badge: 'Step 1', text: '載入 libdef.any 設定 ANYBODY_PATH_AMMR 與共用巨集路徑。', payload: '#path ANYBODY_PATH_AMMR "./AMMR"' },
            { activeNode: 'bm', badge: 'Step 2', text: '宣告肌肉型態、手部細節與軀幹設定。', payload: '#define BM_LEG_MUSCLES_BOTH _MUSCLES_3E_HILL_' },
            { activeNode: 'body', badge: 'Step 3', text: 'HumanModel 依 BM_* 條件載入對應骨骼與肌束。', payload: 'Main.HumanModel.BodyModel (Loaded OK)' },
            { activeNode: 'study', badge: 'Step 4', text: 'Study 只會求解被參考進 Model 的物件！', payload: 'AnyFolder &Model = .Model;' }
          ]
        },
        {
          name: '錯誤：BM_* 寫在後面',
          steps: [
            { activeNode: 'body', badge: 'Error', text: 'HumanModel 已先用預設 Simple 肌肉展開完成。', payload: 'BM_LEG_MUSCLES_BOTH = DEFAULT (SIMPLE)' },
            { activeNode: 'bm', badge: 'Ignored', text: '後補的 #define 不會回頭修改已生成的物件，Pmet 結果失真！', payload: 'Warning: Redefinition after inclusion has no effect.' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你投稿 Q2 人因期刊，Reviewer 質疑：「你們用了現成的 AMMR 模型，但沒說清楚哪些身體部位啟用了肌肉、用哪個版本，別人怎麼重現？」',
      question: '哪一種回覆與修改最能直接讓審稿人滿意？',
      options: [
        {
          label: '補充 AMS/AMMR 確切版本與 DOI，並用表格列出所有啟用的 BM_* 巨集開關與肌肉類型',
          isBest: true,
          consequence: '審稿人一眼確認模型組態透明且可完全重現，順利放行！',
          explanation: '頂刊要求 Computational Biomechanics 具備完整設定揭露，BM_* 清單是最精準的無歧義描述。'
        },
        {
          label: '只補一句「我們使用 AnyBody 預設全身模型」並附上截圖',
          isBest: false,
          consequence: '預設值會隨 AMMR 2.x/3.x 版本改變，審稿人會要求第二次大修。',
          explanation: '截圖無法確認肌肉是否為 Hill 模型或手部是否有自由度。'
        },
        {
          label: '把整套 AMMR 資料夾直接上傳到公開補充材料',
          isBest: false,
          consequence: '違反 AnyBody 商業授權條款 (SLA)，會有版權風險！',
          explanation: '正確做法是只公開自己的 Main/設定檔與 BM_* 列表，並引用 AMMR 官方版本。'
        }
      ],
      methodsSnippet: 'All musculoskeletal simulations were performed in the AnyBody Modeling System (v8.0, AnyBody Technology A/S, Denmark) using the AnyBody Managed Model Repository (AMMR v3.0). Body model configuration macros (BM_*) were explicitly defined prior to model inclusion (Supplementary Table S1).'
    },
    codePuzzle: {
      title: '組裝正確的 AMMR 3.0 入口順序',
      language: 'anyscript',
      prompt: '依序點選方塊，排出能正確套用 3E Hill 腿部肌肉且不報錯的 Main.any 開頭：',
      blocks: [
        '#include "Body/AAUHuman/HumanModel.any"',
        '#define BM_LEG_MUSCLES_BOTH _MUSCLES_3E_HILL_',
        '#include "<ANYBODY_PATH_AMMR>/libdef.any"',
        'Main = {'
      ],
      answerOrder: [2, 1, 3, 0],
      hint: '先設 libdef.any 路徑，再設 BM_* 巨集，進入 Main 才 include HumanModel.any。'
    },
    flashcards: [
      { en: 'AMMR (AnyBody Managed Model Repository)', zh: 'AnyBody 官方管理模型庫', desc: '分為 Body（通用人體模型）與 Application（應用範例）兩層。' },
      { en: 'BM_* Macro', zh: '人體模型組態巨集', desc: '以 #define 切換各部位肌肉類型、手部細節與軀幹設定。' },
      { en: 'AnyBodyStudy', zh: '分析研究容器', desc: '定義 Gravity、tStart/tEnd、nStep 與求解器；僅求解內部參考物件。' }
    ],
    quiz: [
      {
        question: '要讓 #define BM_LEG_MUSCLES_BOTH 真正生效，必須放在哪個位置？',
        options: ['HumanModel.any 之後', 'HumanModel.any 之前', 'AnyBodyStudy 裡面'],
        answerIndex: 1,
        explanation: '前處理器依序讀取，巨集必須在 include 人體模型前宣告。'
      },
      {
        question: '為了論文重現性與版權合規，補充材料應該放什麼？',
        options: ['整包複製的商業 AMMR', '自己的設定腳本與 BM_* 清單 + 官方版本/DOI', '只有一張 Model View 截圖'],
        answerIndex: 1,
        explanation: '只分享原創配置檔並引用官方 AMMR 版本與 DOI 最合規且專業。'
      }
    ],
    localFiles: [
      'AMMR/Application/Examples/StandingModel/StandingModel.Main.any',
      'AMMR/Application/Examples/SeatedHuman/SeatedHuman.main.any',
      'AMMR/Body/AAUHuman/bm-parameters.toml',
      'Documentation/'
    ],
    officialLinks: [
      { label: 'AMMR 3.0 官方文件', url: OFFICIAL_LINKS.ammrDocs },
      { label: 'AnyScript Tutorials', url: OFFICIAL_LINKS.tutorials },
      { label: 'Forum 搜尋 BM_*', url: `${OFFICIAL_LINKS.forum}search?q=BM_LEG_MUSCLES` }
    ]
  },
  {
    id: '02',
    world: 1,
    title: '骨頭、解剖座標系與 Wrapping',
    subtitle: '搞懂 AnySeg 剛體慣量、AnyDrawSurf (.anysurf/.stl)、ISB 座標與肌肉包覆幾何',
    estimatedMinutes: 8,
    xpReward: 140,
    tags: ['AnySeg', 'AnyRefNode', 'ISB 座標', 'Wrapping'],
    diagramType: 'bones-isb',
    microCards: [
      {
        tag: '骨頭本質',
        title: 'AnySeg 是物理剛體，.stl 網格只是外衣',
        body: '剛體動力學只認 Mass 與 Jii（轉動慣量），把骨頭網格換超精細不會改變逆動力學結果。',
        bullets: [
          'AnySeg 存放質量、質心位置 r0 與 3×3 慣量矩陣。',
          'AnyDrawSurf 載入 .anysurf / .stl 僅供視覺化與 FDK 接觸。'
        ]
      },
      {
        tag: '解剖基準',
        title: 'AnyRefNode = 骨頭上的局部座標釘子',
        body: '所有肌肉起止點、Marker 貼點與關節中心，都掛在相對於骨頭座標的 AnyRefNode 上。',
        bullets: [
          'sRel 控制相對骨頭原點的 3D 位置（公尺）。',
          'ARel 控制局部座標旋轉矩陣（對齊 ISB 解剖軸）。'
        ]
      },
      {
        tag: '肌肉路徑',
        title: 'Wrapping Surface 防止肌肉穿骨頭',
        body: '沒有包覆曲面時，肌肉會直線穿過關節中心，造成力臂 (Moment Arm) 嚴重低估或歸零！',
        bullets: [
          '常用圓柱 (AnySurfCylinder) 或橢球包覆骨突。',
          '透過 AnyMuscleViaPoint 與 AnyKinSPLine 貼合骨骼滑動。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：忽略 .stl 單位（mm vs m）與座標原點',
      mistake: '從 SOLIDWORKS 或 CT 匯入骨頭/外骨骼 CAD (.stl) 時忘了縮放 0.001，導致零件放大 1000 倍，質心與慣量完全炸掉。',
      fix: '在 AnyDrawSurf 使用 ScaleXYZ = {0.001, 0.001, 0.001};，並用 Cad/MeshLab 確認 Mass、CoM 與 Jii 以 SI 單位（kg, m, kg·m²）填入。'
    },
    deepDive: {
      title: '進階細節：ISB 解剖座標系與 Wrapping 幾何敏感度',
      items: [
        {
          heading: 'AMMR 與 ISB 座標約定差異',
          text: 'AnyBody 全域座標預設為 Y 軸向上 (Y-up, Gravity = {0, -9.81, 0})，X 向前，Z 向右；而許多 MoCap 實驗室（Vicon/Qualisys）與部分 ISB 定義使用 Z-up，匯入時必須做旋轉對齊。',
          formula: 'Global_AnyBody: +X Anterior, +Y Superior (Up), +Z Right\nGravity = {0.0, -9.81, 0.0};'
        },
        {
          heading: 'Q1 骨科/肩臂論文加分點',
          text: '肩部與股骨頭的 Wrapping 半徑會直接影響肌肉力臂與 GH 壓迫/剪力比例。若做病患專屬骨骼 (Morphing)，記得連帶驗證 Wrapping Surface 是否同步縮放且無穿模。'
        }
      ]
    },
    flowSimulator: {
      title: '骨頭剛體從 CAD/解剖資料到力臂的建立鏈',
      description: '看 AnyBody 如何將骨頭幾何、節點座標與肌肉包覆整合成力矩臂。',
      nodes: [
        { id: 'seg', icon: '🦴', label: 'AnySeg 剛體' },
        { id: 'node', icon: '📍', label: 'AnyRefNode' },
        { id: 'wrap', icon: '🧲', label: 'Wrapping 曲面' },
        { id: 'arm', icon: '📐', label: '力臂 Moment Arm' }
      ],
      scenarios: [
        {
          name: '正常肌肉包覆',
          steps: [
            { activeNode: 'seg', badge: 'Step 1', text: '建立剛體質量 Mass 與慣量 Jii（物理本體）。', payload: 'Mass = 3.2; Jii = {0.02, 0.005, 0.02};' },
            { activeNode: 'node', badge: 'Step 2', text: '在骨突處放置 sRel/ARel 對齊 ISB 解剖軸。', payload: 'AnyRefNode GHCenter = { sRel = {0.0, 0.0, 0.0}; };' },
            { activeNode: 'wrap', badge: 'Step 3', text: '設定肱骨頭球面/圓柱包覆，限制三角肌路徑。', payload: 'AnySurfCylinder WrapCyl = { Radius = 0.028; };' },
            { activeNode: 'arm', badge: 'Step 4', text: '肌束繞過曲面產生真實生理力臂與正確 GH 穩定分力！', payload: 'MomentArm ≈ 0.032 m (Physiological)' }
          ]
        },
        {
          name: '錯誤：缺少 Wrapping',
          steps: [
            { activeNode: 'node', badge: 'Shortcut', text: '起止點直接連成一條直線，穿過骨頭關節中心。', payload: 'PathType = StraightLine (No Wrapping)' },
            { activeNode: 'arm', badge: 'Error', text: '力臂劇烈縮短甚至反號，迫使肌肉輸出 3 倍假性力量！', payload: 'MomentArm ≈ 0.004 m → Overload!' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你建立了一個客製化前臂復健輔具模型，審稿人問：「你們更換了精細的 3D 骨頭 STL 檔，是否代表慣量參數也已個人化？另如何避免肌肉穿過關節？」',
      question: '最精確的生物力學回應是什麼？',
      options: [
        {
          label: '說明 STL 僅作視覺化/接觸邊界，Mass/Jii 由實測或縮放法則獨立定義；肌肉路徑則透過 AnyKinSPLine 與 Wrapping 曲面約束防止穿骨',
          isBest: true,
          consequence: '清楚區分「幾何視覺」與「動力學參數」，專業度滿分！',
          explanation: '這能避免審稿人以為你把顯示網格跟剛體慣量搞混。'
        },
        {
          label: '回覆「只要載入高精度 STL，AnyBody 會自動根據體積重算肌肉力臂與骨頭慣量」',
          isBest: false,
          consequence: '錯誤陳述！AnyDrawSurf 不會自動更新 Mass/Jii，審稿人會直接質疑基本功。',
          explanation: '剛體質量屬性必須顯式定義或經由 Scaling 法則計算。'
        },
        {
          label: '回答「逆動力學不會受到骨頭位置與肌肉路徑影響」',
          isBest: false,
          consequence: '肌肉力臂完全依賴起止點與包覆幾何，會被立刻退稿。',
          explanation: '雖然淨關節力矩來自逆動力學，但個別肌力分配高度依賴力臂。'
        }
      ],
      methodsSnippet: 'Segment inertial properties (mass, center of mass, and principal moments of inertia) were scaled according to the subject anthropometrics independently of visualization meshes (AnyDrawSurf). Anatomical reference frames followed ISB recommendations, and cylindrical/ellipsoidal wrapping surfaces prevented non-physiological muscle penetration.'
    },
    codePuzzle: {
      title: '建立骨頭剛體與局部 ISB 節點',
      language: 'anyscript',
      prompt: '依序組裝一個帶質量與遠端關節節點的 AnySeg：',
      blocks: [
        'AnySeg Forearm = {',
        '  Mass = 1.4; Jii = {0.01, 0.002, 0.01};',
        '  AnyRefNode Wrist = { sRel = {0.25, 0, 0}; };',
        '};'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先開 AnySeg 宣告，再填物理屬性 Mass/Jii，加上局部節點 Wrist，最後閉合大括號。'
    },
    flashcards: [
      { en: 'AnySeg', zh: '剛體骨節物件', desc: '承載質量 (Mass)、質心、慣量矩陣 (Jii) 與空間姿態 r/Axes。' },
      { en: 'AnyRefNode (sRel / ARel)', zh: '局部參考節點', desc: '附著於骨節上的座標點；sRel 表相對位置，ARel 表相對旋轉矩陣。' },
      { en: 'Wrapping Surface', zh: '肌肉包覆曲面', desc: '模擬骨突與軟組織阻擋，防止肌肉直線穿骨並維持正確力臂。' }
    ],
    quiz: [
      {
        question: '在 AnyBody 中，把 AnyDrawSurf 的 .stl 換成更精細的網格會發生什麼事？',
        options: ['自動重算 Jii 與 Mass', '只提升視覺化細節（除非同時用於 FDK 接觸）', '自動修正肌肉穿骨'],
        answerIndex: 1,
        explanation: 'AnyDrawSurf 主要負責顯示；慣量與 Wrapping 需獨立定義。'
      },
      {
        question: 'AnyBody 全域座標系預設重力方向是？',
        options: ['{0, 0, -9.81} (Z-up)', '{0, -9.81, 0} (Y-up)', '{-9.81, 0, 0} (X-up)'],
        answerIndex: 1,
        explanation: 'AMMR 預設全域 Y 軸朝上，與常見實驗室 Z-up 系統匯入時需對齊。'
      }
    ],
    localFiles: [
      'AMMR/Body/AAUHuman/Arm/Seg.any',
      'AMMR/Body/AAUHuman/LegTLEM2.1/Seg.any',
      'anyscript-demos/ClassExamples/AnySeg.any',
      'anyscript-demos/ClassExamples/AnySurfCylinderFit'
    ],
    officialLinks: [
      { label: 'AnyScript Tutorials', url: OFFICIAL_LINKS.tutorials },
      { label: 'Forum 搜尋 Wrapping', url: `${OFFICIAL_LINKS.forum}search?q=wrapping+surface+moment+arm` }
    ]
  },
  {
    id: '03',
    world: 1,
    title: '旋轉矩陣、歐拉角順序與萬向節鎖',
    subtitle: '徹底搞懂 XYZ vs ZXY vs YXY、RotAxesAngles 與 RotVector，不再被 Gimbal Lock 陰到',
    estimatedMinutes: 9,
    xpReward: 160,
    tags: ['RotAxesAngles', 'XYZ/ZXY/YXY', 'Gimbal Lock', 'RotMat'],
    diagramType: 'euler-gimbal',
    sandboxLink: 'rotation-driver',
    microCards: [
      {
        tag: '順序決定姿態',
        title: '3D 旋轉不可交換：R(X)·R(Y)·R(Z) ≠ R(Z)·R(X)·R(Y)',
        body: '同樣給定 (30°, 60°, 45°)，只要旋轉軸順序不同，骨頭在空間中的最終朝向完全不一樣！',
        bullets: [
          'XYZ / ZXY（Cardan 角）：常用於下肢、腰椎屈伸/側彎/旋轉。',
          'YXY（Euler 角）：ISB 推薦用於肩盂肱 (GH) 大角度活動。'
        ]
      },
      {
        tag: '奇異點危機',
        title: '萬向節鎖 (Gimbal Lock) 會吃掉一個自由度',
        body: '當第二軸旋轉到極限時，第一軸與第三軸完全重合，解角會瞬間暴衝震盪！',
        bullets: [
          'Cardan (XYZ / ZXY)：第二軸接近 ±90° 時發生鎖死。',
          'Euler (YXY)：第二軸接近 0° 或 180°（垂手立正）時奇異。'
        ]
      },
      {
        tag: '黃金備案',
        title: 'RotVector 與旋轉矩陣 ARel 沒有奇異點',
        body: '在需要連續大角度驅動（例如手臂繞圈、划船手腕）時，改用 RotVector 或直接給 RotMat 最穩。',
        bullets: [
          'RotAxesAngles：直覺好讀，但要避開奇異角度區。',
          'RotVector：無萬向節鎖，適合內部計算與大角度姿態控制。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：直接把論文表格的 ZXY 角度硬塞進 XYZ 的 AnyKinRotational',
      mistake: '讀取 Vicon/OpenSim 輸出的 ZXY 角度，卻沒修改 Axis1/Axis2/Axis3，造成骨盆傾角和內外旋整個對調錯亂！',
      fix: '寫 AnyKinRotational 時永遠明確指定 Type = RotAxesAngles 與對應 Axis1/Axis2/Axis3，並用「力學沙盒 → 旋轉順序」先比對。'
    },
    deepDive: {
      title: '進階細節：旋轉矩陣公式、奇異條件與 ISB 肩關節標準',
      items: [
        {
          heading: 'Intrinsic (動軸) 連乘數學',
          text: 'AnyBody 的 RotAxesAngles 採用局部動軸連乘（右乘矩陣）。同一組 (α, β, γ)，XYZ 與 ZXY 的矩陣元素截然不同，直接影響骨頭座標朝向與肌肉力臂。',
          formula: 'R_XYZ = Rx(α) · Ry(β) · Rz(γ)   // Lock at β = ±90°\nR_ZXY = Rz(α) · Rx(β) · Ry(γ)   // Lock at β = ±90°\nR_YXY = Ry(α) · Rx(β) · Ry(γ)   // Lock at β = 0°, 180°'
        },
        {
          heading: '為何肩關節 (GH) YXY 在手臂下垂會鎖死？',
          text: '當手臂貼著身體 (elevation β = 0°) 時，抬升平面角 α 與內外旋角 γ 繞著同一條 Y 軸旋轉，導致兩個角度有無限多組解。做復健舉手實驗時需將 0° 附近列為解讀注意區或切換 ZXY/RotVector。'
        }
      ]
    },
    flowSimulator: {
      title: 'AnyKinRotational 姿態轉換與奇異檢查流程',
      description: '點按步驟比較「正常範圍 Cardan」與「踩到 Gimbal Lock」的差異。',
      nodes: [
        { id: 'ref', icon: '📐', label: 'RefFrame1/2' },
        { id: 'seq', icon: '🔁', label: 'Axis 順序' },
        { id: 'mat', icon: '🧮', label: 'ARel / RotMat' },
        { id: 'chk', icon: '🛡️', label: '奇異度檢查' }
      ],
      scenarios: [
        {
          name: '正常區（安全 ZXY）',
          steps: [
            { activeNode: 'ref', badge: 'Step 1', text: '比較骨盆與股骨的相對方向（Parent → Child）。', payload: 'RefFrame1 = &Pelvis; RefFrame2 = &Thigh;' },
            { activeNode: 'seq', badge: 'Step 2', text: '明確指定 Axis1=z, Axis2=x, Axis3=y（屈伸→外展→旋轉）。', payload: 'Type = RotAxesAngles; Axis1=z; Axis2=x; Axis3=y;' },
            { activeNode: 'mat', badge: 'Step 3', text: '合成唯一對應的 3×3 正交旋轉矩陣 R。', payload: 'det(R) = +1.000, R^T · R = I' },
            { activeNode: 'chk', badge: 'OK', text: '第二軸 β = 18° 遠離 ±90°，數值穩定收斂！', payload: 'Gimbal Margin = 72° (SAFE)' }
          ]
        },
        {
          name: '踩雷（XYZ β = 90°）',
          steps: [
            { activeNode: 'seq', badge: 'Setup', text: '選用 XYZ 順序但第二軸旋轉達到 β = 90°。', payload: 'Angles = {30°, 90°, 45°}' },
            { activeNode: 'chk', badge: 'LOCK!', text: 'X 軸與 Z 軸共線，只能決定 α+γ，角速度求解劇烈震盪！', payload: 'Gimbal Lock Detected! Rank drops 3 → 2' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你在肩臂復健論文中回報了肩盂肱關節 (GH) 舉手角度，審稿人指出：「手臂自然垂下接近 0° 時，你的 YXY 歐拉角曲線出現劇烈跳動，請解釋原因並修正！」',
      question: '哪一種回答最切中生物力學要害？',
      options: [
        {
          label: '承認 YXY 在 elevation ≈ 0° 處發生萬向節鎖奇異點；改報告 0°–15° 區段以外的穩定解，或改用 RotVector / 第二組 Cardan 順序交叉驗證',
          isBest: true,
          consequence: '完全展現對運動學奇異點的掌握，審稿人立刻點頭！',
          explanation: 'YXY 確實是 ISB 標準，但垂手 0° 是其天然奇異點，明確處理才是頂刊水準。'
        },
        {
          label: '直接對跳動訊號套用 1 Hz 超強低通濾波器把尖峰抹平',
          isBest: false,
          consequence: '這是資料扭曲！會嚴重破壞真實運動時序與峰值。',
          explanation: '座標奇異點必須從旋轉表示法解決，不能硬靠濾波掩蓋。'
        },
        {
          label: '說「AnyBody 的關節角度是亂數初始化所以會跳動」',
          isBest: false,
          consequence: '暴露對旋轉表示法的誤解，容易被判定方法不可信。',
          explanation: 'AnyBody 完全依賴嚴謹的矩陣代數計算。'
        }
      ],
      methodsSnippet: 'Joint rotational kinematics were defined following ISB conventions (AnyKinRotational, Type = RotAxesAngles). To avoid gimbal lock singularities inherent to the YXY Euler sequence near neutral humeral elevation (β ≈ 0°), elevation angles below 15° were excluded from rotational decomposition and cross-checked using axis-angle rotation vectors (RotVector).'
    },
    codePuzzle: {
      title: '宣告正確順序的 AnyKinRotational',
      language: 'anyscript',
      prompt: '依序排出用於下肢屈伸優先 (Z-X-Y) 的旋轉量測物件：',
      blocks: [
        'AnyKinRotational KneeRot = {',
        '  Type = RotAxesAngles;',
        '  Axis1 = z; Axis2 = x; Axis3 = y;',
        '  AnyRefFrame &Ref1 = .Thigh; AnyRefFrame &Ref2 = .Shank; };'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先開物件宣告、指定 RotAxesAngles、寫定 Axis1–3 順序，最後綁定兩根骨節參考框。'
    },
    flashcards: [
      { en: 'RotAxesAngles', zh: '歐拉/卡登旋轉角', desc: '依 Axis1→Axis2→Axis3 動軸順序分解 3D 旋轉，最貼近臨床角度但有奇異點。' },
      { en: 'Gimbal Lock', zh: '萬向節鎖', desc: 'Cardan (±90°) 或 Euler (0°/180°) 第二軸造成兩軸重合、失去 1 自由度。' },
      { en: 'RotVector', zh: '旋轉向量 (Axis-Angle)', desc: '無萬向節鎖奇異點，適合大範圍連續姿態插值與內部計算。' },
      { en: 'RotMat / ARel', zh: '3×3 正交旋轉矩陣', desc: '完整無歧義的 3D 朝向表示，滿足 RᵀR = I 且 det(R) = +1。' }
    ],
    quiz: [
      {
        question: '在 ZXY Cardan 順序中，第二軸 X 轉到幾度會發生 Gimbal Lock？',
        options: ['0°', '±90°', '180°'],
        answerIndex: 1,
        explanation: 'Cardan 角（三軸不同）的奇異點發生在第二軸 ±90°。'
      },
      {
        question: 'ISB 推薦的肩關節 YXY Euler 順序，在哪個位置容易出現角度跳動？',
        options: ['手臂垂下 (β ≈ 0°) 與高舉垂直 (β ≈ 180°)', '手臂水平外展 90°', '手肘彎曲 90°'],
        answerIndex: 0,
        explanation: 'Euler 角（首尾軸同名，如 YXY）奇異點位於 0° 與 180°。'
      }
    ],
    localFiles: [
      'anyscript-demos/ClassExamples/AnyKinRotational.any',
      'AMMR/Body/AAUHuman/Arm/Interface.any',
      'AMMR/Body/AAUHuman/LegTLEM2.1/Interface.any'
    ],
    officialLinks: [
      { label: 'AnyScript Tutorials', url: OFFICIAL_LINKS.tutorials },
      { label: 'Forum 搜尋 RotAxesAngles', url: `${OFFICIAL_LINKS.forum}search?q=RotAxesAngles+gimbal+lock` }
    ]
  },
  {
    id: '04',
    world: 1,
    title: '6 大關節類型與全系列驅動形式',
    subtitle: '徹底掌握 Revolute/Spherical/Cylindrical、4 大驅動波形、Soft 約束與 Reaction.Type 陷阱',
    estimatedMinutes: 10,
    xpReward: 170,
    tags: ['AnyJoint', 'Driver 波形', 'CType Soft', 'Reaction.Type'],
    diagramType: 'joints-drivers',
    sandboxLink: 'rotation-driver',
    microCards: [
      {
        tag: '6 大關節 DOF',
        title: '關節＝拿掉幾個自由度（剩餘 DOF = 6 − 約束數）',
        body: '剛體在空間有 6 個 DOF，每加一個關節就寫入對應數量的運動約束。',
        bullets: [
          'Spherical (3 DOF)｜Universal (2 DOF)｜Revolute (1 DOF)。',
          'Cylindrical (2 DOF)｜Prismatic (1 DOF，划船滑座!)｜StdJoint (0 DOF)。'
        ]
      },
      {
        tag: '4 大驅動形式',
        title: '依動作來源選 Driver，別只會用 Simple',
        body: '從等速測試到實測划船週期波形，AnyBody 提供完整的驅動家族。',
        bullets: [
          'Simple（等速直線）｜InterPol（B-Spline/線性實測表）｜Fourier（週期划船/騎車）。',
          'Polynomial（多項式平滑軌跡）＋ CType = {Soft}（超定最佳化追蹤）。'
        ]
      },
      {
        tag: '頭號致命陷阱',
        title: 'Reaction.Type = {On} = 偷偷裝了一顆無限大馬達',
        body: '許多新手忘了關掉 Driver 預設反作用力，結果肌肉全躺平出力為 0！',
        bullets: [
          '人體主動關節驅動：一律寫 Reaction.Type = {Off};。',
          '外骨格電機 / 划船機滑座軌道支撐：才在對應軸設 On。'
        ]
      }
    ],
    pitfallCard: {
      title: '頭號陷阱：忘了把 Driver 的 Reaction.Type 設成 {Off}',
      mistake: '自己寫了 AnyKinEqSimpleDriver 驅動膝蓋或腰椎屈伸，卻留著預設 Reaction.Type = {On}，導致關節被「上帝之手」直接轉動，肌肉力完全歸零！',
      fix: '立即養成肌肉記憶：凡是人體自主產生的動作驅動，結尾必加 Reaction.Type = {Off};，並在模擬後檢查 MaxMuscleActivity 是否合理非零。'
    },
    deepDive: {
      title: '進階細節：Hard vs Soft 超定約束與划船週期 Fourier 擬合',
      items: [
        {
          heading: 'CType = {Hard} vs {Soft}',
          text: 'Hard 要求誤差嚴格為 0（方程式數必須等於 DOF）；Soft 改用加權最小平方法 (Weighted Least Squares) 最小化殘差，是 MoCap 追蹤與閉鏈姿態微調救星。',
          formula: 'AnyKinEqInterPolDriver RowingHandle = {\n  Type = Bspline;\n  T = {...}; Data = {{...}};\n  CType = {Soft}; // 允許微調誤差不卡死\n  Reaction.Type = {Off};\n};'
        },
        {
          heading: 'Prismatic Joint 做划船機滑座的正確姿勢',
          text: '滑座前後滑動自由度 = 1（Prismatic），垂直支撐力與左右防傾翻力矩要留著 (On)，但沿滑軌方向的摩擦力與驅動必須受限於實際軌道阻力，不可隨便給無限反力。'
        }
      ]
    },
    flowSimulator: {
      title: '自由度 (DOF) 平衡與 Reaction.Type 檢驗流程',
      description: '切換情境，親眼看看 Reaction.Type 開與關對肌肉力量的決定性影響。',
      nodes: [
        { id: 'jnt', icon: '🔩', label: '關節約束' },
        { id: 'drv', icon: '📈', label: 'Driver 波形' },
        { id: 'rct', icon: '⚡', label: 'Reaction.Type' },
        { id: 'mus', icon: '💪', label: '肌肉力量輸出' }
      ],
      scenarios: [
        {
          name: '正確：Reaction.Type = {Off}',
          steps: [
            { activeNode: 'jnt', badge: 'DOF 1', text: 'Revolute 關節保留 1 個旋轉自由度（手肘彎曲）。', payload: 'Constraints = 5, Free DOF = 1' },
            { activeNode: 'drv', badge: 'Drive', text: 'Fourier Driver 給出平滑週期屈伸角度。', payload: 'AnyKinEqFourierDriver (A, B coeffs)' },
            { activeNode: 'rct', badge: 'Off', text: '關閉 Driver 的虛擬反作用力矩，不作弊！', payload: 'Reaction.Type = {Off};' },
            { activeNode: 'mus', badge: 'Real!', text: '二頭肌被迫收縮抵抗啞鈴力矩，得出真實肌力！', payload: 'BicepsForce = 248 N' }
          ]
        },
        {
          name: '作弊陷阱：Reaction.Type = {On}',
          steps: [
            { activeNode: 'rct', badge: 'TRAP!', text: 'Driver 預設保留無限大內建反作用力矩。', payload: 'Reaction.Type = {On}; // 上帝之手!' },
            { activeNode: 'mus', badge: '0 N!', text: '肌肉最佳化發現不用出力也能平衡，肌力直接變 0！', payload: 'BicepsForce = 0.0 N (INVALID)' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你分析划船機拉槳動作，卻發現腰背肌與股四頭肌合力極低。審稿人打開你的程式碼片段，立刻圈出某一行 AnyKinEqInterPolDriver 問：「請問這個 Driver 的 Reaction.Type 是什麼？」',
      question: '應該怎麼修正並寫進回覆信？',
      options: [
        {
          label: '將人體主動驅動軸一律設為 Reaction.Type = {Off}，重跑所有試驗並確認肌肉受力與外力做功一致',
          isBest: true,
          consequence: '這正是抓出「上帝之手」最關鍵的標準修正，重跑後肌力曲線立刻合理！',
          explanation: '只有在真實機械馬達、座椅支撐或地面反力接觸軸才允許非零 Reaction。'
        },
        {
          label: '保留 On，但手動把肌肉力量乘上 2 倍做補償',
          isBest: false,
          consequence: '完全違反牛頓力學平衡，立刻遭到拒絕。',
          explanation: '絕不能靠任意縮放係數掩蓋錯誤的邊界條件。'
        },
        {
          label: '把 Driver 改用 Polynomial 就會自動計算肌肉力',
          isBest: false,
          consequence: '驅動波形種類不改變 Reaction.Type 預設值。',
          explanation: '所有 AnyKinEq*Driver 都必須檢查 Reaction.Type。'
        }
      ],
      methodsSnippet: 'All kinematic drivers governing voluntary human degrees of freedom were configured with Reaction.Type = {Off} to ensure joint moments were strictly balanced by muscle forces rather than artificial driver torques. Over-determined closed-chain tracking constraints utilized soft kinematic weighting (CType = {Soft}).'
    },
    codePuzzle: {
      title: '寫出無「上帝之手」的 B-Spline 插值驅動',
      language: 'anyscript',
      prompt: '組裝一個讀取時間序列角度並關閉虛擬反作用力的 AnyKinEqInterPolDriver：',
      blocks: [
        'AnyKinEqInterPolDriver ElbowDrv = {',
        '  Type = Bspline; T = .Time; Data = .Angles;',
        '  Reaction.Type = {Off};',
        '  AnyKinMeasure &m = .ElbowFlexion; };'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先開物件宣告、設定插值資料與類型、關閉 Reaction.Type，再連結關節量測器。'
    },
    flashcards: [
      { en: 'Prismatic Joint', zh: '滑動關節 (1 DOF)', desc: '只允許沿單一軸線平移；適合模擬划船機滑座或氣壓推桿。' },
      { en: 'AnyKinEqFourierDriver', zh: '傅立葉週期驅動', desc: '用 sin/cos 級數描述平滑週期動作（如划船、踩踏、步態）。' },
      { en: 'CType = {Soft}', zh: '軟約束超定追蹤', desc: '容許加權最小平方誤差，避免閉鏈或 MoCap 模型因小誤差直接卡死。' },
      { en: 'Reaction.Type = {Off}', zh: '關閉驅動虛擬反力', desc: '逼迫肌肉親自扛起關節力矩，避免「上帝之手」讓肌力歸零。' }
    ],
    quiz: [
      {
        question: '一個剛體若用 Revolute Joint 連接地面，還剩幾個自由度？',
        options: ['1 DOF', '3 DOF', '5 DOF'],
        answerIndex: 0,
        explanation: 'Revolute 限制 3 個平移與 2 個旋轉，僅保留 1 個繞軸旋轉 DOF。'
      },
      {
        question: '為什麼划船機研究常用 AnyKinEqInterPolDriver 或 FourierDriver？',
        options: ['自動打開授權', '可平滑描述連續週期軌跡並避免加速度尖峰', '不需要設定骨頭質量'],
        answerIndex: 1,
        explanation: '平滑插值或傅立葉級數能提供連續二階微分（加速度），避免逆動力學假性尖峰。'
      }
    ],
    localFiles: [
      'anyscript-demos/Demo.Drivers.any',
      'anyscript-demos/Demo.SliderCrank2D.any',
      'anyscript-demos/Demo.SliderCrank3D.any',
      'anyscript-demos/ClassExamples/AnyKinMeasureOrgAndAnyKinEq.any'
    ],
    officialLinks: [
      { label: 'Mechanical Elements 教材', url: 'https://anyscript.org/tutorials/The_mechanical_elements/index.html' },
      { label: 'Forum 搜尋 Reaction.Type', url: `${OFFICIAL_LINKS.forum}search?q=Reaction.Type+Off+driver` }
    ]
  },
  {
    id: '05',
    world: 1,
    title: '人機接觸與外力建模',
    subtitle: '掌握 AnyForce3D、AnyReacForce 與單向摩擦神器 AnyGeneralMuscle',
    estimatedMinutes: 7,
    xpReward: 130,
    tags: ['AnyForce3D', 'AnyGeneralMuscle', '人機介面'],
    diagramType: 'contact-force',
    microCards: [
      {
        tag: '已知外力',
        title: 'AnyForce3D vs AnyMoment3D',
        body: '已知手把拉力、啞鈴重量或風阻時，直接掛在對應 AnyRefNode 上施加力向量。',
        bullets: [
          '務必確認 LocalFrame 選項：施力方向跟著骨頭轉還是跟著實驗室走。',
          '牛頓第三定律：人拉機器，別忘了給機器反向作用力（或只建人）。'
        ]
      },
      {
        tag: '接觸神器',
        title: 'AnyGeneralMuscle 模擬「只能推、不能黏」',
        body: '普通 AnyReacForce 既能推又能拉（像把屁股黏在椅墊上！），改用單向虛擬肌肉最真實。',
        bullets: [
          '把虛擬肌肉強度設為極大值，讓最佳化自動決定何時出力推擠。',
          '廣泛用於椅墊、划船滑座、外骨骼束帶與腳踏接觸。'
        ]
      },
      {
        tag: '摩擦約束',
        title: '正向力 + 切向摩擦錐 (Friction Cone)',
        body: '切向力不得超過 μ × N，否則腳會在踏板滑動、外骨骼束帶會移位。',
        bullets: [
          'AMMR 內建 ContactElement 範例即以此原理建構。',
          '外骨骼設計必查綁帶剪力（切向滑移＝皮膚壓瘡風險）。'
        ]
      }
    ],
    pitfallCard: {
      title: '常見踩坑：坐墊與划船滑座用雙向 AnyReacForce',
      mistake: '在骨盆與滑座間放了雙向反作用力，結果拉槳用力後仰時，滑座竟然「吸住」屁股往下拉，低估了核心肌群的穩定負擔！',
      fix: '支撐接觸面一律改用單向推力（AnyGeneralMuscle 或 AMMR ConditionalContact），只允許法向推擠與合理摩擦。'
    },
    deepDive: {
      title: '進階細節：外骨骼綁帶介面 6 自由度力傳遞',
      items: [
        {
          heading: '人機協作的寄生力 (Parasitic Force)',
          text: '如果外骨骼轉軸與人體關節中心沒對齊，硬綁約束會產生額外的剪力抵消輔助效益。在 AnyBody 中放上 AnyGeneralMuscle 配彈性襯墊剛度，就能定量評估錯位帶來的負擔。'
        },
        {
          heading: 'F_global vs F_local 單位檢查',
          text: 'AnyForce3D 預設座標系是 Global，若你要沿著划船鏈條角度施力，建議在 Handle 上建局部座標並使用 Flocal，避免隨姿態改變方向出錯。'
        }
      ]
    },
    flowSimulator: {
      title: '划船滑座 / 外骨骼單向接觸力求解流程',
      description: '比較雙向剛性黏著與單向 AnyGeneralMuscle 的物理差異。',
      nodes: [
        { id: 'gap', icon: '📏', label: '接觸距離' },
        { id: 'dir', icon: '⬆️', label: '法向推力' },
        { id: 'fric', icon: '↔️', label: '摩擦剪力' },
        { id: 'res', icon: '✅', label: '平衡驗證' }
      ],
      scenarios: [
        {
          name: '正確：單向推力 + 摩擦',
          steps: [
            { activeNode: 'gap', badge: 'Check', text: '偵測骨盆底節點進入滑座接觸範圍。', payload: 'ContactActive = 1 (dist < threshold)' },
            { activeNode: 'dir', badge: 'Push Only', text: 'AnyGeneralMuscle 只能輸出 ≥ 0 的正向推力。', payload: 'Fn = +620 N (>= 0)' },
            { activeNode: 'fric', badge: 'Cone', text: '切向力受限於 μ·Fn，防止無限黏著。', payload: '|Ft| <= μ * 620 N' },
            { activeNode: 'res', badge: 'OK', text: '骨盆負荷與核心穩定肌出力完全符合真實物理。', payload: 'Valid Physical Contact' }
          ]
        },
        {
          name: '錯誤：雙向黏著',
          steps: [
            { activeNode: 'dir', badge: 'PULL!', text: '高速後仰時滑座竟然產生 -180 N 的拉力吸住骨盆。', payload: 'Fn = -180 N (Non-physical suction!)' },
            { activeNode: 'res', badge: 'Biased', text: '腹肌與髂腰肌力量被嚴重低估，論文結論失真。', payload: 'Underestimated Core Muscle Force' }
          ]
        }
      ]
    },
    reviewerChallenge: {
      situation: '你模擬了背部外骨骼對搬運工人的減負效果，審稿人問：「外骨骼胸墊與骨盆帶是如何接觸人體的？會不會產生非物理的拉力黏住皮膚？」',
      question: '哪個設計與說法最經得起檢驗？',
      options: [
        {
          label: '採用單向 AnyGeneralMuscle（或 ConditionalContact）限定僅能產生法向推力與受限摩擦剪力，並回報摩擦係數 μ',
          isBest: true,
          consequence: '明確排除非物理吸附力，大幅增強人因/輔具模擬可信度！',
          explanation: '單向虛擬接觸肌肉是 AnyBody 人機互動模擬的黃金標準。'
        },
        {
          label: '用 WeldJoint 直接把外骨骼焊死在腰椎與大腿上',
          isBest: false,
          consequence: '錯失所有相對滑移與綁帶剪力，且會出現假性剛性支撐。',
          explanation: '剛性焊死會讓外骨骼直接幫脊椎分擔額外不可物理實現的剪力。'
        },
        {
          label: '直接將所有接觸力設為固定 100 N 常數',
          isBest: false,
          consequence: '無法隨動作與姿勢動態改變，不具分析價值。',
          explanation: '接觸反力必須隨動態平衡即時求解。'
        }
      ],
      methodsSnippet: 'Human–device interfaces (e.g., seat, foot-stretcher, and exoskeleton cuffs) were modeled using unilateral pushing-only conditional contact elements implemented via AnyGeneralMuscle with friction limits (μ = 0.5–0.8), preventing non-physical tensile adhesion forces.'
    },
    codePuzzle: {
      title: '掛上局部座標的外力 AnyForce3D',
      language: 'anyscript',
      prompt: '依序組裝一個沿手把局部 X 軸施力 400 N 的外力物件：',
      blocks: [
        'AnyForce3D HandlePull = {',
        '  AnyRefNode &AppPoint = .RightHand.Palm;',
        '  Flocal = {-400, 0, 0};',
        '};'
      ],
      answerOrder: [0, 1, 2, 3],
      hint: '先開 AnyForce3D、綁定施力點 RefNode、填入局部力向量 Flocal，再閉合。'
    },
    flashcards: [
      { en: 'AnyGeneralMuscle', zh: '通用單向肌肉元件', desc: '只輸出正方向力，常用來模擬「只推不拉」的接觸支撐與摩擦介面。' },
      { en: 'AnyForce3D', zh: '3D 集中外力', desc: '可選擇 Global (F) 或 Local (Flocal) 座標系施加在指定 AnyRefNode。' },
      { en: 'ConditionalContact', zh: 'AMMR 條件接觸模板', desc: '依距離與速度自動判斷是否啟用接觸力，用於 GRF 與人機接觸。' }
    ],
    quiz: [
      {
        question: '為什麼人機椅墊/滑座接觸偏好使用 AnyGeneralMuscle 而非 AnyReacForce？',
        options: ['因為能只推不拉，避免非物理黏著', '因為執行速度慢十倍', '因為不需要設骨頭座標'],
        answerIndex: 0,
        explanation: 'AnyReacForce 是雙向無限反力，可能把人體「黏」在接觸面上。'
      },
      {
        question: '把外力方向設成跟著手把角度旋轉，應使用哪個屬性？',
        options: ['F', 'Flocal', 'Gravity'],
        answerIndex: 1,
        explanation: 'Flocal 定義於目標節點的局部座標系中。'
      }
    ],
    localFiles: [
      'anyscript-demos/ClassExamples/AnyForce.any',
      'anyscript-demos/ClassExamples/AnyReacForce.any',
      'anyscript-demos/ClassExamples/AnyMuscleGeneric.any',
      'anyscript-demos/ClassExamples/AnyForceSurfaceContact',
      'AMMR/Application/Examples/StandingLift/StandingLift.main.any'
    ],
    officialLinks: [
      { label: 'Forum 搜尋 AnyGeneralMuscle', url: `${OFFICIAL_LINKS.forum}search?q=AnyGeneralMuscle+contact` },
      { label: 'AMMR 官方文件', url: OFFICIAL_LINKS.ammrDocs }
    ]
  }
];
