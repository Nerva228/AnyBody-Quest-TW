// Pure Biomechanics Physics & Kinematics Engine (unit-testable in Node & Browser)

const DEG2RAD = Math.PI / 180;

function matMul3(a, b) {
  const out = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0]
  ];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      out[i][j] = a[i][0] * b[0][j] + a[i][1] * b[1][j] + a[i][2] * b[2][j];
    }
  }
  return out;
}

function rotAxis(axis, rad) {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  if (axis === 'x') {
    return [
      [1, 0, 0],
      [0, c, -s],
      [0, s, c]
    ];
  }
  if (axis === 'y') {
    return [
      [c, 0, s],
      [0, 1, 0],
      [-s, 0, c]
    ];
  }
  return [
    [c, -s, 0],
    [s, c, 0],
    [0, 0, 1]
  ];
}

export function computeRotationMatrix(seq = 'XYZ', alphaDeg = 0, betaDeg = 0, gammaDeg = 0) {
  const normalized = String(seq || 'XYZ').toUpperCase();
  const axes = normalized.length === 3 ? normalized.split('') : ['X', 'Y', 'Z'];
  const r1 = rotAxis(axes[0].toLowerCase(), alphaDeg * DEG2RAD);
  const r2 = rotAxis(axes[1].toLowerCase(), betaDeg * DEG2RAD);
  const r3 = rotAxis(axes[2].toLowerCase(), gammaDeg * DEG2RAD);
  return matMul3(matMul3(r1, r2), r3);
}

export function applyMat3Vec(m, v) {
  return [
    m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2],
    m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2],
    m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2]
  ];
}

export function projectIso3D(vec, cx = 140, cy = 110, scale = 58) {
  // Right-handed Y-up isometric projection
  const [x, y, z] = vec;
  const px = cx + (x * 0.86 - z * 0.5) * scale;
  const py = cy - (y * 0.92 + x * 0.22 + z * 0.32) * scale;
  return { x: Number(px.toFixed(1)), y: Number(py.toFixed(1)) };
}

export function detectGimbalLock(seq = 'XYZ', betaDeg = 0) {
  const s = String(seq || 'XYZ').toUpperCase();
  const isEuler = s[0] === s[2]; // e.g., YXY
  if (isEuler) {
    const dist = Math.min(Math.abs(betaDeg), Math.abs(Math.abs(betaDeg) - 180));
    return {
      isEuler: true,
      locked: dist <= 10,
      warning: dist > 10 && dist <= 22,
      marginDeg: Math.round(dist),
      singularAt: '0° / 180°'
    };
  }
  const dist = Math.abs(90 - Math.abs(betaDeg));
  return {
    isEuler: false,
    locked: dist <= 10,
    warning: dist > 10 && dist <= 22,
    marginDeg: Math.round(dist),
    singularAt: '±90°'
  };
}

export function computeDriverWave(type = 'simple', tNorm = 0) {
  const t = Math.max(0, Math.min(1, tNorm));
  if (type === 'simple') {
    return t; // Constant velocity linear ramp
  }
  if (type === 'interpol') {
    // Smooth B-spline-like rowing catch->drive->finish->recovery waveform
    return 0.5 - 0.5 * Math.cos(Math.PI * (t < 0.42 ? t / 0.42 : 1 - (t - 0.42) / 0.58));
  }
  if (type === 'fourier') {
    return 0.5 + 0.38 * Math.sin(2 * Math.PI * t - 0.7) + 0.12 * Math.sin(4 * Math.PI * t);
  }
  if (type === 'polynomial') {
    // Minimum-jerk quintic polynomial: 10t^3 - 15t^4 + 6t^5
    return 10 * t ** 3 - 15 * t ** 4 + 6 * t ** 5;
  }
  // Soft over-determined tracking signal with small residual wobble
  return 0.5 - 0.46 * Math.cos(2 * Math.PI * t) + 0.03 * Math.sin(10 * Math.PI * t);
}

export function computeMuscleTorque(requiredTorqueNm = 80, reactionOn = false) {
  if (reactionOn) {
    return {
      muscleTorqueNm: 0,
      driverTorqueNm: requiredTorqueNm,
      trapActive: true
    };
  }
  return {
    muscleTorqueNm: requiredTorqueNm,
    driverTorqueNm: 0,
    trapActive: false
  };
}

