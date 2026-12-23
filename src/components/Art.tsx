import { config } from "../data/gameConfig";
import { useGame } from "../stores/game";
import { names } from "../data/questions";
import { Cloud, Castle, MoonStar, Crown, Star } from "lucide-react";
export function Fairy({ big = false }: { big?: boolean }) {
  return (
    <span className={big ? "fairy big" : "fairy"}>
      <img draggable={false} alt={config.fairy} src={config.hero} />
      <i />
      <i />
    </span>
  );
}
export function Gem({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 80 96" width="64" style={{ color }} className="gem">
      <path
        fill="currentColor"
        stroke="white"
        strokeWidth="4"
        d="M40 3 73 30 65 69 40 93 15 69 7 30Z"
      />
      <path fill="#fff9" d="M40 3 7 30 30 36Z" />
      <path fill="#fff5" d="M40 3 56 31 30 36Z" />
      <path fill="#fff7" d="M7 30 30 36 40 93 15 69Z" />
      <path fill="#50198845" d="M56 31 73 30 65 69 40 93Z" />
      <path
        fill="white"
        d="M25 15Q26 30 38 30Q26 31 25 45Q23 31 12 30Q24 29 25 15"
      />
    </svg>
  );
}
const colors: Record<string, string> = {
  merah: "#f33948",
  ungu: "#9c52cc",
  hijau: "#40b573",
  jingga: "#ff8925",
  biru: "#389dff",
  kuning: "#ffce21",
  bunga: "#ff78af",
};
function Face() {
  return (
    <g fill="#472d38">
      <ellipse cx="34" cy="54" rx="4" ry="6" />
      <ellipse cx="66" cy="54" rx="4" ry="6" />
      <path
        d="M44 64q6 8 12 0"
        fill="none"
        stroke="#472d38"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g fill="#ff94a5">
        <ellipse cx="25" cy="64" rx="6" ry="3" />
        <ellipse cx="75" cy="64" rx="6" ry="3" />
      </g>
    </g>
  );
}
export function Avatar() {
  const { hat, outfit } = useGame();
  return (
    <svg viewBox="0 0 100 112" width="110" aria-label="Avatar">
      <circle cx="50" cy="47" r="41" fill="#663936" />
      <path
        d="M38 70 16 106Q50 116 84 106L62 70"
        fill={config.outfits[outfit]}
      />
      <ellipse cx="50" cy="49" rx="34" ry="32" fill="#ffce9e" />
      <path d="M12 47Q10 5 50 9T88 46Q63 44 56 24Q42 45 12 47" fill="#663936" />
      <Face />
      <g transform="translate(57 0) scale(.36)">
        {hat === 0 ? (
          <Art id="bunga" />
        ) : hat === 1 ? (
          <path
            d="M50 40Q0 -12 8 50T50 60Q106 109 95 48T50 40"
            fill="#f85c9b"
          />
        ) : (
          <Crown size={90} fill="gold" color="orange" />
        )}
      </g>
    </svg>
  );
}
export function Art({ id }: { id: string }) {
  const animal = ["kelinci", "ayam", "sapi", "kucing"].includes(id);
  const shapes: Record<string, React.ReactNode> = {
    hati: (
      <path
        d="M50 92 10 52C-17 16 30 -7 50 23C70 -7 117 16 90 52Z"
        fill="#ed5884"
      />
    ),
    oval: <ellipse cx="50" cy="50" rx="32" ry="46" fill="#60c6ad" />,
    lingkaran: <circle cx="50" cy="50" r="42" fill="#49b6ef" />,
    segitiga: <path d="M50 8 96 89H4Z" fill="#ffb92d" />,
    persegi: (
      <rect x="10" y="10" width="80" height="80" rx="6" fill="#b37aff" />
    ),
    apel: (
      <>
        <path d="M50 27Q5 5 10 54T50 91Q82 103 90 54T50 27" fill="#fa3849" />
        <path
          d="M50 32Q52 13 42 5"
          stroke="#724523"
          strokeWidth="6"
          fill="none"
        />
        <path d="M50 21Q56 0 79 6Q75 25 50 21" fill="#61b734" />
        <ellipse cx="26" cy="43" rx="5" ry="10" fill="#fffa" />
      </>
    ),
    pisang: (
      <path
        d="M7 77Q82 78 72 9L83 6Q83 23 91 33Q95 101 12 88Z"
        fill="#ffdb35"
        stroke="#e8a529"
        strokeWidth="5"
      />
    ),
    anggur: (
      <>
        <path d="M50 29Q53 0 86 9Q74 32 50 29" fill="#66bb40" />
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <circle
            key={n}
            cx={[23, 50, 77, 36, 64, 50][n]}
            cy={[37, 37, 37, 58, 58, 79][n]}
            r="16"
            fill="#9659db"
            stroke="#713fc4"
            strokeWidth="3"
          />
        ))}
      </>
    ),
    "kupu-kupu": (
      <>
        {[1, -1].map((n) => (
          <g key={n} transform={"translate(50 50) scale(" + n + " 1)"}>
            <path
              d="M0 3C-7 -41 -60 -55 -43 -12Q-39 0 -24 4C-64 22 -14 56 0 10"
              fill="#ff83c0"
              stroke="#b45cd9"
              strokeWidth="4"
            />
            <circle cx="-28" cy="-15" r="9" fill="#fff2a1" />
            <path
              d="M0 2Q0 -22 -11 -24"
              fill="none"
              stroke="#68356d"
              strokeWidth="3"
            />
          </g>
        ))}
        <ellipse cx="50" cy="53" rx="6" ry="19" fill="#713a7b" />
      </>
    ),
    awan: <Cloud size={100} color="#72baf8" fill="white" />,
    kastil: <Castle size={100} color="#a04b9b" fill="#ffb2d7" />,
    bulan: <MoonStar size={100} color="#f5ad36" fill="#ffe372" />,
    bintang: <Star size={100} color="orange" fill="gold" />,
  };
  if (!colors[id] && !animal && !shapes[id])
    return <span className={names[id] ? "arabic" : ""}>{id}</span>;
  return (
    <svg viewBox="0 0 100 100" width="100%" aria-hidden>
      {colors[id] ? (
        <>
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="26"
              rx="15"
              ry="24"
              fill={colors[id]}
              transform={"rotate(" + 45 * i + " 50 50)"}
            />
          ))}
          <circle cx="50" cy="50" r="23" fill="#fff3a1" />
          <g transform="translate(22 18) scale(.56)">
            <Face />
          </g>
        </>
      ) : animal ? (
        <g
          fill={id === "kucing" ? "#ffad56" : "#fff6df"}
          stroke="#995837"
          strokeWidth="2.5"
        >
          {id === "kelinci" ? (
            <>
              <ellipse cx="32" cy="26" rx="12" ry="25" />
              <ellipse cx="68" cy="26" rx="12" ry="25" />
            </>
          ) : id === "ayam" ? (
            <path
              fill="#fe594e"
              d="M34 32Q20 3 40 13Q50 -8 60 13Q80 3 66 32Z"
            />
          ) : (
            <path d="M12 50 9 7 43 31H57L91 7 88 50Z" />
          )}
          <ellipse cx="50" cy="57" rx="42" ry="34" />
          {id === "sapi" && (
            <>
              <ellipse cx="29" cy="40" rx="12" ry="11" fill="#553b44" />
              <ellipse cx="50" cy="72" rx="22" ry="13" fill="#fcadbc" />
            </>
          )}
          <g stroke="none">
            <Face />
          </g>
          {id === "ayam" && (
            <path d="M38 62 50 55 62 62 50 72Z" fill="orange" />
          )}
          {id === "kucing" && (
            <path d="M4 58 23 61M5 70 23 66M96 58 77 61M95 70 77 66" />
          )}
        </g>
      ) : (
        shapes[id]
      )}
    </svg>
  );
}
export function Party() {
  return (
    <div className="party">
      {Array.from({ length: 40 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 37) % 100) + "%",
            background: ["#fe77a8", "#ffe34e", "#65eada", "#bc74ff"][i % 4],
            animationDelay: (i % 13) * 0.13 + "s",
          }}
        />
      ))}
    </div>
  );
}
