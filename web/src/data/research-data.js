import { OFFICIAL_LINKS, PRIVATE_MATERIALS_REPO_URL } from './curriculum-meta.js';

export const PUBLICATIONS = [
  {
    id: 'pub-01',
    year: 2026,
    title: 'Passive back-support exoskeletons reduce cumulative spinal loading during aeronautical tasks',
    authors: 'Tasnim I, Zare M, Albouy T, Chin E, Park J',
    journal: 'Proc. Hum. Factors Ergon. Soc. Annu. Meet.',
    region: 'spine',
    domain: 'exoskeleton',
    highlight: '評估被動背部外骨骼在航太組裝任務中對脊椎累積負荷之減輕效果。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-02',
    year: 2026,
    title: 'Evaluating different optimization criteria for estimating spine loads and muscle activity during manual lifting with and without assistance from back-support exoskeletons',
    authors: 'Behjati Ashtiani M, Kim S, Nussbaum MA',
    journal: 'Ann. Biomed. Eng.',
    region: 'spine',
    domain: 'exoskeleton',
    highlight: '比較不同肌肉徵召最佳化準則（Polynomial/MinMax）在外骨骼搬運模擬的差異，Reviewer 必引文獻！',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-03',
    year: 2026,
    title: 'Biomechanical effectiveness and wearability of a passive shoulder exoskeleton in an automotive assembly',
    authors: 'Gu D, Kang D, Kim YJ, Lee YH, Moon JI, Park S et al.',
    journal: 'Appl. Sci. (Basel)',
    region: 'shoulder',
    domain: 'exoskeleton',
    highlight: '量化汽車產線抬手作業穿戴被動肩部外骨骼的肌力下降與穿戴性指標。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-04',
    year: 2026,
    title: 'Interaction effects of stoop, full-squat, and semi-squat lifting techniques and hand-load position, magnitude, and asymmetry on knee and spine loads',
    authors: 'Daroudi S, Hosseini SN, Mohseni M, Bahramian M, Arjmand N',
    journal: 'Scientia Iranica',
    region: 'spine',
    domain: 'ergonomics',
    highlight: '拆解彎腰/深蹲/半蹲搬運與不對稱負重對 L4/L5 與膝關節的交互影響。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-05',
    year: 2026,
    title: 'Biomechanical trade-offs after superior capsular reconstruction and tendon transfers for massive irreparable posterosuperior rotator cuff tears',
    authors: 'Lin S, Pan S, Liu Z, Xu X, Lin H, Chen P',
    journal: 'J. Orthop. Surg. Res.',
    region: 'shoulder',
    domain: 'fea',
    highlight: '結合肌肉骨骼模擬與有限元素 (MSK–FEA) 分析巨大旋轉肌袖撕裂術後力學權衡。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-06',
    year: 2025,
    title: 'Compensatory mechanisms to maintain glenohumeral joint stability in rotator cuff tears of differing severity during activities of daily living',
    authors: 'Nakashima S, Kawada M, Takeshita Y, Miyazaki T et al.',
    journal: 'PLoS One',
    region: 'shoulder',
    domain: 'rehab',
    highlight: '解析不同撕裂程度下，肩盂肱關節維持穩定性的肌肉代償機制。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-07',
    year: 2026,
    title: 'A tendon-driven wrist abduction-adduction joint improves performance of a 5 DoF upper limb exoskeleton',
    authors: 'Khan JS, Mohammadi M, Ammitzbøll AL, Rasmussen J, Struijk LN',
    journal: 'arXiv [cs.RO]',
    region: 'shoulder',
    domain: 'rehab',
    highlight: 'AnyBody 創辦人團隊參與之上肢 5-DOF 復健外骨骼肌腱驅動評估。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-08',
    year: 2025,
    title: 'From knowledge to leverage: How to use musculoskeletal simulation to design exoskeleton concepts',
    authors: 'Rasmussen J',
    journal: 'Appl. Sci. (Basel)',
    region: 'spine',
    domain: 'exoskeleton',
    highlight: 'John Rasmussen 親撰！示範如何用 AnyBody 系統性設計與評估外骨骼概念。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-09',
    year: 2022,
    title: 'Estimation of muscular metabolic power in two different cross-country sit-skiing sitting positions',
    authors: 'Holmberg LJ, et al.',
    journal: 'Sports Eng. / PMC9549202',
    region: 'rowing',
    domain: 'metabolic',
    highlight: '經典測功儀/坐姿划行全身分區代謝功耗 (mMP/Pmet2) 與 EMG 驗證方法範本。',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9549202/'
  },
  {
    id: 'pub-10',
    year: 2026,
    title: 'Musculoskeletal simulation of Makuri overtaking sprint for seizing the lead in Keirin racing',
    authors: 'Tagawa Y, Matsuo S, Hashida R, Akiho S, Matsuse H',
    journal: 'Preprints.org',
    region: 'rowing',
    domain: 'metabolic',
    highlight: '高強度測功/競輪衝刺的全身肌力分配與動力輸出模擬參考。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-11',
    year: 2026,
    title: 'Ground Reaction Force Prediction in Industrial Context: A Comparison Between AnyBody and the OpenSim-Based Tool OpenGRF',
    authors: 'Moro G, Vitali A, Regazzoni D, Rizzi C',
    journal: 'Advances in Digital Human Modeling III',
    region: 'lower',
    domain: 'validation',
    highlight: '直球對決比較 AnyBody 無測力板 GRF Prediction 與 OpenGRF 在工業場景的準度。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-12',
    year: 2026,
    title: 'Extending musculoskeletal modelling validation beyond gait: Knee loading and kinematics during daily activities',
    authors: 'De Pieri E, Sarabadani Tafreshi SC, Lund ME, Damm P et al.',
    journal: 'bioRxiv',
    region: 'lower',
    domain: 'validation',
    highlight: '把驗證邊界從步態拓展至日常動作，結合實測體內膝關節負荷進行 V&V。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-13',
    year: 2026,
    title: 'A practical pipeline for patient-specific musculoskeletal modeling: A comprehensive MRI-based framework',
    authors: 'Jung Y, Galibarov PE, Simonsen MB, Theodorakos I, Andersen MSS',
    journal: 'Med. Eng. Phys.',
    region: 'lower',
    domain: 'ai-morphing',
    highlight: '完整示範從 MRI 影像重建至 AnyBody 個人化骨骼變形 (Morphing) 流水線。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-14',
    year: 2026,
    title: 'Benchmarking Pose Estimation and Two-Camera Angle Configurations for Markerless Musculoskeletal Multibody Dynamics Prediction',
    authors: 'Gao Q, Wei P, Zhang J, Tan Q, Peng Y',
    journal: 'Meas. Sci. Technol.',
    region: 'lower',
    domain: 'ai-morphing',
    highlight: '評估雙相機無標記姿態估計 (Markerless) 驅動 AnyBody 動力學的誤差基準。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-15',
    year: 2026,
    title: 'Real-time prediction of lumbar spine stress and displacement using a proof-of-concept digital twin biomechanical model',
    authors: 'Hwang C, Kim J, Bae J, Lim D, Jang GW',
    journal: 'Ann. Biomed. Eng.',
    region: 'spine',
    domain: 'ai-morphing',
    highlight: '以 AnyBody 數據訓練 Surrogate 數位分身模型，即時預測腰椎應力與位移。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-16',
    year: 2026,
    title: 'Neural network surrogates for musculoskeletal models: An application to implant alignment in total knee arthroplasty',
    authors: 'Klooster LT, Tzanetis P, Janssen D, Bitter T, Wolterink JM',
    journal: 'J. Biomech.',
    region: 'lower',
    domain: 'ai-morphing',
    highlight: '示範用神經網路代理模型大幅加速 FDK/TKA 大量參數最佳化。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-17',
    year: 2025,
    title: 'Person-specific evaluation method for occupational exoskeletons – Biomechanical body heat map',
    authors: 'Tröster M, Eckstein S, Kennel P, Dendorfer S, Fritzsche L et al.',
    journal: 'Appl. Ergon.',
    region: 'spine',
    domain: 'exoskeleton',
    highlight: '提出個人化職業外骨骼評估的「生物力學全身熱力圖」，視覺化極具論文亮點！',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  },
  {
    id: 'pub-18',
    year: 2025,
    title: 'Sequentially coupled musculoskeletal multibody and finite element simulation for biomechanical modeling',
    authors: 'Soodmand I, Becker AK, Sass JO, Bader R, Kebbach M',
    journal: 'Front. Bioeng. Biotechnol.',
    region: 'lower',
    domain: 'fea',
    highlight: '順序耦合多體動力學 (AnyBody) 與 FEA 的標準邊界條件傳遞流程參考。',
    url: 'https://www.anybodytech.com/resources/anybodypublications/'
  }
];