const METAB_SCALE = {
  Margaria: { factor: 1.0, legBias: 0.46, trunkBias: 0.30, armBias: 0.24 },
  Bhargava: { factor: 1.12, legBias: 0.44, trunkBias: 0.31, armBias: 0.25 },
  Umberger: { factor: 1.18, legBias: 0.43, trunkBias: 0.32, armBias: 0.25 }
};

export function computeRowingMetrics({
  phasePct = 22,
  handleForceN = 520,
  trunkSwingDeg = 28,
  strokeRateSpm = 24,
  metabModel = 'Umberger'
} = {}) {
  const p = ((phasePct % 100) + 100) % 100;
  const s = p / 100;

  let phaseName = 'Drive（推蹬拉槳期）';
  let phaseKey = 'drive';
  let driveProgress = 0;
  let forceFactor = 0;

  if (p < 5) {
    phaseName = 'Catch（入水準備期）';
    phaseKey = 'catch';
    driveProgress = 0;
    forceFactor = 0.14 + 0.2 * (p / 5);
  } else if (p <= 42) {
    phaseName = 'Drive（推蹬拉槳期）';
    phaseKey = 'drive';
    driveProgress = (p - 5) / 37;
    forceFactor = 0.34 + 0.66 * Math.sin(Math.PI * Math.min(1, driveProgress * 1.05));
  } else if (p <= 48) {
    phaseName = 'Finish（拉終後仰期）';
    phaseKey = 'finish';
    driveProgress = 1;
    forceFactor = Math.max(0.08, 0.38 * (1 - (p - 42) / 6));
  } else {
    phaseName = 'Recovery（滑回放鬆期）';
    phaseKey = 'recovery';
    const recProg = (p - 48) / 52;
    driveProgress = 1 - recProg;
    forceFactor = 0.04 + 0.04 * Math.sin(Math.PI * recProg);
  }

  // Smooth kinematic joint progression for Concept2 stickman
  const seatX = 112 + driveProgress * 76; // 112 (Catch near footplate) -> 188 (Finish back)
  const seatY = 148;
  const footX = 76;
  const footY = 142;

  // Knee bends at Catch, extends fully at Finish
  const legProg = Math.min(1, driveProgress * 1.25);
  const kneeX = footX + 18 + legProg * 54;
  const kneeY = seatY - 38 + legProg * 34;

  // Trunk angle relative to vertical: forward at Catch (-swing*0.95), backward at Finish (+swing*0.85)
  const swingRad = trunkSwingDeg * DEG2RAD;
  const trunkTilt =
    phaseKey === 'recovery'
      ? -swingRad * 0.9 + driveProgress * swingRad * 1.65
      : -swingRad * 0.95 + Math.pow(driveProgress, 1.35) * swingRad * 1.8;

  const trunkLen = 58;
  const shoulderX = seatX + Math.sin(trunkTilt) * trunkLen;
  const shoulderY = seatY - Math.cos(trunkTilt) * trunkLen;

  // Arm pull activates late in Drive
  const armPull = Math.max(0, (driveProgress - 0.35) / 0.65);
  const handleX = 64 + driveProgress * 92 + armPull * 18;
  const handleY = 104 + armPull * 6;
  const elbowX = (shoulderX + handleX) * 0.5 + 8 * armPull;
  const elbowY = (shoulderY + handleY) * 0.5 + 14 * (1 - armPull * 0.3);

  const headX = shoulderX + Math.sin(trunkTilt * 0.85) * 18;
  const headY = shoulderY - Math.cos(trunkTilt * 0.85) * 18;

  // Biomechanical force estimates (monotonic with handleForceN, trunkSwingDeg, strokeRateSpm)
  const instantHandleN = Math.round(handleForceN * forceFactor);
  const swingFactor = 0.72 + (trunkSwingDeg / 35) * 0.48;
  const rateInertia = 1 + ((strokeRateSpm - 18) / 20) * 0.24;

  const l4l5CompressionN = Math.round(
    680 + instantHandleN * 4.45 * swingFactor + Math.abs(Math.sin(trunkTilt)) * 980 * (0.85 + trunkSwingDeg / 90)
  );
  const l4l5ShearN = Math.round(
    95 + instantHandleN * 0.68 * swingFactor + Math.max(0, -Math.sin(trunkTilt)) * 340
  );
  const kneeReactionN = Math.round(320 + instantHandleN * 2.15 * (1 - armPull * 0.25) + rateInertia * 90);
  const ghReactionN = Math.round(180 + instantHandleN * 1.48 * (0.8 + armPull * 0.35));

  // Metabolic Power Pmet & Pmet2 partitioning
  const mConf = METAB_SCALE[metabModel] || METAB_SCALE.Umberger;
  const baseWorkW = handleForceN * 0.58 * (strokeRateSpm / 22);
  const internalWorkW = 35 * Math.pow(strokeRateSpm / 20, 1.85) * (0.85 + trunkSwingDeg / 100);
  const cycleTotalAvgW = Math.round((baseWorkW + internalWorkW) * mConf.factor);
  const instantPmetW = Math.round(cycleTotalAvgW * (0.3 + 1.55 * forceFactor));

  // Shift regional load slightly by trunk swing & stroke phase
  const armShift = armPull * 0.09;
  const trunkShift = ((trunkSwingDeg - 25) / 40) * 0.07;
  let wLeg = mConf.legBias - armShift * 0.5 - trunkShift * 0.5;
  let wTrunk = mConf.trunkBias + trunkShift;
  let wArm = mConf.armBias + armShift;
  const sumW = wLeg + wTrunk + wArm;
  wLeg /= sumW;
  wTrunk /= sumW;
  wArm /= sumW;

  const legPct = Math.round(wLeg * 100);
  const trunkPct = Math.round(wTrunk * 100);
  const armPct = 100 - legPct - trunkPct;

  return {
    phasePct: Math.round(p),
    phaseKey,
    phaseName,
    instantHandleN,
    l4l5CompressionN,
    l4l5ShearN,
    kneeReactionN,
    ghReactionN,
    cycleTotalAvgW,
    instantPmetW,
    pmet2: {
      legPct,
      trunkPct,
      armPct,
      legW: Math.round((instantPmetW * legPct) / 100),
      trunkW: Math.round((instantPmetW * trunkPct) / 100),
      armW: Math.round((instantPmetW * armPct) / 100)
    },
    pose: {
      footX: Number(footX.toFixed(1)),
      footY: Number(footY.toFixed(1)),
      seatX: Number(seatX.toFixed(1)),
      seatY: Number(seatY.toFixed(1)),
      kneeX: Number(kneeX.toFixed(1)),
      kneeY: Number(kneeY.toFixed(1)),
      shoulderX: Number(shoulderX.toFixed(1)),
      shoulderY: Number(shoulderY.toFixed(1)),
      elbowX: Number(elbowX.toFixed(1)),
      elbowY: Number(elbowY.toFixed(1)),
      handleX: Number(handleX.toFixed(1)),
      handleY: Number(handleY.toFixed(1)),
      headX: Number(headX.toFixed(1)),
      headY: Number(headY.toFixed(1))
    },
    s
  };
}

