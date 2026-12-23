import { test, expect } from "vitest";
import { available, award, progress } from "../src/stores/game";
import { questions, tasks } from "../src/data/questions";
import { maps } from "../src/data/maps";
test("campaign", () => {
  expect(maps).toHaveLength(5);
  expect(questions).toHaveLength(10);
  expect(new Set(questions.map((q) => q.topic)).size).toBeGreaterThanOrEqual(8);
  expect(new Set(questions.map((q) => q.id)).size).toBe(10);
  for (const q of questions)
    if (q.kind !== "puzzle") expect(q.choices).toContain(q.answer);
});
test("gates and stable rewards", () => {
  let done: string[] = [];
  expect(award(done, "cat")).toEqual([]);
  maps.forEach((m, i) => {
    expect(available(done, i)).toBe(true);
    const qs = tasks(m.id);
    expect(qs).toHaveLength(2);
    for (const q of qs) {
      expect(available(done, i + 1)).toBe(false);
      done = award(done, q.id);
      expect(award(done, q.id)).toBe(done);
    }
    expect(progress(done).crystals.length).toBe(i + 1);
  });
  expect(progress([...done, "retired"])).toMatchObject({
    stars: 10,
    won: true,
  });
});
