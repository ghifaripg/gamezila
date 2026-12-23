import { Howl, Howler } from "howler";
import { useGame } from "../stores/game";
import { names, sound } from "../data/questions";
import { recordings, spokenText } from "../data/recordings";
const clips: Record<string, Howl> = {};
const song = new Howl({
  src: ["/assets/audio/music.wav"],
  loop: true,
  volume: 0.13,
  preload: true,
});
let active = false;
export function effect(key: string) {
  if (active && useGame.getState().effects)
    (clips[key] ??= new Howl({
      src: ["/assets/audio/" + key + ".wav"],
    })).play();
}
function sync() {
  const s = useGame.getState();
  Howler.volume(s.volume);
  if (active && s.music && !document.hidden) {
    if (!song.playing() && song.state() !== "loading") song.play();
  } else song.pause();
  if (document.hidden) stop();
}
document.addEventListener(
  "click",
  (e) => {
    if (!active) {
      active = true;
      sync();
    }
    if (Howler.ctx && ["suspended", "interrupted"].includes(Howler.ctx.state))
      void Howler.ctx.resume();
    if ((e.target as HTMLElement).closest("button")) effect("tap");
  },
  true,
);
document.addEventListener("visibilitychange", sync);
useGame.subscribe((next, previous) => {
  if ((previous.voice && !next.voice) || (previous.effects && !next.effects))
    stop();
  sync();
});
let current: Howl | undefined;
export function stop() {
  window.speechSynthesis?.cancel();
  current?.stop();
}
export function animal(id: string) {
  stop();
  if (!active || !sound[id] || !useGame.getState().effects) return false;
  const url = "/assets/audio/" + id + ".mp3";
  current = clips[url] ??= new Howl({ src: [url] });
  current.play();
  return true;
}
export function say(text: string, file = recordings[text]) {
  stop();
  const s = useGame.getState();
  if (!active || !s.voice) return false;
  if (file) {
    current = clips[file] ??= new Howl({ src: [file] });
    current.play();
    return true;
  }
  if (
    names[text] ||
    /Hijaiyah|huruf (Alif|Ba)\?/i.test(text) ||
    !window.speechSynthesis
  )
    return false;
  const voice = speechSynthesis
    .getVoices()
    .find((v) => /^id[-_]/i.test(v.lang) && v.localService);
  if (!voice) return false;
  const line = new SpeechSynthesisUtterance(spokenText(text));
  line.voice = voice;
  line.lang = "id-ID";
  line.rate = 0.92;
  line.pitch = 1.12;
  line.volume = s.volume;
  speechSynthesis.speak(line);
  return true;
}
window.speechSynthesis?.getVoices();
