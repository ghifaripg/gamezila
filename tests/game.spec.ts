import { test, expect } from "@playwright/test";
import { maps } from "../src/data/maps";
import { label, tasks } from "../src/data/questions";
test("full adventure", async ({ page, context, browserName }) => {
  test.setTimeout(300000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.setDefaultTimeout(7000);
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  const tap = async (name: string) => button(name).tap();
  await page.goto("/");
  await tap("Mulai Bermain");
  await tap("Mulai Petualangan");
  await tap("Lewati");
  await expect(button(maps[1].name)).toBeDisabled();
  for (const [j, m] of maps.entries()) {
    await tap(m.name);
    await tap("Mulai");
    for (const q of tasks(m.id)) {
      await tap("Ayo Main");
      await expect(
        page.getByRole("heading", { name: q.prompt, exact: true }),
      ).toBeVisible();
      if (q.kind === "puzzle") {
        for (let i = 1; i <= 4; i++) {
          await tap("Potongan " + i);
          await tap("Tempat " + i);
        }
      } else {
        if (q.id === "red") {
          await tap("kuning");
          await tap("biru");
          await expect(page.locator(".hint")).toHaveCount(1);
          await expect(button("Koleksi 0 bintang")).toBeVisible();
        }
        await tap(label(q.answer));
      }
      await tap("Lanjut");
      if (q.id === "red") {
        await page.reload();
        await expect(button("Koleksi 1 bintang")).toBeVisible();
      }
    }
    if (j === 4) await tap("Rayakan");
    else await tap("Kembali ke Peta");
  }
  await tap("Lihat Sertifikat");
  await expect(page.locator("canvas")).toBeVisible();
  await tap("Kembali ke Peta");
  await tap(maps[0].name);
  await tap("Main Lagi");
  await tap("Ayo Main");
  await expect(
    page.getByRole("heading", { name: "Mana bunga merah?" }),
  ).toBeVisible();
  await tap("merah");
  await expect(button("Koleksi 60 bintang")).toBeVisible();
  await tap("Peta");
  await tap("Beranda");
  await expect(page.getByText("Siap offline")).toBeVisible();
  if (browserName === "chromium" || browserName === "webkit") {
    await context.setOffline(true);
    await page.reload();
  }
  await tap("Lanjut Bermain");
  await expect(button("Koleksi 60 bintang")).toBeVisible();
  await tap("Pengaturan");
  await tap("Ruang Orang Tua");
  await page.getByPlaceholder("Jawaban").fill("13");
  await tap("Reset progres");
  await tap("Ya, hapus progres");
  await expect(button("Mulai Bermain")).toBeVisible();
  expect(errors).toEqual([]);
});
test("puzzle drag", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "nazila-game",
      JSON.stringify({
        version: 1,
        state: {
          started: true,
          done: ["red", "round", "cat", "apple", "a", "three", "alif", "ba"],
          pieces: 8,
        },
      }),
    ),
  );
  await page.goto("/#/play/castle/0");
  await page.reload();
  const slot = page.getByLabel("Tempat 1");
  await page.getByLabel("Potongan 1").dragTo(slot);
  await expect(slot).toBeDisabled();
});
