import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync("public/assets/audio", { recursive: true });
const rate = 22050;
export function render(name, seconds, fn) {
  let length = Math.round(seconds * rate),
    b = Buffer.alloc(44 + 2 * length);
  b.write("RIFF");
  b.writeUInt32LE(b.length - 8, 4);
  b.write("WAVEfmt ", 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write("data", 36);
  b.writeUInt32LE(length * 2, 40);
  for (let i = 0; i < length; i++)
    b.writeInt16LE(
      Math.round(
        14000 * fn(i / rate) * Math.min(1, ((length - i) / rate) * 10),
      ),
      44 + i * 2,
    );
  writeFileSync("public/assets/audio/" + name + ".wav", b);
}
function bell(t, n) {
  if (t < 0) return 0;
  let phase = 2 * Math.PI * t * 440 * 2 ** ((n - 69) / 12);
  return (
    Math.min(1, t * 65) *
    Math.exp(-3 * t) *
    (Math.sin(phase) +
      0.19 * Math.sin(2.003 * phase) +
      0.08 * Math.sin(3 * phase))
  );
}
let melody = [
  72, 76, 79, 83, 84, 79, 76, 74, 69, 72, 76, 79, 81, 76, 72, 67, 65, 69, 72,
  76, 79, 76, 74, 72, 67, 71, 74, 79, 76, 74, 72, 67,
];
render("music", 16, (t) =>
  melody.reduce(
    (sum, n, i) =>
      sum +
      bell(t - i * 0.5, n) * 0.45 +
      (i % 4 === 0 ? bell(t - i * 0.5, n - 12) * 0.48 : 0),
    0,
  ),
);
for (let [name, notes] of Object.entries({
  tap: [79],
  yes: [72, 76, 79],
  star: [84, 88],
  gem: [72, 76, 79, 83, 84, 91],
}))
  render(name, name === "tap" ? 0.16 : 1.5, (t) =>
    notes.reduce((sum, n, i) => sum + 0.55 * bell(t - i * 0.14, n), 0),
  );
