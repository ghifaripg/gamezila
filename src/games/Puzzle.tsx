import { useRef, useState } from "react";
import { useGame } from "../stores/game";
export function Puzzle({
  image,
  help,
  answer,
}: {
  image: string;
  help: boolean;
  answer: (ok: boolean) => void;
}) {
  const n = useGame((s) => s.pieces),
    cols = n / 2;
  const parts = Array.from({ length: n }, (_, i) => i);
  const [placed, set] = useState<number[]>([]);
  const [selected, pick] = useState(-1);
  const board = useRef<HTMLDivElement>(null);
  const start = useRef({ x: 0, y: 0 });
  function place(i: number, target: number) {
    if (i < 0 || placed.includes(i)) return;
    if (i !== target) {
      answer(false);
      return;
    }
    set([...placed, i]);
    pick(-1);
    if (placed.length + 1 === n) answer(true);
  }
  function bg(i: number) {
    return {
      backgroundImage: "url(" + image + ")",
      backgroundSize: cols * 100 + "% 200%",
      backgroundPosition:
        ((i % cols) / (cols - 1)) * 100 +
        "% " +
        Math.floor(i / cols) * 100 +
        "%",
    };
  }
  const focus =
    selected >= 0 ? selected : parts.find((i) => !placed.includes(i));
  return (
    <div
      className="puzzle"
      style={{ gridTemplateColumns: "repeat(" + cols + ",1fr)" }}
    >
      <div
        className="board"
        ref={board}
        style={{ backgroundImage: "url(" + image + ")" }}
      >
        {parts.map((i) => (
          <button
            key={i}
            aria-label={"Tempat " + (i + 1)}
            disabled={placed.includes(i)}
            className={
              placed.includes(i) ? "placed" : help && focus === i ? "hint" : ""
            }
            style={placed.includes(i) ? bg(i) : {}}
            onClick={() => (selected < 0 ? answer(false) : place(selected, i))}
          />
        ))}
      </div>
      <div className="tray">
        {[...parts].reverse().map((i) => (
          <button
            key={i}
            aria-label={"Potongan " + (i + 1)}
            style={bg(i)}
            className={
              placed.includes(i)
                ? "invisible"
                : selected === i
                  ? "selected"
                  : help && focus === i
                    ? "hint"
                    : ""
            }
            onClick={() => !placed.includes(i) && pick(i)}
            onPointerDown={(e) => {
              start.current = { x: e.clientX, y: e.clientY };
              e.currentTarget.setPointerCapture(e.pointerId);
              pick(i);
            }}
            onPointerMove={(e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                const { x, y } = start.current;
                e.currentTarget.style.transform =
                  "translate(" +
                  (e.clientX - x) +
                  "px," +
                  (e.clientY - y) +
                  "px)";
                e.currentTarget.style.zIndex = "5";
              }
            }}
            onPointerCancel={(e) => {
              e.currentTarget.style.transform = "";
              e.currentTarget.style.zIndex = "";
            }}
            onPointerUp={(e) => {
              const el = e.currentTarget;
              el.style.transform = "";
              el.style.zIndex = "";
              if (
                Math.hypot(
                  e.clientX - start.current.x,
                  e.clientY - start.current.y,
                ) < 9
              )
                return;
              const r = board.current!.getBoundingClientRect();
              const x = ((e.clientX - r.left) / r.width) * cols,
                y = ((e.clientY - r.top) / r.height) * 2;
              place(
                i,
                Math.abs(x - (i % cols) - 0.5) < 0.65 &&
                  Math.abs(y - Math.floor(i / cols) - 0.5) < 0.65
                  ? i
                  : -1,
              );
            }}
          />
        ))}
      </div>
    </div>
  );
}
