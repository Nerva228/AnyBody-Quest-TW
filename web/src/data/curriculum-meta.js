export const REPO_BASE_URL = 'https://github.com/Nerva228/AnyBody-Quest-TW';
export const PRIVATE_MATERIALS_REPO_URL = 'https://github.com/Nerva228/My-AnyBody-Tutorial';
export const LOCAL_ANYBODY_ROOT = 'C:\\Program Files\\AnyBody Technology\\AnyBody.8.0';

export const OFFICIAL_LINKS = {
  publications: 'https://www.anybodytech.com/resources/anybodypublications/',
  tutorials: 'https://anyscript.org/tutorials/index.html',
  forum: 'https://forum.anyscript.org/',
  ammrDocs: 'https://anyscript.org/ammr/index.html',
  ammrGitHub: 'https://github.com/AnyBody/ammr',
  anyPyTools: 'https://github.com/AnyBody/AnyPyTools'
};

export const WORLDS = [
  {
    id: 1,
    icon: '🦴',
    title: '世界 1：AMMR 骨架、旋轉與驅動',
    subtitle: '掌握 BM_* 巨集、骨頭與 ISB 座標、歐拉角順序、6 大關節驅動與人機接觸',
    lessonIds: ['01', '02', '03', '04', '05']
  },
  {
    id: 2,
    icon: '⚙️',
    title: '世界 2：逆動力學與代謝引擎',
    subtitle: '解密求解器管線、3-Element Hill 肌肉校正、徵召最佳化與 Pmet/Pmet2 代謝',
    lessonIds: ['06', '07', '08', '09']
  },
  {
    id: 3,
    icon: '📡',
    title: '世界 3：動作捕捉與個人化',
    subtitle: 'AnyMoCap (C3D/BVH)、無測力板 GRF Prediction、Scaling/Morphing 與進階巨集',
    lessonIds: ['10', '11', '12', '13']
  },
  {
    id: 4,
    icon: '🚣',
    title: '世界 4：三大主戰場專題實戰',
    subtitle: '脊椎人因外骨骼 × 肩臂復健 × Concept2 滑座式划船機全身與分區代謝',
    lessonIds: ['14', '15', '16', '17']
  },
  {
    id: 5,
    icon: '🎓',
    title: '世界 5：FDK/FEA、自動化與頂刊發表',
    subtitle: 'FDK 與 FEA 耦合、AnyPyTools 多核批次、V&V 驗證與 Q1/Q2 Reviewer 攻防',
    lessonIds: ['18', '19', '20', '21']
  }
];

export const GOAL_SHORTCUTS = [
  {
    id: 'all',
    label: '🗺️ 全部 21 關',
    description: '依 5 大世界順序系統化打通 AnyBody 8.0 到頂刊發表。',
    lessonIds: null
  },
  {
    id: 'kinematics',
    label: '🧭 骨頭與旋轉驅動',
    description: '專攻 AnySeg、ISB 座標、XYZ/ZXY/YXY 旋轉順序與驅動/約束陷阱。',
    lessonIds: ['01', '02', '03', '04', '06']
  },
  {
    id: 'rowing',
    label: '🚣 划船機與代謝',
    description: '從 Hill 肌肉與 Pmet2 直衝 Concept2 划船機閉鏈建模與分區代謝。',
    lessonIds: ['04', '07', '09', '16', '17']
  },
  {
    id: 'spine-exo',
    label: '🦾 脊椎人因與外骨骼',
    description: 'L4/L5 負荷、IAP、外骨骼助力介面與人機接觸肌模擬。',
    lessonIds: ['05', '08', '11', '14', '20']
  },
  {
    id: 'shoulder',
    label: '💪 肩臂與復健',
    description: '肩盂肱 GH 穩定比、YXY 歐拉角避鎖與旋轉肌袖撕裂代償。',
    lessonIds: ['03', '07', '15', '20', '21']
  },
  {
    id: 'q1-publish',
    label: '🏆 Q1/Q2 發表衝刺',
    description: '聚焦 FDK/FEA、Python 批次掃描、V&V 驗證與審稿攻防。',
    lessonIds: ['18', '19', '20', '21']
  }
];

export const RANKS = [
  { minXp: 0, title: 'AnyScript 探索者', emoji: '🌱' },
  { minXp: 400, title: '機構運動學建模師', emoji: '🧭' },
  { minXp: 900, title: '逆動力學求解專家', emoji: '⚙️' },
  { minXp: 1500, title: 'Ergometer 代謝領航員', emoji: '🚣' },
  { minXp: 2150, title: 'AnyPyTools 自動化架構師', emoji: '🐍' },
  { minXp: 2700, title: 'Q1/Q2 生物力學研究員', emoji: '👑' }
];

export const BADGES = [
  { id: 'first-step', icon: '🚀', title: '破冰啟程', desc: '完成第 1 關（AMMR 3.0 地圖）', rule: 'complete:01' },
  { id: 'kinematics-master', icon: '🌀', title: '萬向節免疫者', desc: '通關骨頭、旋轉順序與驅動（02–04）', rule: 'all:02,03,04' },
  { id: 'metab-pro', icon: '🔥', title: '代謝引擎精算師', desc: '通關 Hill 肌肉、徵召與 Pmet（07–09）', rule: 'all:07,08,09' },
  { id: 'rowing-ace', icon: '🚣', title: '划船機閉鏈大師', desc: '完成划船機專章（16–17）', rule: 'all:16,17' },
  { id: 'ergo-defender', icon: '🦾', title: '人因與肩臂守護者', desc: '完成脊椎外骨骼與肩臂復健（14–15）', rule: 'all:14,15' },
  { id: 'python-ninja', icon: '🐍', title: '批次自動化忍者', desc: '完成 FDK/FEA 與 AnyPyTools（18–19）', rule: 'all:18,19' },
  { id: 'vv-ready', icon: '✅', title: '審稿無懈可擊', desc: '投稿 V&V 清單勾選 ≥ 10 項', rule: 'checklist:10' },
  { id: 'grand-master', icon: '👑', title: 'AnyBody 全通達人', desc: '完成全部 21 堂實戰關卡', rule: 'count:21' }
];
