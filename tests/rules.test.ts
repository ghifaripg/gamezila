import { spokenText } from "../src/data/recordings";
import { test, expect } from "vitest";
import { available, award, progress, migrateLegacy } from "../src/stores/game";
import { questions, tasks } from "../src/data/questions";
import { maps } from "../src/data/maps";
test("old progress keeps access but earns no extra stars", () => {
  const done = migrateLegacy(["red", "round", "cat"]);
  expect(available(done, 1)).toBe(true);
  expect(available(done, 2)).toBe(false);
  expect(progress(done).stars).toBe(3);
});
test("one lowercase letter without descriptive labels", () => {
  for (const char of "ABCDEFGHIJKLMNOPQRSTUVWXYZ")
    expect(spokenText(char)).toBe(char.toLowerCase());
  expect(spokenText("Cari huruf A!")).toBe("a");
});
test("campaign", () => {
  expect(maps).toHaveLength(5);
  expect(questions).toHaveLength(60);
  expect(new Set(questions.map((q) => q.topic)).size).toBeGreaterThanOrEqual(8);
  expect(new Set(questions.map((q) => q.id)).size).toBe(60);
  for (const q of questions)
    if (q.kind !== "puzzle") {
      expect(q.choices).toContain(q.answer);
      expect(new Set(q.choices).size, q.id).toBe(3);
    }
});
test("gates and stable rewards", () => {
  let done: string[] = [];
  expect(award(done, "cat")).toEqual([]);
  maps.forEach((m, i) => {
    expect(available(done, i)).toBe(true);
    const qs = tasks(m.id);
    expect(qs).toHaveLength(12);
    for (const q of qs) {
      expect(available(done, i + 1)).toBe(false);
      done = award(done, q.id);
      expect(award(done, q.id)).toBe(done);
    }
    expect(progress(done).crystals.length).toBe(i + 1);
  });
  expect(progress([...done, "retired"])).toMatchObject({
    stars: 60,
    won: true,
  });
});
