import { hijaiyah } from "./extra";
import { maps } from "./maps";
import { story } from "./gameConfig";
import { questions } from "./questions";

export const narration = (id: string) => "/assets/audio/lili-id/" + id + ".mp3";
const cues: Record<string, string> = {
  "Mana bunga merah?": "merah",
  "Mana bunga biru?": "biru",
  "Mana bunga kuning?": "kuning",
  "Mana bentuk yang sama?": "sama",
  "Mana buah apel?": "apel",
  "Mana buah anggur?": "anggur",
  "Mana buah pisang?": "pisang",
  "Buah mana yang kuning?": "buahkuning",
  "Buah mana yang merah?": "buahmerah",
  "Susun gambar peri!": "peri",
  "Susun gambar taman!": "taman",
  "Apa yang berikutnya?": "pola",
  "Hebat, Nazila!": "nice",
  "Wah, kamu pintar sekali!": "yes",
  "Yuk, coba lagi!": "retry",
  "Lili bantu, ya!": "help",
  "Ketuk satu potongan, lalu ketuk tempatnya.": "tap",
  "Yuk, kenali hijaiyah!": "moon",
  "Yuk, kenali alfabet!": "sky",
  "Yuk, kenali angka!": "sky",
  "Yuk, kenali pola!": "castle",
  "Yuk, kenali warna!": "garden",
  "Yuk, kenali bentuk!": "tap",
  "Yuk, kenali hewan!": "tap",
  "Yuk, kenali buah!": "tap",
  [story[1]]: "story",
  [story[2]]: "quest",
};
for (const map of maps) {
  cues[map.mission] = map.id;
  cues["Kita berhasil! Kristal " + map.gem + " bersinar!"] = "gem";
}
for (const q of questions) if (q.kind === "animal") cues[q.prompt] = "dengar";

export const recordings: Record<string, string> = Object.fromEntries(
  Object.entries(cues).map(([text, id]) => [text, narration(id)]),
);
const words: Record<string, string> = {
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
for (const [word, id] of Object.entries(words))
  recordings[word] = "/assets/audio/lili/" + id + ".mp3";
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
