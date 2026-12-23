// Simplified pitched animal calls, not field recordings.
import "./music.mjs";
import { render } from "./music.mjs";
for (const [id, duration, tones] of [
  ["kucing", 1.1, [[0, 0.96, 510, 310, 265]]],
  ["sapi", 1.65, [[0, 1.5, 127, 90, 21]]],
  [
    "ayam",
    1.6,
    [
      [0, 0.19, 540, 640, 60],
      [0.19, 0.2, 590, 710, 40],
      [0.4, 0.22, 570, 700, 50],
      [0.63, 0.9, 680, 530, 70],
    ],
  ],
]) {
  let phase = 0;
  render(id, duration, (t) => {
    for (const [start, length, a, b, bend] of tones) {
      const k = (t - start) / length;
      if (k < 0 || k > 1) continue;
      phase +=
        (2 *
          Math.PI *
          (a +
            (b - a) * k +
            bend * Math.sin(1.25 * Math.PI * k) +
            5 * Math.sin(44 * t))) /
        22050;
      return (
        Math.sin(Math.PI * k) ** 0.55 *
        (Math.sin(phase) +
          0.41 * Math.sin(2 * phase) +
          0.23 * Math.sin(3 * phase) +
          0.16 * Math.sin(5 * phase))
      );
    }
    return 0;
  });
}
