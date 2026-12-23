import { test, expect } from "@playwright/test";
import { questions } from "../src/data/questions";
test("profile, story, settings, collection and PNG", async ({ page }) => {
  page.setDefaultTimeout(8000);
  const tap = (name: string) =>
    page.getByRole("button", { name, exact: true }).tap();
  await page.goto("/");
  await tap("Matikan suara");
  await tap("Aktifkan suara");
  await tap("Mulai Bermain");
  await page.getByLabel("Nama").fill("Alya");
  await tap("Gaun 2");
  await tap("Mulai Petualangan");
  await expect(page.getByText(/Halo, Alya/)).toBeVisible();
  await tap("Dengarkan");
  for (const title of [/Halo, Alya/, /Lima kristal/, /Ayo temukan/]) {
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
    await tap("Lanjut");
  }
  await tap("Koleksi");
  await tap("Ubah Avatar");
  await tap("Simpan");
  await tap("Pengaturan");
  await page.getByLabel("Musik").uncheck();
  await page.getByText("Pasang di iPhone").tap();
  await tap("Ruang Orang Tua");
  await page.getByPlaceholder("Jawaban").fill("13");
  await page.getByLabel("Puzzle").selectOption("6");
  await tap("Reset progres");
  await tap("Batal");
  await tap("Kembali");
  await tap("Selesai");
  await page.evaluate(
    (ids) => {
      const data = JSON.parse(localStorage.getItem("nazila-game")!);
      data.state.done = ids;
      data.state.date = "23 Desember 2026";
      localStorage.setItem("nazila-game", JSON.stringify(data));
    },
    questions.map((q) => q.id),
  );
  await page.reload();
  await tap("Lanjut Bermain");
  await tap("Koleksi");
  await tap("Sertifikat");
  await expect(page.locator("canvas")).toHaveAccessibleName(/Alya/);
  await expect
    .poll(() =>
      page
        .locator("canvas")
        .evaluate(
          (c) =>
            (c as HTMLCanvasElement).getContext("2d")!.getImageData(2, 2, 1, 1)
              .data[3],
        ),
    )
    .toBe(255);
  const download = page.waitForEvent("download", { timeout: 8000 });
  await tap("Simpan Gambar");
  expect((await download).suggestedFilename()).toBe("Sertifikat.png");
  await tap("Kembali ke Peta");
  await tap("Pengaturan");
  await expect(page.getByLabel("Musik")).not.toBeChecked();
});
