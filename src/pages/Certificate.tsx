import { config } from "../data/gameConfig";
import { useGame } from "../stores/game";
import { useEffect, useRef } from "react";
import { Download } from "lucide-react";
export function Certificate() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { date, name } = useGame();
  useEffect(() => {
    const ctx = ref.current!.getContext("2d")!;
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, 1200, 850);
      ctx.fillStyle = "#fff9f2ed";
      ctx.beginPath();
      ctx.roundRect(82, 72, 1036, 680, 55);
      ctx.fill();
      ctx.strokeStyle = "#efba43";
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.textAlign = "center";
      [
        "Sertifikat Penghargaan",
        "Diberikan kepada",
        name,
        config.badge,
        date,
      ].forEach((t, i) => {
        ctx.font =
          "650 " +
          [72, 42, 105, 57, 38][i] +
          'px "Fredoka Variable", sans-serif';
        ctx.fillStyle = i === 2 ? "#df357e" : "#543275";
        ctx.fillText(t, 600, 215 + i * 117, 950);
      });
    };
    img.src = config.scene;
  }, [name, date]);
  return (
    <>
      <canvas
        ref={ref}
        width="1200"
        height="850"
        aria-label={name + " " + config.badge + " " + date}
      />
      <button
        onClick={() => {
          const a = document.createElement("a");
          a.download = "Sertifikat.png";
          a.href = ref.current!.toDataURL();
          a.click();
        }}
      >
        <Download />
        Simpan Gambar
      </button>
    </>
  );
}
