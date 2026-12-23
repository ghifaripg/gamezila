import { more, hijaiyah } from "./extra";
export type ChoiceKind =
  "picture" | "animal" | "count" | "letter" | "arabic" | "match" | "pattern";
type Base = {
  id: string;
  map: string;
  topic: string;
  prompt: string;
  hint: string;
  audio?: string;
};
export type Question = Base &
  (
    | {
        kind: ChoiceKind;
        choices: string[];
        answer: string;
        show?: string[];
        lesson?: string[];
      }
    | { kind: "puzzle"; image: string }
  );
export const names: Record<string, string> = Object.fromEntries(
  hijaiyah.map(([ch, name]) => [ch, name]),
);
export const questions: Question[] = [
  {
    id: "red",
    map: "garden",
    topic: "Warna",
    kind: "picture",
    prompt: "Mana bunga merah?",
    choices: ["kuning", "merah", "biru"],
    answer: "merah",
    hint: "Cari warna seperti apel merah.",
  },
  {
    id: "round",
    map: "garden",
    topic: "Bentuk",
    kind: "match",
    prompt: "Mana bentuk yang sama?",
    show: ["lingkaran"],
    choices: ["segitiga", "persegi", "lingkaran"],
    answer: "lingkaran",
    hint: "Bulat seperti bola.",
  },
  {
    id: "cat",
    map: "forest",
    topic: "Hewan",
    kind: "animal",
    prompt: "Siapa yang bersuara meong?",
    choices: ["kucing", "sapi", "ayam"],
    answer: "kucing",
    hint: "Kucing punya kumis.",
  },
  {
    id: "apple",
    map: "forest",
    topic: "Buah",
    kind: "picture",
    prompt: "Mana buah apel?",
    choices: ["anggur", "apel", "pisang"],
    answer: "apel",
    hint: "Apel ini bulat dan merah.",
  },
  {
    id: "a",
    map: "sky",
    topic: "Alfabet",
    kind: "letter",
    prompt: "Cari huruf A!",
    choices: ["B", "C", "A"],
    answer: "A",
    lesson: [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"],
    hint: "Lihat dua kaki dan garis di tengah.",
  },
  {
    id: "three",
    map: "sky",
    topic: "Angka",
    kind: "count",
    prompt: "Ada berapa kupu-kupu?",
    show: Array(3).fill("kupu-kupu"),
    choices: ["2", "3", "4"],
    answer: "3",
    lesson: Array.from({ length: 10 }, (_, i) => String(i + 1)),
    hint: "Satu, dua, tiga!",
  },
  {
    id: "alif",
    map: "moon",
    topic: "Hijaiyah",
    kind: "arabic",
    prompt: "Mana huruf Alif?",
    choices: ["ا", "ب", "ت"],
    answer: "ا",
    hint: "Tegak seperti tongkat.",
  },
  {
    id: "ba",
    map: "moon",
    topic: "Hijaiyah",
    kind: "arabic",
    prompt: "Mana huruf Ba?",
    choices: ["ث", "ت", "ب"],
    answer: "ب",
    hint: "Ada satu titik di bawah.",
  },
  {
    id: "fairy",
    map: "castle",
    topic: "Puzzle",
    kind: "puzzle",
    prompt: "Susun gambar peri!",
    image: "/assets/puzzle.webp",
    hint: "Ketuk satu potongan, lalu ketuk tempatnya.",
  },
  {
    id: "repeat",
    map: "castle",
    topic: "Pola",
    kind: "pattern",
    prompt: "Apa yang berikutnya?",
    show: ["bunga", "kupu-kupu", "bunga", "?"],
    choices: ["apel", "kupu-kupu", "bunga"],
    answer: "kupu-kupu",
    hint: "Bunga, kupu-kupu, bunga…",
  },
  ...more,
];
export const tasks = (map: string) => questions.filter((q) => q.map === map);
export const label = (s: string) => names[s] || s;
export const sound: Record<string, string> = {
  kucing: "meong",
  ayam: "kukuruyuk",
  sapi: "muuu",
};
