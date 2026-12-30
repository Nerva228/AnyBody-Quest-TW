import {
  REPO_BASE_URL,
  PRIVATE_MATERIALS_REPO_URL,
  LOCAL_ANYBODY_ROOT,
  OFFICIAL_LINKS,
  WORLDS,
  GOAL_SHORTCUTS,
  RANKS,
  BADGES
} from './curriculum-meta.js';
import { LESSONS_W1 } from './lessons-w1.js';
import { LESSONS_W2 } from './lessons-w2.js';
import { LESSONS_W3 } from './lessons-w3.js';
import { LESSONS_W4 } from './lessons-w4.js';
import { LESSONS_W5 } from './lessons-w5.js';

export {
  REPO_BASE_URL,
  PRIVATE_MATERIALS_REPO_URL,
  LOCAL_ANYBODY_ROOT,
  OFFICIAL_LINKS,
  WORLDS,
  GOAL_SHORTCUTS,
  RANKS,
  BADGES
};

export const ALL_LESSONS = [
  ...LESSONS_W1,
  ...LESSONS_W2,
  ...LESSONS_W3,
  ...LESSONS_W4,
  ...LESSONS_W5
];

export const ALL_FLASHCARDS = ALL_LESSONS.flatMap((lesson) =>
  lesson.flashcards.map((card, idx) => ({
    id: `${lesson.id}-${idx}`,
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    world: lesson.world,
    ...card
  }))
);

export function getLessonById(id) {
  const padded = String(id).padStart(2, '0');
  return ALL_LESSONS.find((l) => l.id === padded) || null;
}

export function getAdjacentLessons(id) {
  const padded = String(id).padStart(2, '0');
  const idx = ALL_LESSONS.findIndex((l) => l.id === padded);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_LESSONS[idx - 1] : null,
    next: idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null
  };
}
