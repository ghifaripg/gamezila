import { hijaiyah } from "./extra";
const lines: Record<string, string> = {
  "Ayo temukan lima kristal agar pelangi bersinar lagi!": "quest",
  "Hebat, Nazila!": "happy",
  "Wah, kamu pintar sekali!": "bravo",
  "Yuk, coba lagi!": "again",
  "Lili bantu, ya!": "help",
  "Yuk, kenali hewan!": "animal",
  "Yuk, kenali buah!": "fruit",
  "Yuk, kenali warna!": "color",
  "Yuk, kenali bentuk!": "shape",
  "Yuk, kenali angka!": "count",
  "Yuk, kenali alfabet!": "alpha",
  "Yuk, kenali hijaiyah!": "arab",
  "Yuk, kenali pola!": "pattern",
  "Ayo cari!": "find",
  "Apa yang berikutnya?": "next",
  "Mana bentuk yang sama?": "same",
  "Susun gambar peri!": "fairy",
  kucing: "cat",
  sapi: "cow",
  ayam: "hen",
  apel: "apple",
  anggur: "grapes",
  pisang: "banana",
  merah: "red",
  biru: "blue",
  lingkaran: "circle",
  persegi: "square",
  segitiga: "triangle",
};
export const recordings: Record<string, string> = Object.fromEntries(
  Object.entries(lines).map(([text, id]) => [
    text,
    "/assets/audio/lili/" + id + ".mp3",
  ]),
);
for (const [ch, name, id] of hijaiyah) {
  const src = "/assets/audio/hijaiyah/" + id + ".mp3";
  recordings[ch] = recordings["Mana huruf " + name + "?"] = src;
}
export function spokenText(text: string) {
  return (text.match(/^Cari huruf ([A-Z])!$/)?.[1] ?? text).replace(
    /^[A-Z]$/,
    (letter) => letter.toLowerCase(),
  );
}
