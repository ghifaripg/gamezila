import { create } from "zustand";
import { persist } from "zustand/middleware";
import { config } from "../data/gameConfig";
import { maps } from "../data/maps";
import { questions, tasks } from "../data/questions";
export const cleared = (done: string[], id: string) =>
  tasks(id).length > 0 && tasks(id).every((q) => done.includes(q.id));
export const available = (done: string[], index: number) =>
  maps.slice(0, index).every((m) => cleared(done, m.id));
export function progress(done: string[]) {
  const stars = questions.filter((q) => done.includes(q.id)).length;
  const crystals = maps.filter((m) => cleared(done, m.id));
  return { stars, crystals, won: crystals.length === maps.length };
}
export function award(done: string[], id: string) {
  const q = questions.find((v) => v.id === id);
  if (
    !q ||
    done.includes(id) ||
    !available(
      done,
      maps.findIndex((m) => m.id === q.map),
    )
  )
    return done;
  return [...done, id];
}
export const initial = {
  name: config.player,
  outfit: 0,
  hat: 0,
  started: false,
  done: [] as string[],
  date: "",
  pieces: config.pieces,
  music: true,
  effects: true,
  voice: true,
  volume: 0.65,
  reduce:
    typeof matchMedia !== "undefined" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches,
  extended: true,
};
export const useGame = create<typeof initial>()(
  persist(() => initial, {
    name: "nazila-game",
    version: 1,
    migrate: (s) => ({ ...initial, ...(s as typeof initial) }),
  }),
);
export const save = useGame.setState;
export function finish(id: string) {
  const state = useGame.getState();
  const done = award(state.done, id);
  save({
    done,
    date: progress(done).won
      ? state.date ||
        new Date().toLocaleDateString("id-ID", { dateStyle: "long" })
      : "",
  });
}