export const OUTPUT_CHEATSHEET = [
  {
    group: '脊椎 / L4-L5 負荷與力矩',
    items: [
      { label: 'L4/L5 軸向壓迫力 (Compression)', path: 'Main.HumanModel.BodyModel.SelectedOutput.Trunk.JointReactionForce.L4L5Compression', note: '單位 N；對照 NIOSH 3400 N / 6400 N' },
      { label: 'L4/L5 前後剪力 (Shear)', path: 'Main.HumanModel.BodyModel.SelectedOutput.Trunk.JointReactionForce.L4L5Shear', note: '單位 N；評估彎腰/搬運風險關鍵' },
      { label: 'L4/L5 屈伸淨力矩', path: 'Main.HumanModel.BodyModel.SelectedOutput.Trunk.JointMoment.L4L5FlexionExtension', note: '單位 N·m' },
      { label: '軀幹肌肉最大活化度包絡線', path: 'Main.HumanModel.BodyModel.SelectedOutput.Trunk.JointStrength', note: '確認是否超過 1.0 (Overload)' }
    ]
  },
  {
    group: '肩臂 / 盂肱關節 (GH) 穩定度',
    items: [
      { label: 'GH 牽引/壓迫分量 (Distraction)', path: 'Main.HumanModel.BodyModel.SelectedOutput.Right.ShoulderArm.JointReactionForce.GlenohumeralJoint_GH_Distraction', note: '負值通常為壓迫穩定力（依座標定義確認）' },
      { label: 'GH 前後剪力 (AP)', path: 'Main.HumanModel.BodyModel.SelectedOutput.Right.ShoulderArm.JointReactionForce.GlenohumeralJoint_GH_AnteriorPosterior', note: '評估脫位/不穩風險' },
      { label: 'GH 上下剪力 (SI)', path: 'Main.HumanModel.BodyModel.SelectedOutput.Right.ShoulderArm.JointReactionForce.GlenohumeralJoint_GH_InferiorSuperior', note: '旋轉肌袖撕裂時此值顯著上升' }
    ]
  },
  {
    group: '代謝功耗 (Pmet / Pmet2)',
    items: [
      { label: '全身總代謝功耗', path: 'Main.Studies.InverseDynamicStudy.Output.Pmet', note: '單位 W；涵蓋研究內所有肌肉' },
      { label: '自訂肌群代謝功耗（分區用）', path: 'Main.Studies.InverseDynamicStudy.Output.Pmet2', note: '搭配 MetabolicMuscles2 拆解上肢/軀幹/下肢' },
      { label: '單條肌肉瞬時功率', path: 'Main.HumanModel.BodyModel.Right.Leg.Mus.<Muscle>.Pmet', note: '用於加總多束肌肉 (bands) 代謝功耗' }
    ]
  },
  {
    group: '下肢關節反力與全身活動度',
    items: [
      { label: '右膝 Proximo-Distal 壓迫力', path: 'Main.HumanModel.BodyModel.SelectedOutput.Right.Leg.JointReactionForce.Knee_ProximoDistalForce', note: '單位 N；常除以體重 (BW) 呈現' },
      { label: '右髖 Proximo-Distal 反力', path: 'Main.HumanModel.BodyModel.SelectedOutput.Right.Leg.JointReactionForce.Hip_ProximoDistalForce', note: '劃船推蹬/步態高峰檢查' },
      { label: '全身最大肌肉活化度', path: 'Main.Studies.InverseDynamicStudy.Output.MaxMuscleActivity', note: '每篇論文都要檢查是否 ≤ 1.0' }
    ]
  },
  {
    group: '常用 BM_* 巨集開關 (BodyModelConfig)',
    items: [
      { label: '腿部切換 3-Element Hill 肌肉', path: '#define BM_LEG_MUSCLES_BOTH _MUSCLES_3E_HILL_', note: '計算代謝功耗 Pmet 前強烈建議開啟' },
      { label: '開啟肌肉校正模式', path: '#define BM_CALIBRATION_TYPE _CALIBRATION_TYPE_2PAR_', note: '搭配 Hill 肌肉使用 RunCalibration' },
      { label: '關掉雙手細部模型加快運算', path: '#define BM_ARM_DETAIL_HAND_BOTH OFF', note: '非手部研究可顯著加速模擬' },
      { label: '啟用胸椎/頸椎高自由度', path: '#define BM_TRUNK_CERVICAL_MUSCLES _MUSCLES_SIMPLE_', note: '肩頸/頭盔研究必查' }
    ]
  }
];

