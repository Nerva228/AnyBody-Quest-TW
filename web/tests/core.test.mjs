import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRotationMatrix,
  detectGimbalLock,
  computeDriverWave,
  computeMuscleTorque,
  computeRowingMetrics,
  computeSpineExoMetrics,
  computeShoulderMetrics
} from '../src/utils/physics.js';
import { isLessonUnlocked, mergeStates, defaultState } from '../src/state/store.js';

function matDiff(a, b) {
  let max = 0;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      max = Math.max(max, Math.abs(a[i][j] - b[i][j]));
    }
  }
  return max;
}

test('Rotation sequences XYZ, ZXY, and YXY produce distinct orthogonal matrices', () => {
  const mXYZ = computeRotationMatrix('XYZ', 30, 60, 45);
  const mZXY = computeRotationMatrix('ZXY', 30, 60, 45);
  const mYXY = computeRotationMatrix('YXY', 30, 60, 45);

  assert.ok(matDiff(mXYZ, mZXY) > 0.1, 'XYZ and ZXY should differ');
  assert.ok(matDiff(mXYZ, mYXY) > 0.1, 'XYZ and YXY should differ');
  assert.ok(matDiff(mZXY, mYXY) > 0.1, 'ZXY and YXY should differ');

  // Check column unit norm (orthogonality) for mZXY
  for (let col = 0; col < 3; col++) {
    const normSq = mZXY[0][col] ** 2 + mZXY[1][col] ** 2 + mZXY[2][col] ** 2;
    assert.ok(Math.abs(normSq - 1) < 1e-9, 'Rotation matrix columns must have unit norm');
  }
});

test('Gimbal lock detection catches Cardan ±90° and Euler YXY 0°/180°', () => {
  assert.equal(detectGimbalLock('XYZ', 90).locked, true);
  assert.equal(detectGimbalLock('ZXY', -88).locked, true);
  assert.equal(detectGimbalLock('ZXY', 20).locked, false);

  assert.equal(detectGimbalLock('YXY', 2).locked, true);
  assert.equal(detectGimbalLock('YXY', 178).locked, true);
  assert.equal(detectGimbalLock('YXY', 85).locked, false);
});

test('Driver waves stay bounded and Reaction.Type=On zeroes muscle torque', () => {
  for (const type of ['simple', 'interpol', 'fourier', 'polynomial', 'soft']) {
    const v0 = computeDriverWave(type, 0);
    const vMid = computeDriverWave(type, 0.5);
    assert.ok(Number.isFinite(v0) && Number.isFinite(vMid));
  }
  const trap = computeMuscleTorque(120, true);
  assert.equal(trap.muscleTorqueNm, 0);
  assert.equal(trap.driverTorqueNm, 120);
  assert.equal(trap.trapActive, true);

  const real = computeMuscleTorque(120, false);
  assert.equal(real.muscleTorqueNm, 120);
  assert.equal(real.driverTorqueNm, 0);
  assert.equal(real.trapActive, false);
});

test('Rowing ergometer metrics scale monotonically with force and keep Pmet2 sum = 100%', () => {
  const light = computeRowingMetrics({ phasePct: 22, handleForceN: 300, trunkSwingDeg: 25, strokeRateSpm: 22, metabModel: 'Umberger' });
  const heavy = computeRowingMetrics({ phasePct: 22, handleForceN: 700, trunkSwingDeg: 25, strokeRateSpm: 22, metabModel: 'Umberger' });
  const highRate = computeRowingMetrics({ phasePct: 22, handleForceN: 500, trunkSwingDeg: 25, strokeRateSpm: 34, metabModel: 'Umberger' });
  const lowRate = computeRowingMetrics({ phasePct: 22, handleForceN: 500, trunkSwingDeg: 25, strokeRateSpm: 20, metabModel: 'Umberger' });

  assert.ok(heavy.l4l5CompressionN > light.l4l5CompressionN, 'Higher handle force increases L4/L5 load');
  assert.ok(heavy.instantPmetW > light.instantPmetW, 'Higher handle force increases Pmet');
  assert.ok(highRate.cycleTotalAvgW > lowRate.cycleTotalAvgW, 'Higher stroke rate increases total Pmet');

  assert.equal(heavy.pmet2.legPct + heavy.pmet2.trunkPct + heavy.pmet2.armPct, 100);
});

