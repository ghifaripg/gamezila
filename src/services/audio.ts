import { Howl, Howler } from "howler";
import { useGame } from "../stores/game";
import { names, sound } from "../data/questions";
import { recordings, spokenText, narration } from "../data/recordings";
const clips: Record<string, Howl> = {};
const song = new Howl({
  src: ["/assets/audio/music.wav"],
  loop: true,
  volume: 0.075,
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
let generation = 0;
export function stop() {
  generation++;
  window.speechSynthesis?.cancel();
  current?.stop();
  current = undefined;
}
function playLocal(url: string, after?: () => void, failed?: () => void) {
  const turn = generation;
  const clip = (clips[url] ??= new Howl({ src: [url], preload: false }));
  current = clip;
  const play = () => {
    if (turn !== generation) return;
    const id = clip.play();
    if (after)
      clip.once(
        "end",
        () => {
          if (turn === generation) after();
        },
        id,
      );
    if (failed)
      clip.once(
        "playerror",
        () => {
          if (turn === generation) failed();
        },
        id,
      );
  };
  if (clip.state() === "loaded") play();
  else {
    clip.once("load", play);
    clip.once("loaderror", () => {
      if (turn === generation) {
        delete clips[url];
        failed?.();
      }
    });
    if (clip.state() === "unloaded") clip.load();
  }
}
export function animal(id: string) {
  stop();
  if (!active || !sound[id] || !useGame.getState().effects) return false;
  playLocal("/assets/audio/" + id + ".mp3");
  return true;
}
export function askAnimal(id: string, text: string) {
  if (!useGame.getState().voice || !recordings[text]) return animal(id);
  stop();
  if (!active) return false;
  playLocal(
    recordings[text],
    () => animal(id),
    () => animal(id),
  );
  return true;
}
export function localVoice() {
  const voices =
    window.speechSynthesis
      ?.getVoices()
      .filter((v) => /^id(?:$|[-_])/i.test(v.lang) && v.localService) ?? [];
  return (
    voices.find((v) => /damayanti|gadis|sari|female|perempuan/i.test(v.name)) ??
    voices[0]
  );
}
export function say(text: string, file = recordings[text], fallback?: string) {
  stop();
  const s = useGame.getState();
  if (!active || !s.voice || !s.volume) return false;
  const turn = generation;
  const backup = () => {
    if (turn === generation && fallback && fallback !== file)
      playLocal(fallback);
  };
  if (file) {
    playLocal(file, undefined, backup);
    return true;
  }
  const voice = localVoice();
  if (!voice || names[text] || /Hijaiyah|Mana huruf/i.test(text)) {
    backup();
    return !!fallback;
  }
  const line = new SpeechSynthesisUtterance(spokenText(text));
  line.voice = voice;
  line.lang = "id-ID";
  line.rate = 0.94;
  line.pitch = 1;
  line.volume = s.volume;
  line.onerror = backup;
  window.speechSynthesis.speak(line);
  return true;
}
export const helpClip = narration("help");
window.speechSynthesis?.getVoices();
