import { ALL_LESSONS, WORLDS } from '../src/data/index.js';
import { BODY_ATLAS_ZONES } from '../src/data/body-atlas-data.js';
import {
  PUBLICATIONS,
  OUTPUT_CHEATSHEET,
  DEBUG_CLINIC,
  VV_CHECKLIST,
  OFFICIAL_WEBCASTS,
  PRIVATE_FOLDERS
} from '../src/data/research-data.js';

const errors = [];

function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

assert(WORLDS.length === 5, `Expected 5 worlds, got ${WORLDS.length}`);
assert(ALL_LESSONS.length === 21, `Expected 21 lessons, got ${ALL_LESSONS.length}`);

const worldLessonIds = WORLDS.flatMap((w) => w.lessonIds);
assert(worldLessonIds.length === 21, `WORLDS total lessonIds should be 21, got ${worldLessonIds.length}`);

const seenIds = new Set();
for (const lesson of ALL_LESSONS) {
  const tag = `Lesson ${lesson.id}`;
  assert(Boolean(lesson.id && /^\d{2}$/.test(lesson.id)), `${tag}: invalid id`);
  assert(!seenIds.has(lesson.id), `${tag}: duplicate id`);
  seenIds.add(lesson.id);

  assert(lesson.world >= 1 && lesson.world <= 5, `${tag}: invalid world`);
  assert(Boolean(lesson.title && lesson.subtitle), `${tag}: missing title/subtitle`);
  assert(lesson.estimatedMinutes > 0, `${tag}: invalid estimatedMinutes`);
  assert(lesson.xpReward > 0, `${tag}: invalid xpReward`);
  assert(Array.isArray(lesson.tags) && lesson.tags.length >= 2, `${tag}: need >= 2 tags`);
  assert(Boolean(lesson.diagramType), `${tag}: missing diagramType`);

  assert(Array.isArray(lesson.microCards) && lesson.microCards.length === 3, `${tag}: expected 3 microCards`);
  for (const card of lesson.microCards || []) {
    assert(Boolean(card.tag && card.title && card.body), `${tag}: incomplete microCard`);
    assert(Array.isArray(card.bullets) && card.bullets.length >= 2 && card.bullets.length <= 4, `${tag}: microCard bullets should be 2-4`);
  }

  assert(lesson.pitfallCard && lesson.pitfallCard.title && lesson.pitfallCard.mistake && lesson.pitfallCard.fix, `${tag}: incomplete pitfallCard`);
  assert(lesson.deepDive && lesson.deepDive.title && Array.isArray(lesson.deepDive.items) && lesson.deepDive.items.length >= 1, `${tag}: incomplete deepDive`);

  assert(lesson.flowSimulator && Array.isArray(lesson.flowSimulator.nodes) && lesson.flowSimulator.nodes.length >= 3, `${tag}: flowSimulator needs >= 3 nodes`);
  assert(Array.isArray(lesson.flowSimulator?.scenarios) && lesson.flowSimulator.scenarios.length >= 2, `${tag}: flowSimulator needs >= 2 scenarios`);

  const rc = lesson.reviewerChallenge;
  assert(rc && rc.question && Array.isArray(rc.options) && rc.options.length === 3, `${tag}: reviewerChallenge needs 3 options`);
  assert(rc?.options?.filter((o) => o.isBest).length === 1, `${tag}: reviewerChallenge needs exactly 1 isBest option`);
  assert(Boolean(rc?.methodsSnippet), `${tag}: reviewerChallenge missing methodsSnippet`);

  const cp = lesson.codePuzzle;
  assert(cp && cp.title && ['anyscript', 'python'].includes(cp.language), `${tag}: invalid codePuzzle language`);
  assert(Array.isArray(cp?.blocks) && cp.blocks.length >= 3, `${tag}: codePuzzle needs >= 3 blocks`);
  assert(Array.isArray(cp?.answerOrder) && cp.answerOrder.length === cp.blocks.length, `${tag}: codePuzzle answerOrder length mismatch`);

  assert(Array.isArray(lesson.flashcards) && lesson.flashcards.length >= 3, `${tag}: need >= 3 flashcards`);
  assert(Array.isArray(lesson.quiz) && lesson.quiz.length >= 2, `${tag}: need >= 2 quiz items`);
  for (const q of lesson.quiz || []) {
    assert(q.options?.length >= 3 && q.answerIndex >= 0 && q.answerIndex < q.options.length, `${tag}: invalid quiz item`);
  }

  assert(Array.isArray(lesson.localFiles) && lesson.localFiles.length >= 1, `${tag}: need >= 1 localFile`);
  assert(Array.isArray(lesson.officialLinks) && lesson.officialLinks.length >= 2, `${tag}: need >= 2 officialLinks`);
}

for (const id of worldLessonIds) {
  assert(seenIds.has(id), `World references missing lesson id: ${id}`);
}

assert(BODY_ATLAS_ZONES.length === 6, `Expected 6 Body Atlas zones, got ${BODY_ATLAS_ZONES.length}`);
assert(PUBLICATIONS.length >= 16, `Expected >= 16 publications, got ${PUBLICATIONS.length}`);
assert(OUTPUT_CHEATSHEET.length >= 4, `Expected >= 4 output cheatsheet groups`);
assert(DEBUG_CLINIC.length >= 10, `Expected >= 10 debug clinic items, got ${DEBUG_CLINIC.length}`);
assert(VV_CHECKLIST.length >= 18, `Expected >= 18 V&V checklist items, got ${VV_CHECKLIST.length}`);
assert(OFFICIAL_WEBCASTS.length >= 5, `Expected >= 5 official webcast/resource items`);
assert(PRIVATE_FOLDERS.length === 3, `Expected 3 private folders, got ${PRIVATE_FOLDERS.length}`);

if (errors.length > 0) {
  console.error(`❌ Content validation failed with ${errors.length} error(s):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(`✓ Validated ${WORLDS.length} worlds, ${ALL_LESSONS.length} lessons, ${BODY_ATLAS_ZONES.length} atlas zones, ${PUBLICATIONS.length} papers, ${DEBUG_CLINIC.length} debug items, ${VV_CHECKLIST.length} checklist items.`);