export function computeSpineExoMetrics({
  loadKg = 15,
  flexionDeg = 45,
  exoAssistPct = 30,
  recruitmentCriterion = 'p3'
} = {}) {
  const g = 9.81;
  const flexRad = flexionDeg * DEG2RAD;
  const sinF = Math.sin(flexRad);

  const upperBodyMass = 42;
  const momentLoad = loadKg * g * (0.28 + 0.34 * sinF);
  const momentTrunk = upperBodyMass * g * (0.22 * sinF);
  const requiredMomentNm = Math.round(momentLoad + momentTrunk);

  const exoTorqueNm = Math.round(requiredMomentNm * (exoAssistPct / 100));
  const netMomentNm = Math.max(0, requiredMomentNm - exoTorqueNm);

  // Recruitment sharing (p=1 winner-takes-all, p=3 balanced, minmax high synergy/slight co-contraction)
  let primaryShare = 0.72;
  let synergistShare = 0.18;
  let iapShare = 0.10;
  let coContractionAdd = 0;

  if (recruitmentCriterion === 'p1') {
    primaryShare = 0.90;
    synergistShare = 0.02;
    iapShare = 0.08;
    coContractionAdd = 0;
  } else if (recruitmentCriterion === 'p2') {
    primaryShare = 0.78;
    synergistShare = 0.12;
    iapShare = 0.10;
    coContractionAdd = 40;
  } else if (recruitmentCriterion === 'minmax') {
    primaryShare = 0.56;
    synergistShare = 0.30;
    iapShare = 0.14;
    coContractionAdd = 160;
  }

  const rErector = 0.052;
  const totalMuscleForceN = netMomentNm / rErector;
  const erectorN = Math.round(totalMuscleForceN * primaryShare);
  const synergistN = Math.round(totalMuscleForceN * synergistShare);
  const iapOffloadN = Math.round(totalMuscleForceN * iapShare * 0.45);

  const compressionN = Math.round(
    (upperBodyMass + loadKg) * g * Math.cos(flexRad * 0.6) + totalMuscleForceN * 0.92 + coContractionAdd - iapOffloadN
  );
  const shearN = Math.round((upperBodyMass + loadKg) * g * sinF * 0.95 + totalMuscleForceN * 0.11);

  const baselineNoExo = Math.round(
    (upperBodyMass + loadKg) * g * Math.cos(flexRad * 0.6) + (requiredMomentNm / rErector) * 0.92 + coContractionAdd - (requiredMomentNm / rErector) * iapShare * 0.45
  );
  const offloadPct = baselineNoExo > 0 ? Math.round(((baselineNoExo - compressionN) / baselineNoExo) * 100) : 0;
  const nioshRatio = Number((compressionN / 3400).toFixed(2));

  // If over-assisted (>65%), note trunk flexor discomfort risk
  const overAssisted = exoAssistPct > 65;

  return {
    requiredMomentNm,
    exoTorqueNm,
    netMomentNm,
    compressionN,
    shearN,
    offloadPct,
    nioshRatio,
    overAssisted,
    shares: {
      erectorPct: Math.round(primaryShare * 100),
      synergistPct: Math.round(synergistShare * 100),
      iapPct: Math.round(iapShare * 100),
      erectorN,
      synergistN,
      iapOffloadN
    }
  };
}

