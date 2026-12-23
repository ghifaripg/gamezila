import type { Question } from "./questions";
export const hijaiyah = [
  ["ا", "Alif", "alif", "Tegak seperti tongkat."],
  ["ب", "Ba", "baa", "Satu titik di bawah."],
  ["ت", "Ta", "taa", "Dua titik di atas."],
  ["ث", "Tsa", "thaa", "Tiga titik di atas."],
  ["ج", "Jim", "jiim", "Satu titik di dalam perut."],
  ["ح", "Ha", "haa", "Perutnya bulat tanpa titik."],
  ["خ", "Kha", "khaa", "Satu titik di atas perut."],
  ["د", "Dal", "daal", "Bengkok kecil tanpa titik."],
  ["ذ", "Dzal", "thaal", "Seperti Dal dengan satu titik."],
  ["ر", "Ra", "raa", "Melengkung turun tanpa titik."],
  ["ز", "Zai", "zaay", "Seperti Ra dengan satu titik."],
  ["س", "Sin", "siin", "Ada tiga gigi kecil."],
];
export const more: Question[] = [];
function add(
  map: string,
  topic: string,
  kind: Exclude<Question["kind"], "puzzle">,
  id: string,
  prompt: string,
  hint: string,
  answer: string,
  other: string[],
  show?: string[],
) {
  const choices = [...other];
  choices.splice((more.length * 2 + 1) % 3, 0, answer);
  more.push({ id, map, topic, kind, prompt, hint, answer, choices, show });
}
const flowers = ["kuning", "biru", "hijau", "ungu", "jingga"];
const shapes = ["persegi", "segitiga", "bintang", "hati", "oval"];
flowers.forEach((color, i) => {
  add(
    "garden",
    "Warna",
    "picture",
    "flower-" + color,
    "Mana bunga " + color + "?",
    [
      "Seperti pisang.",
      "Seperti langit.",
      "Seperti daun.",
      "Seperti anggur.",
      "Seperti jeruk.",
    ][i],
    color,
    [flowers[(i + 1) % 5], "merah"],
  );
  const shape = shapes[i];
  add(
    "garden",
    "Bentuk",
    "match",
    "shape-" + shape,
    "Mana bentuk yang sama?",
    [
      "Empat sisi sama panjang.",
      "Tiga ujung.",
      "Lima ujung runcing.",
      "Dua lengkungan di atas.",
      "Bulat panjang seperti telur.",
    ][i],
    shape,
    [shapes[(i + 2) % 5], "lingkaran"],
    [shape],
  );
});
add(
  "forest",
  "Hewan",
  "animal",
  "cow",
  "Siapa yang bersuara muu?",
  "Cari yang punya bercak.",
  "sapi",
  ["ayam", "kucing"],
);
add(
  "forest",
  "Buah",
  "picture",
  "banana",
  "Mana buah pisang?",
  "Panjang dan kuning.",
  "pisang",
  ["apel", "anggur"],
);
add(
  "forest",
  "Hewan",
  "animal",
  "rooster",
  "Siapa yang berkokok?",
  "Ada jengger merah.",
  "ayam",
  ["sapi", "kucing"],
);
add(
  "forest",
  "Buah",
  "picture",
  "grapes",
  "Mana buah anggur?",
  "Banyak bulatan ungu.",
  "anggur",
  ["pisang", "apel"],
);
add(
  "forest",
  "Hewan",
  "picture",
  "bunny",
  "Mana kelinci?",
  "Dua telinga panjang.",
  "kelinci",
  ["kucing", "ayam"],
);
add(
  "forest",
  "Buah",
  "picture",
  "yellow-fruit",
  "Buah mana yang kuning?",
  "Cari pisang.",
  "pisang",
  ["anggur", "apel"],
);
add(
  "forest",
  "Hewan",
  "picture",
  "spots",
  "Siapa yang punya bercak?",
  "Cari sapi.",
  "sapi",
  ["kelinci", "ayam"],
);
add(
  "forest",
  "Buah",
  "picture",
  "red-fruit",
  "Buah mana yang merah?",
  "Cari apel.",
  "apel",
  ["anggur", "pisang"],
);
add(
  "forest",
  "Hewan",
  "picture",
  "whiskers",
  "Siapa yang punya kumis?",
  "Cari kucing.",
  "kucing",
  ["sapi", "ayam"],
);
add(
  "forest",
  "Buah",
  "picture",
  "purple-fruit",
  "Buah mana yang ungu?",
  "Cari anggur.",
  "anggur",
  ["apel", "pisang"],
);
[1, 2, 4, 5, 6].forEach((n, i) => {
  const ch = "BCDEF"[i];
  add(
    "sky",
    "Alfabet",
    "letter",
    "letter-" + ch,
    "Cari huruf " + ch + "!",
    [
      "Dua perut.",
      "Seperti bulan sabit.",
      "Satu perut besar.",
      "Tiga garis mendatar.",
      "Seperti E tanpa garis bawah.",
    ][i],
    ch,
    ["AABBC"[i], "DFEHA"[i]],
  );
  add(
    "sky",
    "Angka",
    "count",
    "count-" + n,
    "Ada berapa kupu-kupu?",
    "Hitung pelan-pelan sampai " + n + ".",
    String(n),
    [String(n + 1), String(n === 1 ? 3 : n - 1)],
    Array(n).fill("kupu-kupu"),
  );
});
hijaiyah.slice(2).forEach(([ch, name, key, hint], i) => {
  const pals = [
    [1, 3],
    [1, 2],
    [5, 6],
    [4, 6],
    [4, 5],
    [8, 0],
    [7, 6],
    [10, 0],
    [9, 7],
    [1, 9],
  ][i];
  add(
    "moon",
    "Hijaiyah",
    "arabic",
    "arab-" + key,
    "Mana huruf " + name + "?",
    hint,
    ch,
    pals.map((j) => hijaiyah[j][0]),
  );
});
const pairs = [
  ["apel", "pisang", "anggur"],
  ["bulan", "bintang", "awan"],
  ["merah", "biru", "kuning"],
  ["kucing", "ayam", "sapi"],
  ["lingkaran", "persegi", "segitiga"],
  ["kelinci", "bunga", "kupu-kupu"],
  ["kastil", "bulan", "bintang"],
  ["hati", "bintang", "oval"],
];
pairs.forEach(([a, b, c], i) => {
  const seq =
    i < 3 ? [a, b, a, b, a] : i < 6 ? [a, a, b, a, a, b] : [a, b, b, a, b, b];
  if (i % 2) seq.reverse();
  if (i % 2 && i < 3) seq.unshift(b);
  const answer = seq.pop()!;
  add(
    "castle",
    "Pola",
    "pattern",
    "pattern-" + a,
    "Apa yang berikutnya?",
    seq.join(", ") + "…",
    answer,
    [answer === a ? b : a, c],
    [...seq, "?"],
  );
  if (i === 1 || i === 5)
    more.push({
      map: "castle",
      topic: "Puzzle",
      kind: "puzzle",
      id: "puzzle-" + a,
      prompt: i === 1 ? "Susun gambar taman!" : "Susun gambar kerajaan!",
      hint: "Ketuk satu potongan, lalu ketuk tempatnya.",
      image: i === 1 ? "/assets/portrait.webp" : "/assets/kingdom.webp",
    });
});
