import { ALL_LESSONS, RANKS, BADGES } from '../data/index.js';

const STORAGE_KEY = 'anybody_quest_tw_state_v1';
const THEME_KEY = 'anybody_quest_theme';

function hasStorage() {
  return typeof localStorage !== 'undefined' && localStorage !== null;
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function defaultState() {
  return {
    xp: 0,
    streak: 1,
    lastStudyDate: todayKey(),
    lastLessonId: '01',
    goalFilter: 'all',
    freeExploreMode: false,
    lessons: {},
    reviewDeck: [],
    masteredDeck: [],
    vvChecklist: {},
    updatedAt: new Date(0).toISOString()
  };
}

function sanitizeState(raw) {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  return {
    ...base,
    ...raw,
    xp: Number.isFinite(raw.xp) ? Math.max(0, Math.round(raw.xp)) : 0,
    streak: Number.isFinite(raw.streak) ? Math.max(1, Math.round(raw.streak)) : 1,
    freeExploreMode: Boolean(raw.freeExploreMode),
    lessons: raw.lessons && typeof raw.lessons === 'object' ? raw.lessons : {},
    reviewDeck: Array.isArray(raw.reviewDeck) ? [...new Set(raw.reviewDeck)] : [],
    masteredDeck: Array.isArray(raw.masteredDeck) ? [...new Set(raw.masteredDeck)] : [],
    vvChecklist: raw.vvChecklist && typeof raw.vvChecklist === 'object' ? raw.vvChecklist : {},
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : base.updatedAt
  };
}

function loadState() {
  if (!hasStorage()) return defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return sanitizeState(JSON.parse(raw));
  } catch {
    return defaultState();
  }
}

let state = loadState();
const listeners = new Set();

function persist(touchTimestamp = true) {
  if (touchTimestamp) {
    state.updatedAt = new Date().toISOString();
  }
  if (hasStorage()) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }
  for (const fn of listeners) {
    try {
      fn(state);
    } catch {
      // isolate subscriber errors
    }
  }
}

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getCurrentRank(xp = state.xp) {
  let current = RANKS[0];
  let next = null;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  return { current, next };
}

export function getEarnedBadges(st = state) {
  const completedIds = new Set(
    Object.entries(st.lessons || {})
      .filter(([, rec]) => rec?.completed || rec?.quizPassed)
      .map(([id]) => id)
  );
  const checkedCount = Object.values(st.vvChecklist || {}).filter(Boolean).length;

  return BADGES.map((b) => {
    let earned = false;
    if (b.rule.startsWith('complete:')) {
      earned = completedIds.has(b.rule.split(':')[1]);
    } else if (b.rule.startsWith('all:')) {
      const ids = b.rule.split(':')[1].split(',');
      earned = ids.every((id) => completedIds.has(id));
    } else if (b.rule.startsWith('checklist:')) {
      earned = checkedCount >= Number(b.rule.split(':')[1]);
    } else if (b.rule.startsWith('count:')) {
      earned = completedIds.size >= Number(b.rule.split(':')[1]);
    }
    return { ...b, earned };
  });
}

export function isLessonUnlocked(lessonId, st = state) {
  if (st.freeExploreMode) return true;
  const padded = String(lessonId).padStart(2, '0');
  const idx = ALL_LESSONS.findIndex((l) => l.id === padded);
  if (idx <= 0) return true;
  const prevId = ALL_LESSONS[idx - 1].id;
  const prevRec = st.lessons?.[prevId];
  return Boolean(prevRec && (prevRec.completed || prevRec.quizPassed));
}

export function getCompletedCount(st = state) {
  return ALL_LESSONS.filter((l) => {
    const rec = st.lessons?.[l.id];
    return Boolean(rec && (rec.completed || rec.quizPassed));
  }).length;
}

function updateStreak() {
  const today = todayKey();
  if (state.lastStudyDate === today) return;
  const last = new Date(state.lastStudyDate);
  const now = new Date(today);
  const diffDays = Math.round((now - last) / 86400000);
  state.streak = diffDays === 1 ? state.streak + 1 : 1;
  state.lastStudyDate = today;
}

function ensureLesson(id) {
  const padded = String(id).padStart(2, '0');
  if (!state.lessons[padded]) {
    state.lessons[padded] = {
      visited: false,
      simDone: false,
      archDone: false,
      puzzleDone: false,
      quizPassed: false,
      completed: false,
      bestScore: 0
    };
  }
  return state.lessons[padded];
}

export function markLessonVisited(id) {
  updateStreak();
  const rec = ensureLesson(id);
  const padded = String(id).padStart(2, '0');
  let changed = false;
  if (!rec.visited) {
    rec.visited = true;
    state.xp += 10;
    changed = true;
  }
  if (state.lastLessonId !== padded) {
    state.lastLessonId = padded;
    changed = true;
  }
  if (changed) persist();
}

export function markStageDone(id, stageKey, bonusXp = 25) {
  const rec = ensureLesson(id);
  if (!rec[stageKey]) {
    rec[stageKey] = true;
    state.xp += bonusXp;
    persist();
    return true;
  }
  return false;
}