export function computeShoulderMetrics({
  abductionDeg = 90,
  handLoadKg = 2.5,
  cuffTearPct = 20,
  rehabSupportPct = 0
} = {}) {
  const rad = abductionDeg * DEG2RAD;
  const sinA = Math.sin(rad);
  const armMass = 3.2;

  const rawTorqueNm = (armMass * 9.81 * 0.28 + handLoadKg * 9.81 * 0.56) * Math.max(0.12, sinA);
  const netTorqueNm = rawTorqueNm * (1 - rehabSupportPct / 100);

  // Deltoid pull rises steeply during mid-range abduction
  const deltoidN = Math.round((netTorqueNm / 0.026) * 0.92);
  const upwardShearN = Math.round(deltoidN * (0.48 * Math.max(0.25, Math.cos(rad * 0.55))));

  // Rotator cuff compressive capacity decreases with tear severity
  const cuffIntegrity = Math.max(0.1, 1 - cuffTearPct / 100);
  const cuffCompN = Math.round(deltoidN * 0.78 * cuffIntegrity + 120 * cuffIntegrity);
  const uncompensatedShearN = Math.round(Math.max(40, upwardShearN * (1.28 - 0.58 * cuffIntegrity)));

  const stabilityRatio = Number((uncompensatedShearN / Math.max(80, cuffCompN)).toFixed(2));
  let riskLevel = 'safe';
  let riskLabel = '穩定安全';
  if (stabilityRatio >= 0.55) {
    riskLevel = 'danger';
    riskLabel = '高夾擠/不穩風險';
  } else if (stabilityRatio >= 0.36) {
    riskLevel = 'warn';
    riskLabel = '需加強代償監控';
  }

  return {
    netTorqueNm: Number(netTorqueNm.toFixed(1)),
    deltoidN,
    cuffCompN,
    uncompensatedShearN,
    stabilityRatio,
    riskLevel,
    riskLabel
  };
}
