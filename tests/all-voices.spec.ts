import { test, expect } from "@playwright/test";
import { maps } from "../src/data/maps";
import { questions, tasks } from "../src/data/questions";
test("all 60 questions start audio offline without system voices", async ({
  page,
  context,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "speechSynthesis", {
      value: undefined,
      configurable: true,
    });
    const mark = () => {
      document.body.dataset.plays = String(
        Number(document.body.dataset.plays || 0) + 1,
      );
    };
    if (typeof AudioBufferSourceNode === "undefined") {
      const original = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        if (this.src.endsWith(".mp3"))
          this.addEventListener("playing", mark, { once: true });
        return original.call(this);
      };
    } else {
      const start = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (...args) {
        if (
          this.buffer &&
          this.buffer.duration > 0.45 &&
          this.buffer.duration < 10 &&
          this.buffer.getChannelData(0).some((n) => Math.abs(n) > 0.02)
        )
          mark();
        return start.apply(this, args);
      };
    }
  });
  await page.goto("/");
  await expect(page.getByText("Siap offline")).toBeVisible({ timeout: 20000 });
  await page.evaluate(
    (ids) =>
      localStorage.setItem(
        "nazila-game",
        JSON.stringify({
          version: 2,
          state: { started: true, music: false, done: ids },
        }),
      ),
    questions.map((q) => q.id),
  );
  await context.setOffline(true);
  await page.reload();
  await page.getByText("Lanjut Bermain").tap();
  await expect(page.getByText("Peta Kerajaan Pelangi")).toBeVisible();
  const count = () =>
    page.evaluate(() => Number(document.body.dataset.plays || 0));
  for (const m of maps) {
    for (const [index, q] of tasks(m.id).entries()) {
      const before = await count();
      await page.goto("/#/play/" + m.id + "/" + index);
      await expect(
        page.getByRole("heading", { name: q.prompt, exact: true }),
      ).toBeVisible();
      await expect.poll(count, { message: q.id }).toBeGreaterThan(before);
      if (index === 0) {
        const initial = await count();
        await page.getByRole("button", { name: "Petunjuk" }).tap();
        await expect
          .poll(count, { message: q.id + " hint" })
          .toBeGreaterThan(initial);
      }
    }
  }
});
