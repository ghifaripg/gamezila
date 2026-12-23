import { test, expect } from "@playwright/test";
test("six pieces with touch events and offline reopen", async ({
  page,
  context,
  browserName,
}) => {
  test.skip(browserName !== "chromium", "Chromium touch emulation via CDP");
  await page.goto("/");
  await expect(page.getByText("Siap offline")).toBeVisible();
  await page.evaluate(() =>
    localStorage.setItem(
      "nazila-game",
      JSON.stringify({
        version: 1,
        state: {
          started: true,
          done: ["red", "round", "cat", "apple", "a", "three", "alif", "ba"],
          pieces: 6,
        },
      }),
    ),
  );
  await context.setOffline(true);
  await page.close();
  const tab = await context.newPage();
  await tab.goto("/#/play/castle/0");
  await tab.evaluate(() => document.fonts.ready);
  await tab.getByLabel("Potongan 1").tap({ trial: true });
  const client = await context.newCDPSession(tab);
  for (let i = 1; i <= 6; i++) {
    const box = await tab.getByLabel("Potongan " + i).boundingBox();
    const target = await tab.getByLabel("Tempat " + i).boundingBox();
    if (!box || !target) throw Error("Puzzle tidak terlihat");
    const x = box.x + box.width / 2,
      y = box.y + box.height / 2;
    await client.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y }],
    });
    await client.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [
        { x: target.x + target.width / 2, y: target.y + target.height / 2 },
      ],
    });
    await client.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    if (i < 6) await expect(tab.getByLabel("Tempat " + i)).toBeDisabled();
  }
  await expect(tab.getByText("Hebat, Nazila!")).toBeVisible();
});
