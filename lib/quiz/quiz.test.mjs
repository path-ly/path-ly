// Run with: npm test (Node 22.18+ runs the TypeScript data files directly)
import test from "node:test";
import assert from "node:assert/strict";
import { ADHD_PARENTS_ITEMS as parents } from "./adhd-parents.ts";
import { ADHD_PROFESSIONALS_ITEMS as pros } from "./adhd-professionals.ts";
import { ADHD_SOURCES, ADHD_FRAMEWORK_SOURCE_IDS } from "./adhd-sources.ts";
import { scoreQuiz, outcomeOf, isWorthReview } from "./score.ts";

const answerAll = (items, pick) => Object.fromEntries(items.map((i) => [i.id, { choice: pick(i) }]));

test("all correct answers score 20/20 and 25/25", () => {
  for (const [items, total] of [[parents, 20], [pros, 25]]) {
    const s = scoreQuiz(items, answerAll(items, (i) => String(i.answer)));
    assert.deepEqual([s.correct, s.answered], [total, total]);
  }
});

test("hedged answers count by direction, with no half points", () => {
  const right = scoreQuiz(parents, answerAll(parents, (i) => `lean-${i.answer}`));
  assert.deepEqual([right.correct, right.counts["lean-correct"]], [20, 20]);
  const wrong = scoreQuiz(parents, answerAll(parents, (i) => `lean-${!i.answer}`));
  assert.deepEqual([wrong.correct, wrong.counts["lean-wrong"]], [0, 20]);
});

test("skipped statements are neither answered nor wrong", () => {
  const r = { [parents[0].id]: { choice: String(parents[0].answer) }, [parents[1].id]: { note: "x" } };
  const s = scoreQuiz(parents, r);
  assert.deepEqual([s.correct, s.answered, s.counts.skipped, s.counts["sure-wrong"]], [1, 1, 19, 0]);
  assert.equal(scoreQuiz(pros, {}).answered, 0);
});

test("the review filter keeps mistakes, hedged answers and skips", () => {
  const [i] = parents;
  assert.equal(isWorthReview(outcomeOf(i, String(i.answer))), false);
  for (const c of [String(!i.answer), `lean-${i.answer}`, `lean-${!i.answer}`, undefined])
    assert.equal(isWorthReview(outcomeOf(i, c)), true);
});

test("data: unique ids, known sources, evidence for professionals, no dashes in Hebrew copy", () => {
  const all = [...parents, ...pros];
  assert.equal(new Set(all.map((i) => i.id)).size, 45);
  for (const i of all) {
    assert.ok(i.sourceIds.length && i.sourceIds.every((id) => ADHD_SOURCES[id]), i.id);
    assert.doesNotMatch(i.statement + i.explanation + (i.evidence ?? ""), /[-–—־]/, i.id);
  }
  assert.ok(pros.every((i) => i.evidence));
  assert.ok(ADHD_FRAMEWORK_SOURCE_IDS.every((id) => ADHD_SOURCES[id]));
});
