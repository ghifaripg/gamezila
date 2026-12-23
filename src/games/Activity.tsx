import { useEffect, useState } from "react";
import { Lightbulb, Volume2, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Art, Fairy } from "../components/Art";
import { config } from "../data/gameConfig";
import { label, sound, type Question } from "../data/questions";
import { useGame, finish } from "../stores/game";
import { narration, recordings } from "../data/recordings";
import {
  say,
  stop,
  effect,
  animal,
  askAnimal,
  helpClip,
  localVoice,
} from "../services/audio";
import { Puzzle } from "./Puzzle";
export function Speak({
  text,
  file,
  call,
  backup = narration("tap"),
}: {
  text: string;
  file?: string;
  call?: string;
  backup?: string;
}) {
  const [missing, set] = useState(false);
  useEffect(() => {
    if (call) askAnimal(call, text);
    else say(text, file, backup);
    return stop;
  }, [text, file, call, backup]);
  return (
    <>
      <button
        className={call ? "" : "round"}
        aria-label={call ? "Suara hewan" : "Dengarkan"}
        onClick={() => set(!(call ? animal(call) : say(text, file, backup)))}
      >
        <Volume2 />
        {call && "Suara hewan"}
      </button>
      {missing && (
        <small role="status">
          Suara belum tersedia atau dimatikan. Yuk, baca bersama!
        </small>
      )}
    </>
  );
}
export function Lesson({ q, next }: { q: Question; next: () => void }) {
  const extended = useGame((s) => s.extended);
  const [missing, setMissing] = useState(false);
  const [value, set] = useState(q.kind === "puzzle" ? "" : q.answer);
  const items = q.kind === "puzzle" ? [] : (extended && q.lesson) || q.choices;
  const title =
    q.kind === "puzzle" ? q.hint : "Yuk, kenali " + q.topic.toLowerCase() + "!";
  return (
    <>
      <h2>{title}</h2>
      <Speak text={title} />
      {q.kind === "puzzle" ? (
        <img className="example" src={q.image} alt="Contoh puzzle" />
      ) : (
        <>
          <div
            className={
              "flex flex-wrap justify-center gap-2 " +
              (items.length > 5 ? "many" : "")
            }
          >
            {items.map((id) => (
              <button
                key={id}
                aria-label={label(id)}
                className={"tile " + (value === id ? "selected" : "")}
                onClick={() => {
                  set(id);
                  if (sound[id]) {
                    setMissing(!animal(id));
                  } else {
                    const played = say(id);
                    setMissing(!played);
                    if (!played) effect("star");
                  }
                }}
              >
                <Art id={id} />
              </button>
            ))}
          </div>
          {missing && (
            <small role="status">Suara belum tersedia. Baca bersama, ya.</small>
          )}
          <h3 aria-live="polite">
            {label(value)} {sound[value] && " · " + sound[value]}
          </h3>
          {sound[value] && (
            <button onClick={() => say(value)}>
              <Volume2 />
              Nama hewan
            </button>
          )}
          {q.kind === "count" && (
            <div className="flex flex-wrap justify-center">
              {Array.from({ length: Number(value) }, (_, i) => (
                <div className="w-9" key={i}>
                  <Art id="kupu-kupu" />
                </div>
              ))}
            </div>
          )}
        </>
      )}
      <button className="primary" onClick={next}>
        {config.buttons.play}
        <ArrowRight />
      </button>
    </>
  );
}
export function Activity({ q, next }: { q: Question; next: () => void }) {
  const { name, reduce, done } = useGame();
  const [won, set] = useState(false),
    [tries, retry] = useState(0),
    [help, hint] = useState(false);
  const needsVisualCue =
    !q.audio && !recordings[q.prompt] && !localVoice() && q.kind !== "puzzle";
  const [fresh] = useState(!done.includes(q.id));
  const text = won
    ? done.length % 3 === 0
      ? "Wah, kamu pintar sekali!"
      : "Hebat, " + name + "!"
    : help
      ? q.hint
      : tries
        ? "Hampir benar! Yuk, coba lagi."
        : q.prompt;
  function answer(ok: boolean) {
    if (won) return;
    if (ok) {
      finish(q.id);
      set(true);
      effect("yes");
      if (fresh) setTimeout(() => effect("star"), 480);
    } else {
      retry(tries + 1);
      if (tries >= 1) hint(true);
      say(tries ? "Lili bantu, ya!" : "Yuk, coba lagi!");
    }
  }
  if (won)
    return (
      <>
        <Fairy />
        <h2>{text}</h2>
        <Speak text={text} file={recordings[text] ?? narration("nice")} />
        <div className="prize">
          <Art id="bintang" />
        </div>
        {fresh && (
          <motion.div
            className="flying"
            animate={
              reduce ? {} : { x: "0vw", y: "-42dvh", scale: 0.15, opacity: 0 }
            }
            transition={{ duration: 1 }}
          >
            <Art id="bintang" />
          </motion.div>
        )}
        {q.kind === "puzzle" && (
          <img src={q.image} alt="Puzzle selesai" className="example" />
        )}
        <button className="primary" onClick={next}>
          {config.buttons.next}
          <ArrowRight />
        </button>
      </>
    );
  return (
    <>
      <div className="flex items-center justify-center gap-3">
        <Fairy />
        <h2>{q.prompt}</h2>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Speak
          text={q.prompt}
          file={q.audio}
          backup={q.kind === "puzzle" ? narration("castle") : narration("tap")}
          call={q.kind === "animal" ? q.answer : undefined}
        />
        <button
          className="round"
          aria-label="Petunjuk"
          onClick={() => {
            hint(true);
            say(q.hint, undefined, helpClip);
          }}
        >
          <Lightbulb />
        </button>
      </div>
      {(tries > 0 || help) && <p role="status">{text}</p>}
      {needsVisualCue && q.kind !== "count" && (
        <div className="sequence" aria-label="Contoh">
          <div>
            <Art id={q.answer} />
          </div>
        </div>
      )}
      {q.kind === "animal" && (
        <small>Ketuk pengeras suara untuk mendengar lagi.</small>
      )}
      {q.kind === "puzzle" ? (
        <Puzzle image={q.image} help={help} answer={answer} />
      ) : (
        <>
          {q.show && (
            <div className="sequence">
              {q.show.map((id, i) => (
                <div key={i}>
                  <Art id={id} />
                </div>
              ))}
            </div>
          )}
          <div className="flex gap-3">
            {q.choices.map((id) => (
              <button
                key={id}
                aria-label={label(id)}
                className={"tile " + (help && id === q.answer ? "hint" : "")}
                onClick={() => answer(id === q.answer)}
              >
                <Art id={id} />
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}