export function markQuizResult(id, score, total) {
  const rec = ensureLesson(id);
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  let newlyPassed = false;
  if (pct > (rec.bestScore || 0)) rec.bestScore = pct;
  if (pct >= 60 && !rec.quizPassed) {
    rec.quizPassed = true;
    rec.completed = true;
    const lesson = ALL_LESSONS.find((l) => l.id === String(id).padStart(2, '0'));
    state.xp += lesson ? Math.round(lesson.xpReward * 0.5) : 60;
    newlyPassed = true;
  }
  persist();
  return { pct, newlyPassed };
}

export function markLessonCompleted(id) {
  const rec = ensureLesson(id);
  if (!rec.completed) {
    rec.completed = true;
    rec.visited = true;
    const lesson = ALL_LESSONS.find((l) => l.id === String(id).padStart(2, '0'));
    state.xp += lesson ? Math.round(lesson.xpReward * 0.4) : 50;
    persist();
    return true;
  }
  return false;
}

export function setGoalFilter(filterId) {
  state.goalFilter = filterId || 'all';
  persist();
}

export function setFreeExploreMode(enabled) {
  state.freeExploreMode = Boolean(enabled);
  persist();
}

export function markFlashcard(cardId, status) {
  state.reviewDeck = state.reviewDeck.filter((id) => id !== cardId);
  state.masteredDeck = state.masteredDeck.filter((id) => id !== cardId);
  if (status === 'review') state.reviewDeck.push(cardId);
  if (status === 'mastered') {
    state.masteredDeck.push(cardId);
    state.xp += 5;
  }
  persist();
}

export function toggleChecklistItem(itemId) {
  const next = !state.vvChecklist[itemId];
  state.vvChecklist = { ...state.vvChecklist, [itemId]: next };
  if (next) state.xp += 5;
  persist();
  return next;
}

/**
 * Conflict-free state merge for GitHub Gist cross-device sync.
 * Union of completed lessons/stages/mastered cards, newer timestamp wins for checklist & mode flags.
 */
export function mergeStates(localRaw, remoteRaw) {
  const a = sanitizeState(localRaw);
  const b = sanitizeState(remoteRaw);
  const aTime = Date.parse(a.updatedAt) || 0;
  const bTime = Date.parse(b.updatedAt) || 0;
  const newer = bTime >= aTime ? b : a;
  const older = bTime >= aTime ? a : b;

  const mergedLessons = {};
  const allKeys = new Set([...Object.keys(a.lessons), ...Object.keys(b.lessons)]);
  for (const id of allKeys) {
    const la = a.lessons[id] || {};
    const lb = b.lessons[id] || {};
    mergedLessons[id] = {
      visited: Boolean(la.visited || lb.visited),
      simDone: Boolean(la.simDone || lb.simDone),
      archDone: Boolean(la.archDone || lb.archDone),
      puzzleDone: Boolean(la.puzzleDone || lb.puzzleDone),
      quizPassed: Boolean(la.quizPassed || lb.quizPassed),
      completed: Boolean(la.completed || lb.completed),
      bestScore: Math.max(la.bestScore || 0, lb.bestScore || 0)
    };
  }

  const masteredSet = new Set([...a.masteredDeck, ...b.masteredDeck]);
  const reviewSet = new Set([...a.reviewDeck, ...b.reviewDeck].filter((id) => !masteredSet.has(id)));

  // For checklist: union checked items if newer didn't explicitly set false? Respect newer's explicit boolean, keep older's keys.
  const mergedChecklist = { ...older.vvChecklist, ...newer.vvChecklist };

  return {
    xp: Math.max(a.xp, b.xp),
    streak: Math.max(a.streak, b.streak),
    lastStudyDate: newer.lastStudyDate >= older.lastStudyDate ? newer.lastStudyDate : older.lastStudyDate,
    lastLessonId: newer.lastLessonId || older.lastLessonId || '01',
    goalFilter: newer.goalFilter || 'all',
    freeExploreMode: newer.freeExploreMode,
    lessons: mergedLessons,
    reviewDeck: [...reviewSet],
    masteredDeck: [...masteredSet],
    vvChecklist: mergedChecklist,
    updatedAt: new Date(Math.max(aTime, bTime, Date.now())).toISOString()
  };
}

export function applyMergedState(nextState) {
  state = sanitizeState(nextState);
  persist(false);
  return state;
}

export function exportStateJson() {
  return JSON.stringify(state, null, 2);
}

export function importStateJson(jsonStr) {
  const parsed = JSON.parse(jsonStr);
  state = mergeStates(state, parsed);
  persist(false);
  return state;
}

export function resetAllProgress() {
  state = defaultState();
  state.updatedAt = new Date().toISOString();
  persist(false);
}

// Theme helpers
export function getTheme() {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

export function toggleTheme() {
  if (typeof document === 'undefined') return 'light';
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  const meta = document.getElementById('meta-theme-color');
  if (meta) meta.setAttribute('content', next === 'dark' ? '#0c131d' : '#0d7c86');
  if (hasStorage()) {
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // ignore
    }
  }
  return next;
}