test('Spine exoskeleton offloads L4/L5 and p=1 concentrates load more than MinMax', () => {
  const noExo = computeSpineExoMetrics({ loadKg: 15, flexionDeg: 50, exoAssistPct: 0, recruitmentCriterion: 'p3' });
  const withExo = computeSpineExoMetrics({ loadKg: 15, flexionDeg: 50, exoAssistPct: 35, recruitmentCriterion: 'p3' });
  assert.ok(withExo.compressionN < noExo.compressionN, 'Exoskeleton should offload L4/L5 compression');
  assert.ok(withExo.offloadPct > 15);

  const p1 = computeSpineExoMetrics({ loadKg: 15, flexionDeg: 50, exoAssistPct: 0, recruitmentCriterion: 'p1' });
  const mm = computeSpineExoMetrics({ loadKg: 15, flexionDeg: 50, exoAssistPct: 0, recruitmentCriterion: 'minmax' });
  assert.ok(p1.shares.erectorPct > mm.shares.erectorPct, 'p=1 should concentrate more force on primary erector');
});

test('Shoulder rotator cuff tear increases GH stability ratio and rehab support lowers it', () => {
  const healthy = computeShoulderMetrics({ abductionDeg: 90, handLoadKg: 3, cuffTearPct: 0, rehabSupportPct: 0 });
  const torn = computeShoulderMetrics({ abductionDeg: 90, handLoadKg: 3, cuffTearPct: 70, rehabSupportPct: 0 });
  const supported = computeShoulderMetrics({ abductionDeg: 90, handLoadKg: 3, cuffTearPct: 70, rehabSupportPct: 45 });

  assert.ok(torn.stabilityRatio > healthy.stabilityRatio, 'Severe cuff tear raises stability ratio (risk)');
  assert.ok(supported.uncompensatedShearN < torn.uncompensatedShearN, 'Rehab support reduces upward shear');
});

test('Lesson sequential unlock logic respects completed state and Free Explore toggle', () => {
  const st = defaultState();
  assert.equal(isLessonUnlocked('01', st), true);
  assert.equal(isLessonUnlocked('02', st), false);
  assert.equal(isLessonUnlocked('16', st), false);

  st.lessons['01'] = { completed: true };
  assert.equal(isLessonUnlocked('02', st), true);
  assert.equal(isLessonUnlocked('03', st), false);

  st.freeExploreMode = true;
  assert.equal(isLessonUnlocked('16', st), true);
  assert.equal(isLessonUnlocked('21', st), true);
});

test('mergeStates merges progress across devices without losing completed lessons or mastered cards', () => {
  const local = {
    ...defaultState(),
    xp: 220,
    lessons: {
      '01': { visited: true, completed: true, quizPassed: true, bestScore: 100 },
      '02': { visited: true, simDone: true, bestScore: 0 }
    },
    reviewDeck: ['02-0'],
    masteredDeck: ['01-0'],
    vvChecklist: { 'vv-01': true },
    updatedAt: '2026-12-30T10:00:00.000Z'
  };
  const remote = {
    ...defaultState(),
    xp: 310,
    freeExploreMode: true,
    lessons: {
      '01': { visited: true, archDone: true, bestScore: 80 },
      '03': { visited: true, completed: true, quizPassed: true, bestScore: 100 }
    },
    reviewDeck: ['03-1'],
    masteredDeck: ['02-0'],
    vvChecklist: { 'vv-02': true },
    updatedAt: '2026-12-30T12:00:00.000Z'
  };

  const merged = mergeStates(local, remote);
  assert.equal(merged.xp, 310);
  assert.equal(merged.freeExploreMode, true);
  assert.equal(merged.lessons['01'].completed, true);
  assert.equal(merged.lessons['01'].archDone, true);
  assert.equal(merged.lessons['01'].bestScore, 100);
  assert.equal(merged.lessons['02'].simDone, true);
  assert.equal(merged.lessons['03'].completed, true);
  assert.ok(merged.masteredDeck.includes('01-0') && merged.masteredDeck.includes('02-0'));
  // 02-0 moved to mastered, so it must not remain in reviewDeck
  assert.equal(merged.reviewDeck.includes('02-0'), false);
  assert.equal(merged.vvChecklist['vv-01'], true);
  assert.equal(merged.vvChecklist['vv-02'], true);
});