export const DEBUG_CLINIC = [
  {
    id: 'dbg-01',
    error: 'Kinematics Failed / Over-constrained or Under-constrained',
    badge: 'DOF 報錯',
    symptom: '載入模型 OK，但按下 Kinematics 立刻紅字顯示方程式數 ≠ 自由度數。',
    cause: '常見於漏掉一個 Driver（欠約束）、或兩個關節同時鎖住同一個方向（超約束）。',
    steps: [
      '先跑 Study.MechanicalSystemInfo 檢查 Total DOF 與 Constraints 數量差值。',
      '若多 1 個 Constraint：把對應 Driver 的 CType 設成 {Soft} 或移除重複關節軸。',
      '劃船機閉鏈模型特別檢查：手把 + 腳踏 + 滑座不可把骨盆和手重複完全剛性鎖死。'
    ],
    forumQuery: 'kinematics failed over-constrained under-constrained'
  },
  {
    id: 'dbg-02',
    error: 'MaxMuscleActivity > 1.0 (Muscle Overload)',
    badge: '肌力過載',
    symptom: 'InverseDynamics 能算完，但肌肉變紫紅色、活化度衝到 1.5–5.0。',
    cause: '外力過大、肌肉未做 Calibration、或力臂/關節角度異常導致極端短肌纖維 (l_ce 過小)。',
    steps: [
      '確認使用 3E Hill 肌肉時已先執行 Calibration（不可直接跳 InverseDynamics）。',
      '檢查 AnyForce3D 的單位是否誤寫（例如 kg 未乘 9.81、mm 未轉 m）。',
      '檢查 ScalingLengthMassFat 是否符合受試者體重與肌力比例。'
    ],
    forumQuery: 'muscle overload MaxMuscleActivity greater than 1'
  },
  {
    id: 'dbg-03',
    error: 'Kinematically Indeterminate / Gimbal Lock Warning',
    badge: '旋轉鎖死',
    symptom: '肩關節或軀幹在某些姿態突然跳動、角速度暴衝、求解不收斂。',
    cause: 'Euler 角第二軸接近 ±90°（XYZ/ZXY）或 0°/180°（YXY），導致兩軸重合。',
    steps: [
      '肩關節優先使用 ISB 建議的 YXY 順序，或改用 RotVector 避開奇異點。',
      '檢查 AnyKinRotational 的 Type 與 Axis1/Axis2/Axis3 是否與 RefFrame 一致。',
      '用本 App「旋轉順序沙盒」預先拖拉確認你的工作範圍會不會踩到鎖死區。'
    ],
    forumQuery: 'gimbal lock RotAxesAngles YXY shoulder'
  },
  {
    id: 'dbg-04',
    error: 'Muscle Force = 0 (上帝之手 Reaction.Type = On)',
    badge: '物理失真',
    symptom: '搬重物或拉划船機時，腰背肌與二頭肌力全是 0，但關節反力看似合理。',
    cause: '驅動器 AnyKinEqSimpleDriver 預設 Reaction.Type = {On}，替關節偷偷供給無限大馬達力矩！',
    steps: [
      '對所有人體主動關節 Driver 明確寫入 Reaction.Type = {Off};（除非刻意模擬外骨格電機）。',
      '特別檢查自訂閉鏈約束（如滑座軌道）是否只提供垂直支撐力，不可誤鎖驅動軸力矩。',
      '重新檢視 InverseDynamicStudy 的肌肉力量曲線是否合理上升。'
    ],
    forumQuery: 'Reaction.Type Off zero muscle force'
  },
  {
    id: 'dbg-05',
    error: 'ERROR: anybodycon.CMD exited unexpectedly (-22: No license available)',
    badge: 'Python 授權',
    symptom: '用 AnyPyTools 跑多核平行批次時，部分 thread 突然報 -22 授權失敗。',
    cause: 'Node-locked 或浮動授權數量少於 num_processes，或同時開著 AnyBody.exe GUI 佔住席位。',
    steps: [
      '先完全關閉 AnyBody.exe GUI 再執行批次腳本。',
      '將 AnyPyProcess(num_processes=...) 調降至你的授權席位上限（個人版建議先設 1）。',
      '開啟 keep_logfiles=True 記錄失敗試驗並加入重試邏輯。'
    ],
    forumQuery: 'Return code -22 No license available AnyPyTools'
  },
  {
    id: 'dbg-06',
    error: 'Muscle recruitment solver failed (KKT / Feasibility error)',
    badge: '求解無解',
    symptom: 'InverseDynamics 跳出肌肉徵召最佳化無可行解。',
    cause: '系統存在沒有任何肌肉或反作用力可以平衡的自由度（浮空剛體）。',
    steps: [
      '檢查骨盆 (Pelvis) 是否有足夠的地面反力、座椅反力或 GRF Prediction 接觸節點。',
      '確認關閉手腕/腳踝肌肉後，是否也忘了提供對應的關節反作用力。',
      '嘗試將 Criterion.Type 暫切 AuxLinear 確認是否為單一關節力矩缺失。'
    ],
    forumQuery: 'muscle recruitment solver failed feasibility'
  },
  {
    id: 'dbg-07',
    error: 'FDK Residual force did not converge',
    badge: 'FDK 發散',
    symptom: '跑 ForceDependentKinematics 出現迭代上限或殘餘力震盪。',
    cause: '接觸剛度過大、初始穿透太深，或 FDK 方向缺乏韌帶/彈簧剛度支撐。',
    steps: [
      '降低初始接觸剛度，確認 STL 網格沒有初始重疊或破洞。',
      '調高 ForceDepKinematics.ForceTol 或逐步細化時間步 nStep。',
      '確認每個 FDK DOF 都有合理的雙向阻力（韌帶或線性彈簧）。'
    ],
    forumQuery: 'FDK residual force not converge'
  },
  {
    id: 'dbg-08',
    error: 'Pmet / Pmet2 output missing or identical',
    badge: '代謝異常',
    symptom: '想分析划船機分區代謝，但 Pmet2 沒有數值或跟全身 Pmet 一模一樣。',
    cause: '尚未指定 MetabolicMuscles2 物件，或仍使用無速度效應的 Simple 肌肉模型。',
    steps: [
      '參考本機 anyscript-demos/ClassExamples/AnyMetabModel.any 的正確宣告結構。',
      '明確將上肢/軀幹/下肢分別塞進 MetabolicMuscles2 或逐條加總目標肌群 Pmet。',
      '開啟 _MUSCLES_3E_HILL_ 並完成 Calibration，才能正確反映離心/向心代謝差異。'
    ],
    forumQuery: 'Pmet Pmet2 MetabolicMuscles2 metabolic power'
  },
  {
    id: 'dbg-09',
    error: 'Unresolved object / Include file not found',
    badge: '路徑錯誤',
    symptom: '搬移範例或打開別人 GitHub 模型後，第一行就報找不到 libdef.any。',
    cause: 'AMMR 路徑巨集未指向你本機 AnyBody 8.0 實際解壓的 AMMR 資料夾。',
    steps: [
      '檢查 #path ANYBODY_PATH_AMMR 是否對應本機路徑或使用 <ANYBODY_PATH_INSTALLDIR>/AMMR。',
      '避免在資料夾名稱放中文字元或過長空格，降低 Console 載入失敗率。',
      '在 AnyBody GUI → File → Preferences 確認預設 AMMR 路徑。'
    ],
    forumQuery: 'cannot open include file libdef.any AMMR'
  },
  {
    id: 'dbg-10',
    error: 'Parameter identification (MoCap) hangs or blows up',
    badge: 'MoCap 異常',
    symptom: 'RunParameterIdentification 算出離譜骨長（例如腿長 2 公尺）。',
    cause: 'Marker 貼點名稱對錯、方向弄反、或初始姿勢離 C3D 第一幀差太多。',
    steps: [
      '先檢查靜態試驗的 Virtual Marker 與實驗 C3D Marker 在 Model View 是否疊合。',
      '把異常軸向的 OptimizeFlag 暫設 Off，先固定已知實測骨長。',
      '確認 C3D 的重力方向 (Gravity) 與實驗室座標系 (Z-up vs Y-up) 一致。'
    ],
    forumQuery: 'RunParameterIdentification segment length unreasonable'
  }
];

