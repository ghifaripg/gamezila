import { test, expect } from "@playwright/test";
import { hijaiyah } from "../src/data/extra";
import { recordings } from "../src/data/recordings";
test("playback offline for Lili, animals and Arabic letters", async ({
  page,
  context,
}) => {
  await page.addInitScript(() => {
    if (typeof AudioBufferSourceNode === "undefined") {
      const originalPlay = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        if (this.src.endsWith(".mp3"))
          this.addEventListener(
            "playing",
            () => {
              document.body.dataset.sounds =
                (document.body.dataset.sounds || "") + "x";
            },
            { once: true },
          );
        return originalPlay.call(this);
      };
      return;
    }
    const original = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (
        this.buffer &&
        this.buffer.duration > 0.4 &&
        this.buffer.duration < 10
      ) {
        const history = document.body.dataset.sounds || "";
        document.body.dataset.sounds = history + "x";
      }
      return original.apply(this, args);
    };
  });
  await page.goto("/");
  await expect(page.getByText("Siap offline")).toBeVisible({ timeout: 20000 });
  await page.evaluate(() =>
    localStorage.setItem(
      "nazila-game",
      JSON.stringify({
        version: 1,
        state: {
          started: true,
          done: ["red", "round", "cat", "apple", "a", "three"],
        },
      }),
    ),
  );
  await context.setOffline(true);
  await page.reload();
  await page.getByText("Lanjut Bermain").tap();
  await expect(page.getByText("Peta Kerajaan Pelangi")).toBeVisible();
  await page.goto("/#/learn/forest/0");
  const count = () =>
    page.evaluate(() => document.body.dataset.sounds?.length ?? 0);
  await expect.poll(count).toBeGreaterThan(0);
  async function tapSound(name: string) {
    const previous = await count();
    await page.getByRole("button", { name, exact: true }).tap();
    await expect.poll(count, { message: name }).toBeGreaterThan(previous);
  }
  for (const id of ["kucing", "sapi", "ayam"]) await tapSound(id);
  await tapSound("Nama hewan");
  await page.getByText("Ayo Main").tap();
  await expect(page.getByText("Suara hewan")).toBeVisible();
  await tapSound("Suara hewan");
  await page.goto("/#/learn/moon/0");
  await expect(page.getByText("Yuk, kenali hijaiyah!")).toBeVisible();
  for (const id of ["Alif", "Ba", "Ta"]) await tapSound(id);
  await page.getByText("Ayo Main").tap();
  await expect(page.getByText("Mana huruf Alif?")).toBeVisible();
  await tapSound("Dengarkan");
  const srcs = [...new Set(Object.values(recordings))];
  const failures = await page.evaluate(async (paths) => {
    if (typeof AudioContext === "undefined") {
      const missing: string[] = [];
      for (const path of paths) {
        const r = await fetch(path);
        if (!r.ok || (await r.arrayBuffer()).byteLength < 1000)
          missing.push(path);
      }
      return missing;
    }
    const ac = new AudioContext();
    const bad = [];
    for (const url of paths) {
      try {
        const buf = await ac.decodeAudioData(
          await (await fetch(url)).arrayBuffer(),
        );
        if (
          buf.duration < 0.3 ||
          !buf.getChannelData(0).some((v) => Math.abs(v) > 0.02)
        )
          bad.push(url);
      } catch {
        bad.push(url);
      }
    }
    await ac.close();
    return bad;
  }, srcs);
  expect(failures).toEqual([]);
  expect(hijaiyah.length).toBe(12);
});
