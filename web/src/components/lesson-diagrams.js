// Theme-aware custom inline SVG diagrams for all 21 lessons

export function getLessonDiagramSvg(type) {
  const s = 'stroke="var(--fg-primary)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const t = 'fill="var(--fg-primary)" font-family="Plus Jakarta Sans, Noto Sans TC, sans-serif" font-size="11" font-weight="700"';
  const tm = 'fill="var(--fg-muted)" font-family="JetBrains Mono, monospace" font-size="9.5"';

  const maps = {
    'ammr-map': `
      <svg viewBox="0 0 380 180" role="img" aria-label="AMMR 3.0 架構地圖">
        <rect x="14" y="18" width="150" height="62" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        <text x="89" y="42" text-anchor="middle" ${t} fill="var(--accent)">#define BM_*</text>
        <text x="89" y="60" text-anchor="middle" ${tm}>Muscle / Hand / Trunk</text>
        <rect x="216" y="18" width="150" height="62" rx="12" fill="var(--bg-surface)" stroke="var(--border)" stroke-width="2"/>
        <text x="291" y="42" text-anchor="middle" ${t}>Body/AAUHuman</text>
        <text x="291" y="60" text-anchor="middle" ${tm}>Generic Human Parts</text>
        <rect x="115" y="106" width="150" height="58" rx="12" fill="var(--coral-soft)" stroke="var(--coral)" stroke-width="2"/>
        <text x="190" y="130" text-anchor="middle" ${t} fill="var(--coral)">Application/Main.any</text>
        <text x="190" y="148" text-anchor="middle" ${tm}>Posture · Loads · Study</text>
        <path d="M164 49 L210 49" stroke="var(--accent)" stroke-width="2.5" marker-end="url(#arrT)"/>
        <path d="M265 80 L225 104" stroke="var(--coral)" stroke-width="2.2" stroke-dasharray="4 3"/>
        <path d="M115 80 L155 104" stroke="var(--accent)" stroke-width="2.2"/>
        <defs><marker id="arrT" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--accent)"/></marker></defs>
      </svg>`,

    'bones-isb': `
      <svg viewBox="0 0 380 180" role="img" aria-label="骨頭 AnySeg 與 ISB 座標及 Wrapping Surface">
        <path d="M70 50 Q95 36 120 50 L114 140 Q95 156 76 140 Z" fill="var(--bg-surface)" stroke="var(--fg-secondary)" stroke-width="2"/>
        <circle cx="95" cy="95" r="5" fill="var(--accent)"/>
        <text x="95" y="168" text-anchor="middle" ${t}>AnySeg (Mass, Jii)</text>
        <!-- ISB axes at AnyRefNode -->
        <line x1="95" y1="95" x2="145" y2="95" stroke="var(--coral)" stroke-width="2.5"/>
        <line x1="95" y1="95" x2="95" y2="48" stroke="var(--green)" stroke-width="2.5"/>
        <line x1="95" y1="95" x2="62" y2="118" stroke="var(--accent)" stroke-width="2.5"/>
        <text x="150" y="99" ${tm} fill="var(--coral)">+X Ant</text>
        <text x="100" y="46" ${tm} fill="var(--green)">+Y Sup</text>
        <text x="24" y="126" ${tm} fill="var(--accent)">+Z Lat</text>
        <!-- Wrapping surface demo -->
        <circle cx="275" cy="92" r="30" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="275" y="96" text-anchor="middle" ${tm} fill="var(--accent)">Wrap</text>
        <path d="M235 42 Q265 48 302 68 Q318 86 300 138" fill="none" stroke="var(--coral)" stroke-width="4" stroke-linecap="round"/>
        <line x1="235" y1="42" x2="300" y2="138" stroke="var(--fg-muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <text x="275" y="168" text-anchor="middle" ${t}>肌肉包覆保住真實力臂</text>
      </svg>`,

    'euler-gimbal': `
      <svg viewBox="0 0 380 180" role="img" aria-label="歐拉角 XYZ ZXY YXY 與萬向節鎖">
        <g transform="translate(95,90)">
          <ellipse cx="0" cy="0" rx="54" ry="54" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
          <ellipse cx="0" cy="0" rx="54" ry="24" fill="none" stroke="var(--coral)" stroke-width="2.5" transform="rotate(-24)"/>
          <ellipse cx="0" cy="0" rx="22" ry="54" fill="none" stroke="var(--amber)" stroke-width="2.2" transform="rotate(14)"/>
          <circle cx="0" cy="0" r="5" fill="var(--fg-primary)"/>
          <text x="0" y="74" text-anchor="middle" ${t}>XYZ / ZXY（正常）</text>
        </g>
        <g transform="translate(278,90)">
          <ellipse cx="0" cy="0" rx="54" ry="54" fill="none" stroke="var(--coral)" stroke-width="2.5"/>
          <ellipse cx="0" cy="0" rx="54" ry="50" fill="none" stroke="var(--coral)" stroke-width="2" stroke-dasharray="5 3"/>
          <line x1="-54" y1="0" x2="54" y2="0" stroke="var(--fg-muted)" stroke-width="1.5"/>
          <text x="0" y="-6" text-anchor="middle" ${t} fill="var(--coral)">LOCKED!</text>
          <text x="0" y="12" text-anchor="middle" ${tm}>Axis1 ∥ Axis3</text>
          <text x="0" y="74" text-anchor="middle" ${t}>β=±90°(Cardan) / 0°(YXY)</text>
        </g>
        <text x="188" y="94" text-anchor="middle" font-size="18" fill="var(--fg-muted)">→</text>
      </svg>`,

    'joints-drivers': `
      <svg viewBox="0 0 380 180" role="img" aria-label="6 大關節 DOF 與 Driver 波形">
        <rect x="14" y="14" width="168" height="150" rx="12" fill="var(--bg-surface)" stroke="var(--border)"/>
        <text x="98" y="34" text-anchor="middle" ${t}>6 大關節剩餘 DOF</text>
        <text x="26" y="56" ${tm}>Spherical  ••• 3 DOF</text>
        <text x="26" y="76" ${tm}>Universal  ••  2 DOF</text>
        <text x="26" y="96" ${tm}>Cylindrical •• 2 DOF</text>
        <text x="26" y="116" ${tm} fill="var(--accent)">Revolute    •  1 DOF</text>
        <text x="26" y="136" ${tm} fill="var(--coral)">Prismatic   •  1 DOF (滑座)</text>
        <text x="26" y="156" ${tm}>StdJoint       0 DOF</text>
        <rect x="198" y="14" width="168" height="150" rx="12" fill="var(--bg-surface)" stroke="var(--border)"/>
        <text x="282" y="34" text-anchor="middle" ${t}>4 大 Driver 波形</text>
        <path d="M214 140 L346 52" stroke="var(--fg-muted)" stroke-width="2" stroke-dasharray="4 3"/>
        <path d="M214 134 C245 48, 285 48, 346 134" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
        <path d="M214 110 Q246 54 280 105 T346 95" fill="none" stroke="var(--coral)" stroke-width="2.2"/>
        <text x="282" y="154" text-anchor="middle" ${tm} fill="var(--coral)">Reaction.Type = {Off}!</text>
      </svg>`,

    'contact-force': `
      <svg viewBox="0 0 380 180" role="img" aria-label="單向接觸力與摩擦錐">
        <rect x="44" y="128" width="292" height="22" rx="6" fill="var(--bg-surface-alt)" stroke="var(--fg-secondary)"/>
        <text x="190" y="143" text-anchor="middle" ${tm}>椅墊 / 划船滑座 / 外骨骼綁帶</text>
        <rect x="122" y="54" width="136" height="60" rx="16" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        <text x="190" y="88" text-anchor="middle" ${t} fill="var(--accent)">人體接觸節點</text>
        <path d="M190 126 L190 80" stroke="var(--green)" stroke-width="3"/>
        <polygon points="190,68 183,82 197,82" fill="var(--green)"/>
        <text x="210" y="102" ${tm} fill="var(--green)">Fn ≥ 0 (只推不拉)</text>
        <path d="M190 126 L146 82" stroke="var(--coral)" stroke-width="2" stroke-dasharray="4 3"/>
        <path d="M190 126 L234 82" stroke="var(--coral)" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="190" y="34" text-anchor="middle" ${t}>|F_tangent| ≤ μ · F_normal (Friction Cone)</text>
      </svg>`,

    'solver-pipeline': `
      <svg viewBox="0 0 380 160" role="img" aria-label="AnyBody 三階段求解管線">
        <g>
          <rect x="10" y="48" width="80" height="58" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="2"/>
          <text x="50" y="74" text-anchor="middle" ${t} font-size="9.5">1. Initial</text>
          <text x="50" y="90" text-anchor="middle" ${tm}>tStart 對齊</text>
          <rect x="104" y="48" width="80" height="58" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>
          <text x="144" y="74" text-anchor="middle" ${t} font-size="9.5">2. Calib</text>
          <text x="144" y="90" text-anchor="middle" ${tm}>調 Lt0</text>
          <rect x="198" y="48" width="80" height="58" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
          <text x="238" y="74" text-anchor="middle" ${t} font-size="9.5">3. Kinem</text>
          <text x="238" y="90" text-anchor="middle" ${tm}>r, v, a</text>
          <rect x="292" y="48" width="80" height="58" rx="10" fill="var(--coral-soft)" stroke="var(--coral)" stroke-width="2"/>
          <text x="332" y="74" text-anchor="middle" ${t} font-size="9.5">4. InvDyn</text>
          <text x="332" y="90" text-anchor="middle" ${tm}>F, Pmet</text>
        </g>
        <path d="M90 77 L104 77 M184 77 L198 77 M278 77 L292 77" ${s}/>
        <text x="190" y="136" text-anchor="middle" ${tm}>前一步沒過，絕不調下一步的肌肉參數！</text>
      </svg>`,

    'hill-muscle': `
      <svg viewBox="0 0 380 180" role="img" aria-label="三元素 Hill 肌肉與 F-L 曲線">
        <line x1="20" y1="90" x2="62" y2="90" ${s}/>
        <rect x="62" y="54" width="110" height="28" rx="8" fill="var(--coral-soft)" stroke="var(--coral)" stroke-width="2"/>
        <text x="117" y="72" text-anchor="middle" ${t} fill="var(--coral)">CE (主動收縮)</text>
        <rect x="62" y="100" width="110" height="24" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        <text x="117" y="116" text-anchor="middle" ${tm} fill="var(--accent)">PE (並聯彈性)</text>
        <path d="M62 68 L52 68 L52 112 L62 112 M172 68 L184 68 L184 112 L172 112" ${s}/>
        <line x1="184" y1="90" x2="210" y2="90" ${s}/>
        <path d="M210 90 L220 76 L232 104 L244 76 L256 104 L266 90" stroke="var(--amber)" stroke-width="2.6" fill="none"/>
        <text x="238" y="128" text-anchor="middle" ${tm} fill="var(--amber)">SE 肌腱</text>
        <line x1="266" y1="90" x2="294" y2="90" ${s}/>
        <!-- Mini F-L curve -->
        <path d="M294 140 L368 140 M298 144 L298 42" stroke="var(--fg-muted)" stroke-width="1.5"/>
        <path d="M302 128 Q332 46 362 126" fill="none" stroke="var(--coral)" stroke-width="2.5"/>
        <path d="M332 138 Q350 130 364 56" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="334" y="158" text-anchor="middle" ${tm}>F–L 曲線</text>
      </svg>`,

    'recruitment-curve': `
      <svg viewBox="0 0 380 175" role="img" aria-label="肌肉徵召準則 p=1 vs p=3 vs MinMax">
        <text x="190" y="24" text-anchor="middle" ${t}>同一力矩下的主力肌 vs 協同肌分擔</text>
        <text x="24" y="64" ${tm}>p = 1 (線性)</text>
        <rect x="132" y="50" width="190" height="20" rx="5" fill="var(--coral)"/>
        <rect x="322" y="50" width="16" height="20" rx="3" fill="var(--accent)"/>
        <text x="24" y="102" ${tm}>p = 3 (預設)</text>
        <rect x="132" y="88" width="128" height="20" rx="5" fill="var(--coral)"/>
        <rect x="260" y="88" width="78" height="20" rx="5" fill="var(--accent)"/>
        <text x="24" y="140" ${tm}>Min / Max</text>
        <rect x="132" y="126" width="104" height="20" rx="5" fill="var(--coral)"/>
        <rect x="236" y="126" width="102" height="20" rx="5" fill="var(--accent)"/>
        <text x="190" y="166" text-anchor="middle" ${tm}>紅：主力肌 ｜ 青：協同肌（p 越大越團結）</text>
      </svg>`,

    'pmet-breakdown': `
      <svg viewBox="0 0 380 175" role="img" aria-label="Pmet 與 Pmet2 三大分區能量拆解">
        <rect x="24" y="28" width="332" height="44" rx="12" fill="var(--bg-surface)" stroke="var(--border)"/>
        <rect x="30" y="34" width="150" height="32" rx="8" fill="var(--accent)"/>
        <rect x="182" y="34" width="96" height="32" rx="8" fill="var(--coral)"/>
        <rect x="280" y="34" width="70" height="32" rx="8" fill="var(--amber)"/>
        <text x="105" y="54" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">下肢 ~46%</text>
        <text x="230" y="54" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">軀幹 ~30%</text>
        <text x="315" y="54" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">上肢 ~24%</text>
        <text x="190" y="102" text-anchor="middle" ${t}>Total Pmet = ∑ Pmet2_group (嚴格互斥加總 = 100%)</text>
        <rect x="52" y="118" width="276" height="38" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>
        <text x="190" y="141" text-anchor="middle" ${tm} fill="var(--accent)">Margaria / Bhargava / Umberger + 3E Hill</text>
      </svg>`,

    'anymocap-flow': `
      <svg viewBox="0 0 380 165" role="img" aria-label="AnyMoCap C3D BVH 雙階段流程">
        <rect x="16" y="42" width="76" height="62" rx="12" fill="var(--bg-surface)" stroke="var(--border)" stroke-width="2"/>
        <text x="54" y="70" text-anchor="middle" ${t}>C3D / BVH</text>
        <text x="54" y="88" text-anchor="middle" ${tm}>實測標記</text>
        <rect x="108" y="42" width="84" height="62" rx="12" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>
        <text x="150" y="70" text-anchor="middle" ${t}>ParamIdent</text>
        <text x="150" y="88" text-anchor="middle" ${tm}>輸出 .anyset</text>
        <rect x="208" y="42" width="78" height="62" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        <text x="247" y="70" text-anchor="middle" ${t}>Tracking</text>
        <text x="247" y="88" text-anchor="middle" ${tm}>&lt; 2 cm RMS</text>
        <rect x="300" y="42" width="66" height="62" rx="12" fill="var(--coral-soft)" stroke="var(--coral)" stroke-width="2"/>
        <text x="333" y="70" text-anchor="middle" ${t}>InvDyn</text>
        <text x="333" y="88" text-anchor="middle" ${tm}>力與力矩</text>
        <path d="M92 73 L108 73 M192 73 L208 73 M286 73 L300 73" ${s}/>
        <text x="190" y="138" text-anchor="middle" ${tm}>注意實驗室 Z-up 轉 AnyBody Y-up！</text>
      </svg>`,

    'grf-prediction': `
      <svg viewBox="0 0 380 170" role="img" aria-label="無測力板 GRF Prediction 節點">
        <line x1="30" y1="126" x2="350" y2="126" stroke="var(--fg-secondary)" stroke-width="2.5"/>
        <rect x="92" y="92" width="196" height="24" rx="12" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="2"/>
        <circle cx="112" cy="116" r="5" fill="var(--coral)"/><circle cx="152" cy="116" r="5" fill="var(--coral)"/>
        <circle cx="192" cy="116" r="5" fill="var(--coral)"/><circle cx="232" cy="116" r="5" fill="var(--coral)"/>
        <circle cx="270" cy="116" r="5" fill="var(--coral)"/>
        <path d="M192 126 L192 48" stroke="var(--green)" stroke-width="3.5"/>
        <polygon points="192,36 184,52 200,52" fill="var(--green)"/>
        <path d="M192 126 L142 70 M192 126 L242 70" stroke="var(--amber)" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="190" y="152" text-anchor="middle" ${tm}>距離 &lt; LimitDistHigh (含鞋底厚) 才觸發預測節點！</text>
      </svg>`,

    'scaling-morph': `
      <svg viewBox="0 0 380 175" role="img" aria-label="Scaling 到 RBF Morphing">
        <g transform="translate(68,90)">
          <rect x="-24" y="-36" width="48" height="72" rx="10" fill="none" stroke="var(--fg-muted)" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="0" y="60" text-anchor="middle" ${t}>Standard</text>
        </g>
        <text x="128" y="94" font-size="18" fill="var(--fg-muted)">→</text>
        <g transform="translate(190,90)">
          <rect x="-32" y="-44" width="64" height="88" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
          <text x="0" y="60" text-anchor="middle" ${t}>LengthMassFat</text>
        </g>
        <text x="252" y="94" font-size="18" fill="var(--fg-muted)">→</text>
        <g transform="translate(314,90)">
          <path d="M-26 -40 Q12 -52 34 -24 Q24 8 32 42 Q-6 50 -30 34 Q-20 0 -26 -40 Z" fill="var(--coral-soft)" stroke="var(--coral)" stroke-width="2.2"/>
          <circle cx="-18" cy="-22" r="3" fill="var(--coral)"/><circle cx="22" cy="-16" r="3" fill="var(--coral)"/><circle cx="14" cy="30" r="3" fill="var(--coral)"/>
          <text x="0" y="60" text-anchor="middle" ${t}>MRI RBF Morph</text>
        </g>
      </svg>`,

    'script-macros': `
      <svg viewBox="0 0 380 165" role="img" aria-label="巨集與 Class Template">
        <rect x="20" y="54" width="108" height="58" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        <text x="74" y="79" text-anchor="middle" ${t} fill="var(--accent)">#define USE_EXO</text>
        <text x="74" y="97" text-anchor="middle" ${tm}>Single Master</text>
        <path d="M128 74 L196 42 M128 92 L196 122" ${s}/>
        <rect x="198" y="18" width="160" height="48" rx="10" fill="var(--bg-surface)" stroke="var(--border)" stroke-width="2"/>
        <text x="278" y="46" text-anchor="middle" ${tm}>USE_EXO = 0 → Control</text>
        <rect x="198" y="98" width="160" height="48" rx="10" fill="var(--coral-soft)" stroke="var(--coral)" stroke-width="2"/>
        <text x="278" y="126" text-anchor="middle" ${tm} fill="var(--coral)">USE_EXO = 1 → +Exo Template</text>
      </svg>`,

    'spine-exo': `
      <svg viewBox="0 0 380 185" role="img" aria-label="脊椎搬運外骨骼減負力平衡">
        <line x1="60" y1="158" x2="320" y2="158" stroke="var(--fg-secondary)" stroke-width="2"/>
        <!-- Bent worker -->
        <line x1="150" y1="156" x2="150" y2="108" stroke="var(--fg-primary)" stroke-width="6" stroke-linecap="round"/>
        <line x1="150" y1="108" x2="212" y2="68" stroke="var(--fg-primary)" stroke-width="6" stroke-linecap="round"/>
        <circle cx="226" cy="58" r="13" fill="var(--bg-surface)" stroke="var(--fg-primary)" stroke-width="2.5"/>
        <line x1="205" y1="74" x2="232" y2="112" stroke="var(--fg-primary)" stroke-width="4" stroke-linecap="round"/>
        <rect x="220" y="106" width="38" height="32" rx="5" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>
        <text x="239" y="126" text-anchor="middle" ${tm} fill="var(--amber)">15kg</text>
        <!-- L4/L5 highlight & Exo spring -->
        <circle cx="154" cy="105" r="8" fill="var(--coral)"/>
        <text x="112" y="109" ${tm} fill="var(--coral)">L4/L5</text>
        <path d="M138 148 Q120 100 186 58" fill="none" stroke="var(--accent)" stroke-width="4" stroke-dasharray="6 3"/>
        <text x="118" y="60" ${t} fill="var(--accent)">Exo M_assist</text>
      </svg>`,

    'shoulder-gh': `
      <svg viewBox="0 0 380 180" role="img" aria-label="肩盂肱關節穩定與剪力向量">
        <!-- Glenoid fossa -->
        <path d="M150 48 Q170 90 150 132" fill="none" stroke="var(--fg-primary)" stroke-width="6" stroke-linecap="round"/>
        <!-- Humeral head -->
        <circle cx="194" cy="90" r="32" fill="var(--bg-surface)" stroke="var(--fg-secondary)" stroke-width="2.5"/>
        <!-- Deltoid upward shear -->
        <path d="M194 90 L194 34" stroke="var(--coral)" stroke-width="3.5"/>
        <polygon points="194,24 187,38 201,38" fill="var(--coral)"/>
        <text x="206" y="42" ${tm} fill="var(--coral)">三角肌向上剪力</text>
        <!-- Rotator cuff compression -->
        <path d="M226 90 L166 90" stroke="var(--accent)" stroke-width="3.5"/>
        <polygon points="154,90 168,83 168,97" fill="var(--accent)"/>
        <text x="234" y="94" ${tm} fill="var(--accent)">旋轉肌袖壓迫力</text>
        <text x="190" y="162" text-anchor="middle" ${t}>SR = |剪力| / 壓迫力（越小越穩）</text>
      </svg>`,

    'rowing-phases': `
      <svg viewBox="0 0 380 175" role="img" aria-label="Concept2 划船機四期全身姿態">
        <line x1="20" y1="142" x2="360" y2="142" stroke="var(--fg-secondary)" stroke-width="3"/>
        <g stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="3">
          <!-- Catch -->
          <path d="M40 138 L52 104 L62 134 L82 96 L48 106" stroke="var(--accent)"/>
          <circle cx="88" cy="84" r="6" fill="var(--accent)"/>
          <text x="64" y="162" text-anchor="middle" ${tm}>Catch 0%</text>
          <!-- Drive -->
          <path d="M126 138 L152 114 L164 134 L168 88 L138 104" stroke="var(--coral)" stroke-width="4"/>
          <circle cx="170" cy="76" r="6" fill="var(--coral)"/>
          <text x="152" y="162" text-anchor="middle" ${tm} fill="var(--coral)">Drive 22%</text>
          <!-- Finish -->
          <path d="M214 138 L244 134 L256 134 L274 88 L242 104" stroke="var(--amber)"/>
          <circle cx="280" cy="76" r="6" fill="var(--amber)"/>
          <text x="248" y="162" text-anchor="middle" ${tm}>Finish 42%</text>
          <!-- Recovery -->
          <path d="M308 138 L328 118 L342 134 L344 92 L318 106" stroke="var(--fg-muted)"/>
          <circle cx="348" cy="80" r="6" fill="var(--fg-muted)"/>
          <text x="330" y="162" text-anchor="middle" ${tm}>Recovery</text>
        </g>
        <text x="190" y="28" text-anchor="middle" ${t}>手把拉力 • 滑座 Prismatic • 腳踏反力（閉鏈 4 期）</text>
      </svg>`,

    'rowing-metab': `
      <svg viewBox="0 0 380 175" role="img" aria-label="划船機高低划頻權衡曲線">
        <path d="M40 132 L350 132 M40 132 L40 28" stroke="var(--fg-muted)" stroke-width="1.8"/>
        <path d="M56 44 Q180 78 334 114" fill="none" stroke="var(--coral)" stroke-width="3"/>
        <path d="M56 112 Q190 98 334 48" fill="none" stroke="var(--accent)" stroke-width="3"/>
        <circle cx="192" cy="84" r="6" fill="var(--green)"/>
        <text x="192" y="70" text-anchor="middle" ${t} fill="var(--green)">24–28 SPM</text>
        <text x="300" y="125" ${tm} fill="var(--coral)">L4/L5 單槳峰值</text>
        <text x="260" y="42" ${tm} fill="var(--accent)">慣性代謝 Pmet</text>
        <text x="195" y="158" text-anchor="middle" ${tm}>固定輸出功率下：划頻 SPM 越高 →</text>
      </svg>`,

    'fdk-fea': `
      <svg viewBox="0 0 380 170" role="img" aria-label="FDK 與 FEA 順序耦合">
        <rect x="18" y="44" width="102" height="68" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        <text x="69" y="72" text-anchor="middle" ${t} fill="var(--accent)">FDK 求解</text>
        <text x="69" y="92" text-anchor="middle" ${tm}>F_res ≈ 0</text>
        <rect x="142" y="44" width="102" height="68" rx="12" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>
        <text x="193" y="72" text-anchor="middle" ${t} fill="var(--amber)">ForceExport</text>
        <text x="193" y="92" text-anchor="middle" ${tm}>肌力+反力+慣性</text>
        <rect x="266" y="44" width="96" height="68" rx="12" fill="var(--coral-soft)" stroke="var(--coral)" stroke-width="2"/>
        <text x="314" y="72" text-anchor="middle" ${t} fill="var(--coral)">ANSYS/Abaqus</text>
        <text x="314" y="92" text-anchor="middle" ${tm}>應力分布</text>
        <path d="M120 78 L142 78 M244 78 L266 78" ${s}/>
        <text x="190" y="142" text-anchor="middle" ${tm}>完整自平衡負載才能算出真實骨骼/植體應力！</text>
      </svg>`,

    'anypytools-grid': `
      <svg viewBox="0 0 380 165" role="img" aria-label="AnyPyTools Python 批次架構">
        <rect x="22" y="54" width="96" height="58" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        <text x="70" y="79" text-anchor="middle" ${t} fill="var(--accent)">AnyPyTools</text>
        <text x="70" y="96" text-anchor="middle" ${tm}>macro list</text>
        <rect x="148" y="20" width="94" height="34" rx="8" fill="var(--bg-surface)" stroke="var(--border)"/>
        <text x="195" y="41" text-anchor="middle" ${tm}>Trial 01 (CPU)</text>
        <rect x="148" y="66" width="94" height="34" rx="8" fill="var(--bg-surface)" stroke="var(--border)"/>
        <text x="195" y="87" text-anchor="middle" ${tm}>Trial 02 (CPU)</text>
        <rect x="148" y="112" width="94" height="34" rx="8" fill="var(--coral-soft)" stroke="var(--coral)"/>
        <text x="195" y="133" text-anchor="middle" ${tm} fill="var(--coral)">Limit ≤ License!</text>
        <path d="M118 76 L148 37 M118 83 L148 83 M118 90 L148 129" ${s}/>
        <rect x="272" y="54" width="88" height="58" rx="12" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/>
        <text x="316" y="79" text-anchor="middle" ${t} fill="var(--green)">NumPy/H5</text>
        <text x="316" y="96" text-anchor="middle" ${tm}>SPM1D / Plot</text>
        <path d="M242 37 L272 72 M242 83 L272 83 M242 129 L272 94" ${s}/>
      </svg>`,

    'emg-validation': `
      <svg viewBox="0 0 380 175" role="img" aria-label="EMG 實測與模擬活化度對齊驗證">
        <path d="M36 130 L350 130 M36 130 L36 30" stroke="var(--fg-muted)" stroke-width="1.6"/>
        <!-- EMG envelope -->
        <path d="M40 124 Q100 122 130 56 Q160 28 205 110 Q265 124 345 124" fill="none" stroke="var(--accent)" stroke-width="3"/>
        <!-- Simulated activation shifted right by EMD -->
        <path d="M40 124 Q122 122 152 60 Q182 32 228 112 Q285 124 345 124" fill="none" stroke="var(--coral)" stroke-width="2.8" stroke-dasharray="6 4"/>
        <line x1="150" y1="36" x2="174" y2="36" stroke="var(--amber)" stroke-width="2.5"/>
        <text x="162" y="26" text-anchor="middle" ${tm} fill="var(--amber)">EMD ~50ms</text>
        <text x="194" y="156" text-anchor="middle" ${tm}>青：正規化 sEMG ｜ 紅虛線：模擬活化度 (r = 0.86)</text>
      </svg>`,

    'q1-roadmap': `
      <svg viewBox="0 0 380 165" role="img" aria-label="Q1 Q2 論文發表通關路線">
        <rect x="14" y="44" width="76" height="58" rx="12" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="2"/>
        <text x="52" y="70" text-anchor="middle" ${t}>版本/DOI</text>
        <text x="52" y="88" text-anchor="middle" ${tm}>BM_* 清單</text>
        <rect x="106" y="44" width="76" height="58" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
        <text x="144" y="70" text-anchor="middle" ${t}>邊界透明</text>
        <text x="144" y="88" text-anchor="middle" ${tm}>Driver Off</text>
        <rect x="198" y="44" width="76" height="58" rx="12" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>
        <text x="236" y="70" text-anchor="middle" ${t}>V&amp;V 敏感度</text>
        <text x="236" y="88" text-anchor="middle" ${tm}>EMG/SPM1D</text>
        <rect x="290" y="44" width="76" height="58" rx="12" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/>
        <text x="328" y="70" text-anchor="middle" ${t} fill="var(--green)">Accept!</text>
        <text x="328" y="88" text-anchor="middle" ${tm}>Q1 / Q2</text>
        <path d="M90 73 L106 73 M182 73 L198 73 M274 73 L290 73" ${s}/>
        <text x="190" y="138" text-anchor="middle" ${tm}>揭露「實測不到的內部力學」＝ 模擬研究核心貢獻</text>
      </svg>`
  };

  return maps[type] || maps['ammr-map'];
}