export const VV_CHECKLIST = [
  // Category 1: Model & Software Reproducibility
  { id: 'vv-01', category: '軟體與版本重現性', title: '明確寫出 AMS 版本（如 8.0.x）與 AMMR 版本（如 3.0.x）並引用官方 Zenodo DOI' },
  { id: 'vv-02', category: '軟體與版本重現性', title: '列出所有修改的 BM_* 巨集開關與肌肉模型類型（Simple vs 3E Hill）' },
  { id: 'vv-03', category: '軟體與版本重現性', title: '記錄座標系定義（如 ISB 標準）與歐拉角旋轉順序（如肩關節 YXY）' },

  // Category 2: Kinematics & Constraints
  { id: 'vv-04', category: '運動學與約束品質', title: '確認受試者 Scaling 方法（LengthMassFat / XYZ / MRI Morphing）與誤差來源' },
  { id: 'vv-05', category: '運動學與約束品質', title: 'MoCap 追蹤報告平均/最大 Marker Tracking Error（通常建議 < 2–3 cm）' },
  { id: 'vv-06', category: '運動學與約束品質', title: '確認所有主動人體驅動器的 Reaction.Type = {Off}，無非物理上帝之手力矩' },

  // Category 3: Kinetics & Recruitment
  { id: 'vv-07', category: '動力學與肌肉徵召', title: '寫明肌肉徵召目標函數與冪次（例如 Polynomial p = 3 或 Min/Max）及選擇理由' },
  { id: 'vv-08', category: '動力學與肌肉徵召', title: '確認所有模擬幀 MaxMuscleActivity ≤ 1.0（若超過須交代原因或限制）' },
  { id: 'vv-09', category: '動力學與肌肉徵召', title: '若使用 GRF Prediction 或外骨骼介面，交代接觸節點摩擦係數與法向閾值' },

  // Category 4: Metabolic Power & Ergometer Specifics
  { id: 'vv-10', category: '代謝功耗與測功儀專項', title: '若計算 Pmet / Pmet2，明確標示採用的代謝模型（Margaria / Bhargava / Umberger）' },
  { id: 'vv-11', category: '代謝功耗與測功儀專項', title: '划船機等閉鏈系統清楚列出手把拉力、滑座反力與腳踏板邊界條件量測/假設' },
  { id: 'vv-12', category: '代謝功耗與測功儀專項', title: '確認 3E Hill 肌肉皆已先執行 Calibration（且參數合理無極端張力）' },

  // Category 5: Validation & Sensitivity
  { id: 'vv-13', category: '驗證與敏感度 (V&V)', title: '至少與 EMG（波形相關性 r / SPM / 時序）或公開體內力資料庫（OrthoLoad 等）交叉驗證' },
  { id: 'vv-14', category: '驗證與敏感度 (V&V)', title: '執行敏感度分析（如徵召冪次 p=2 vs 3、肌力縮放 ±10%、座高/外骨骼位置偏差）' },
  { id: 'vv-15', category: '驗證與敏感度 (V&V)', title: '結果圖表清楚標註單位與正規化基準（%BW、%MVIC、0–100% Stroke Cycle）' },

  // Category 6: Statistics & Limitations
  { id: 'vv-16', category: '統計與研究限制', title: '時間序列比較採用 SPM1D 或重複量測統計，而非只挑單一峰值做 t-test' },
  { id: 'vv-17', category: '統計與研究限制', title: '誠實揭露模型限制（剛體假設、通用骨骼幾何、忽略神經共收縮或個體脂肪阻尼）' },
  { id: 'vv-18', category: '統計與研究限制', title: '準備好可重現的 AnyScript / AnyPyTools 腳本或資料摘要（提升 Q1 接受率）' }
];

export const OFFICIAL_WEBCASTS = [
  {
    id: 'res-01',
    type: '官方影片',
    icon: '🎬',
    title: 'New Features in AnyBody Modeling System 8.0 & AMMR 3.0',
    desc: '快速掌握 8.0 新介面、AMMR 3.0 結構變動與模擬效能升級。',
    url: 'https://www.youtube.com/watch?v=-kWxr_UDvjo'
  },
  {
    id: 'res-02',
    type: '官方影片',
    icon: '🎬',
    title: 'Getting Started with AnyBody Modeling System（5 分鐘導覽）',
    desc: '建立 AMS 核心世界觀：逆動力學、AnyScript 與 AMMR 分工。',
    url: 'https://www.youtube.com/watch?v=hqsl2TwtFoA'
  },
  {
    id: 'res-03',
    type: '官方影片',
    icon: '🎬',
    title: 'Simulating a Motion（動作驅動實戰）',
    desc: '觀察從靜態模型推進到動態模擬與結果圖表的完整操作流。',
    url: 'https://www.youtube.com/watch?v=N2Bmx4UZtVU'
  },
  {
    id: 'res-04',
    type: '官方文件',
    icon: '📖',
    title: 'AnyScript Tutorials 官方互動目錄',
    desc: '遇到特定類別語法想對照原文時，直接從這裡查閱最新線上教材。',
    url: OFFICIAL_LINKS.tutorials
  },
  {
    id: 'res-05',
    type: '論文庫',
    icon: '📄',
    title: 'AnyBody 官方 Publications（1350+ 篇）',
    desc: '可依部位（spine/shoulder/knee）、領域（exoskeleton/fea/gait）與年份篩選。',
    url: OFFICIAL_LINKS.publications
  },
  {
    id: 'res-06',
    type: '論壇',
    icon: '💬',
    title: 'AnyScript Community Forum',
    desc: '最活耀的 AnyBody 開發者問答區，常有官方工程師直接回覆報錯。',
    url: OFFICIAL_LINKS.forum
  },
  {
    id: 'res-07',
    type: '開源工具',
    icon: '🐍',
    title: 'AnyBody / AnyPyTools（GitHub 官方）',
    desc: '用 Python 驅動 AnyBodyCon 批次運算、參數最佳化與結果匯出。',
    url: OFFICIAL_LINKS.anyPyTools
  },
  {
    id: 'res-08',
    type: '模型庫',
    icon: '🦴',
    title: 'AMMR 官方文件（AnyScript.org）',
    desc: '查詢所有 Body Model 與 Application Example 規格說明。',
    url: OFFICIAL_LINKS.ammrDocs
  }
];

export const PRIVATE_FOLDERS = [
  {
    id: 'ammr',
    icon: '🦴',
    name: 'AMMR',
    badge: 'AMMR 3.0.1',
    desc: '官方人體模型庫（Body/AAUHuman）與所有應用、動捕範例（Application）。',
    path: 'AMMR',
    url: `${PRIVATE_MATERIALS_REPO_URL}/tree/main/AMMR`,
    subLinks: [
      { label: 'Application/Examples', path: 'AMMR/Application/Examples', url: `${PRIVATE_MATERIALS_REPO_URL}/tree/main/AMMR/Application/Examples` },
      { label: 'Application/MocapExamples', path: 'AMMR/Application/MocapExamples', url: `${PRIVATE_MATERIALS_REPO_URL}/tree/main/AMMR/Application/MocapExamples` },
      { label: 'Body/AAUHuman', path: 'AMMR/Body/AAUHuman', url: `${PRIVATE_MATERIALS_REPO_URL}/tree/main/AMMR/Body/AAUHuman` }
    ]
  },
  {
    id: 'anyscript-demos',
    icon: '🧪',
    name: 'anyscript-demos',
    badge: '官方範例集',
    desc: '輕量 AnyScript 語法示範、驅動波形、代謝功耗與 AnyFunEx 橋接程式。',
    path: 'anyscript-demos',
    url: `${PRIVATE_MATERIALS_REPO_URL}/tree/main/anyscript-demos`,
    subLinks: [
      { label: 'ClassExamples', path: 'anyscript-demos/ClassExamples', url: `${PRIVATE_MATERIALS_REPO_URL}/tree/main/anyscript-demos/ClassExamples` },
      { label: 'ClassExamples/AnyFunEx', path: 'anyscript-demos/ClassExamples/AnyFunEx', url: `${PRIVATE_MATERIALS_REPO_URL}/tree/main/anyscript-demos/ClassExamples/AnyFunEx` },
      { label: 'ClassExamples/AnyMuscleModel3E_Metabolics', path: 'anyscript-demos/ClassExamples/AnyMuscleModel3E_Metabolics', url: `${PRIVATE_MATERIALS_REPO_URL}/tree/main/anyscript-demos/ClassExamples/AnyMuscleModel3E_Metabolics` }
    ]
  },
  {
    id: 'documentation',
    icon: '📖',
    name: 'Documentation',
    badge: '離線手冊',
    desc: 'AnyBody 8.0 離線 HTML 教材、AnyScript 參考手冊與版本更新說明。',
    path: 'Documentation',
    url: `${PRIVATE_MATERIALS_REPO_URL}/tree/main/Documentation`,
    subLinks: [
      { label: 'Tutorials', path: 'Documentation/Tutorials', url: `${PRIVATE_MATERIALS_REPO_URL}/tree/main/Documentation/Tutorials` },
      { label: 'AnyScriptReference', path: 'Documentation/AnyScriptReference', url: `${PRIVATE_MATERIALS_REPO_URL}/tree/main/Documentation/AnyScriptReference` },
      { label: 'ReleaseNotes.html', path: 'Documentation/ReleaseNotes.html', url: `${PRIVATE_MATERIALS_REPO_URL}/blob/main/Documentation/ReleaseNotes.html` }
    ]
  }
];

