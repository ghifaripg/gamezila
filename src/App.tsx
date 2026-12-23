import { useState, useEffect, type ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, MotionConfig } from "motion/react";
import {
  Settings as Gear,
  Volume2,
  VolumeX,
  Play,
  ArrowRight,
  House,
  LockKeyhole,
  Star,
  Trophy,
  Map as MapIcon,
  Check,
  CloudCheck,
  Medal,
} from "lucide-react";
import { registerSW } from "virtual:pwa-register";
import { config as c, story } from "./data/gameConfig";
import { maps } from "./data/maps";
import { tasks } from "./data/questions";
import {
  available,
  earned,
  cleared,
  progress,
  useGame,
  save,
} from "./stores/game";
import { Fairy, Avatar, Art, Party, Gem } from "./components/Art";
import { narration } from "./data/recordings";
import { Activity, Lesson, Speak } from "./games/Activity";
import { effect } from "./services/audio";
import { Settings } from "./pages/Settings";
import { Certificate } from "./pages/Certificate";
import { Landscape } from "./components/Landscape";
const b = c.buttons;
function Logo() {
  const [first, ...rest] = c.title.split(" ");
  return (
    <h1 aria-label={c.title}>
      <strong>{first}</strong>
      <span>{rest.join(" ")}</span>
    </h1>
  );
}
function Magic() {
  return (
    <div className="magic" aria-hidden="true">
      {Array.from({ length: 21 }, (_, i) => (
        <i
          key={i}
          style={{
            top: ((i * 43) % 92) + 4 + "%",
            left: ((i * 29) % 94) + 3 + "%",
            animationDelay: -i * 0.31 + "s",
            width: 9 + ((i * 7) % 21) + "px",
          }}
        />
      ))}
      {[0, 1].map((i) => (
        <div key={i} className={"butterfly fly" + i}>
          <Art id="kupu-kupu" />
        </div>
      ))}
    </div>
  );
}
function Setup({ next }: { next: () => void }) {
  const s = useGame(),
    [name, set] = useState(s.name);
  const { crystals } = progress(s.done);
  return (
    <>
      <h2>{s.started ? "Avatar " + name : "Siapa namamu?"}</h2>
      <input
        hidden={s.started}
        aria-label="Nama"
        value={name}
        onChange={(e) => set(e.target.value)}
        maxLength={18}
      />
      <Avatar />
      <h3>Pilih gaun</h3>
      <div className="flex gap-3">
        {c.outfits.map((color, i) => (
          <button
            key={color}
            aria-label={"Gaun " + (i + 1)}
            style={{ background: color }}
            className="round"
            onClick={() => save({ outfit: i })}
          >
            {s.outfit === i && <Check />}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {c.accessories.map((hat, i) => (
          <button
            key={hat}
            disabled={i > crystals.length}
            className={s.hat === i ? "selected" : ""}
            onClick={() => save({ hat: i })}
          >
            {i > crystals.length && <LockKeyhole size={16} />}
            {hat}
          </button>
        ))}
      </div>
      <button
        className="primary"
        disabled={!name.trim()}
        onClick={() => {
          save({ name: name.trim(), started: true });
          next();
        }}
      >
        {s.started ? "Simpan" : b.setup}
      </button>
    </>
  );
}
export default function App() {
  const s = useGame(),
    { done, name, reduce } = s;
  const { stars, crystals, won } = progress(done);
  const go = useNavigate(),
    path = useLocation().pathname;
  const [screen, id, num] = path.slice(1).split("/");
  const [load, set] = useState(0),
    [offline, status] = useState("Belum siap offline");
  useEffect(() => {
    document.title = c.title;
    for (const src of [
      c.hero,
      matchMedia("(max-aspect-ratio:1/1)").matches
        ? "/assets/portrait.webp"
        : c.scene,
    ]) {
      const image = new Image();
      image.onload = image.onerror = () => set((n) => n + 1);
      image.src = src;
    }
    if (import.meta.env.PROD) {
      registerSW({
        onRegisterError: () =>
          status("Cache gagal. Sambungkan kembali ke internet."),
      });
      navigator.serviceWorker?.ready
        .then(async (reg) => {
          if (!reg.active) return;
          const keys = await caches.keys();
          const key = keys.find(
            (x) => x.includes("precache") && x.includes(reg.scope),
          );
          if (key) {
            const cache = await caches.open(key);
            const list = await cache.keys();
            if (
              [
                c.hero,
                c.scene,
                "/assets/portrait.webp",
                "/index.html",
                "/assets/audio/music.wav",
                ...Array.from(document.scripts)
                  .map((v) => v.src)
                  .filter(Boolean)
                  .map((v) => new URL(v).pathname),
              ].every((src) =>
                list.some((r) => new URL(r.url).pathname === src),
              )
            )
              status("Siap offline");
          }
        })
        .catch(() => status("Cache tidak tersedia"));
    }
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);
  const idx = maps.findIndex((m) => m.id === id),
    m = maps[idx],
    qs = tasks(id),
    i = Number(num) || 0,
    q = qs[i];
  const home = () => go("/"),
    map = () => go("/map"),
    settings = () => go("/settings");
  const round = (title: string, icon: ReactNode, fn: () => void) => (
    <button className="round" aria-label={title} onClick={fn}>
      {icon}
    </button>
  );
  const next = (fn: () => void, title = b.next) => (
    <button className="primary" onClick={fn}>
      {title}
      <ArrowRight />
    </button>
  );
  const mapButton = (
    <button onClick={map}>
      <MapIcon />
      Kembali ke Peta
    </button>
  );
  const intro = (n: number) => go("/level/" + maps[n].id);
  let content: ReactNode,
    header: ReactNode,
    mode = "",
    sky = "";
  if (load < 2) {
    mode = "splash";
    content = (
      <>
        <Logo />
        <Fairy />
        <progress max="2" value={load} />
      </>
    );
  } else if (!screen) {
    mode = "welcome";
    header = (
      <>
        {round(
          s.volume ? "Matikan suara" : "Aktifkan suara",
          s.volume ? <Volume2 /> : <VolumeX />,
          () => save({ volume: s.volume ? 0 : 0.65 }),
        )}
        {round("Pengaturan", <Gear />, settings)}
      </>
    );
    content = (
      <>
        <Logo />
        <Fairy big />
        <button
          className="primary start"
          onClick={() => go(s.started ? "/map" : "/setup")}
        >
          <Play fill="white" />
          {s.started ? b.resume : b.start}
        </button>
        {offline === "Siap offline" && (
          <small className="offline">
            <CloudCheck size={19} />
            {offline}
          </small>
        )}
      </>
    );
  } else {
    header = (
      <>
        {round(
          screen === "map" || screen === "settings" || !s.started
            ? "Beranda"
            : "Peta",
          screen === "map" || screen === "settings" || !s.started ? (
            <House />
          ) : (
            <MapIcon />
          ),
          screen === "map" || screen === "settings" || !s.started ? home : map,
        )}
        {s.started && screen !== "collection" && (
          <button
            className="score"
            aria-label={"Koleksi " + stars + " bintang"}
            onClick={() => go("/collection")}
          >
            <Star fill="#ffd83e" color="#ee9c14" />
            {stars}
          </button>
        )}
        {screen !== "settings" && round("Pengaturan", <Gear />, settings)}
      </>
    );
    if (screen === "setup")
      content = <Setup next={() => go(s.started ? "/map" : "/story")} />;
    else if (screen === "settings")
      content = <Settings back={home} offline={offline} />;
    else if (screen === "story" && story[i]) {
      const line = story[i]?.replace("{nama}", name).replace("{peri}", c.fairy);
      content = (
        <>
          <Fairy big />
          <h2>{line}</h2>
          <Speak
            text={line}
            file={
              i === 0
                ? narration(name === "Nazila" ? "salam" : "start")
                : undefined
            }
          />
          {next(
            i + 1 < story.length ? () => go("/story/intro/" + (i + 1)) : map,
          )}
          <button onClick={map}>Lewati</button>
        </>
      );
    } else if (screen === "collection") {
      content = (
        <>
          <h2>Koleksi {name}</h2>
          <h3>
            {stars} Bintang · {crystals.length} Kristal
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {maps.map((v) => (
              <div
                className={"item " + (earned(done, v.id) ? "" : "locked")}
                key={v.id}
              >
                <Gem color={v.color} />
                {v.gem}
              </div>
            ))}
          </div>
          <Medal size={52} className={won ? "text-amber-500" : "locked"} />
          <h3>{c.badge}</h3>
          {won && next(() => go("/certificate"), "Sertifikat")}
          <Avatar />
          <p>{c.accessories.slice(0, crystals.length + 1).join(" · ")}</p>
          <button onClick={() => go("/setup")}>Ubah Avatar</button>
          {mapButton}
        </>
      );
    } else if (screen === "certificate" && won)
      content = (
        <>
          <Certificate />
          {mapButton}
        </>
      );
    else if (screen === "final" && won) {
      const line =
        "Kerajaan Pelangi bersinar lagi! Terima kasih, " + name + "!";
      content = (
        <>
          <Party />
          <div className="rainbow" />
          <div className="flex">
            <Avatar />
            <Fairy />
          </div>
          <h2>{line}</h2>
          <Speak text={line} file={narration("final")} />
          <h3>{c.badge}</h3>
          {next(() => go("/certificate"), "Lihat Sertifikat")}
          {mapButton}
        </>
      );
    } else if (
      m &&
      available(done, idx) &&
      ["level", "learn", "play", "complete"].includes(screen)
    ) {
      sky = m.sky;
      const learn = (j: number) => go("/learn/" + id + "/" + j);
      if (screen === "complete" && cleared(done, id)) {
        content = (
          <>
            <Party />
            <Fairy />
            <h2>Kristal {m.gem} bersinar!</h2>
            <Gem color={m.color} />
            <h3>{qs.length} Bintang</h3>
            <Speak text={"Kita berhasil! Kristal " + m.gem + " bersinar!"} />
            {won
              ? next(() => go("/final"), "Rayakan")
              : idx + 1 < maps.length &&
                next(() => intro(idx + 1), "Dunia Berikutnya")}
            {mapButton}
          </>
        );
      } else if (
        q &&
        ["learn", "play"].includes(screen) &&
        qs.slice(0, i).every((v) => done.includes(v.id))
      ) {
        content = (
          <>
            <small>
              {m.name} · {i + 1} / {qs.length}
            </small>
            {screen === "learn" ? (
              <Lesson q={q} next={() => go("/play/" + id + "/" + i)} />
            ) : (
              <Activity
                q={q}
                next={() => {
                  if (i + 1 < qs.length) learn(i + 1);
                  else {
                    effect("gem");
                    go("/complete/" + id);
                  }
                }}
              />
            )}
          </>
        );
      } else
        content = (
          <>
            <Landscape world={m} />
            <h2>{m.name}</h2>
            <small>
              {qs.filter((t) => done.includes(t.id)).length} dari {qs.length}{" "}
              soal selesai
            </small>
            <Fairy />
            <h3>{m.mission}</h3>
            <Speak text={m.mission} />
            {next(
              () =>
                learn(
                  Math.max(
                    0,
                    qs.findIndex((v) => !done.includes(v.id)),
                  ),
                ),
              cleared(done, id)
                ? "Main Lagi"
                : qs.some((t) => done.includes(t.id))
                  ? "Lanjut Bermain"
                  : "Mulai",
            )}
          </>
        );
    } else {
      mode = "world";
      content = (
        <>
          <h2>Peta Kerajaan Pelangi</h2>
          <div className="route">
            {maps.map((v, j) => {
              const open = available(done, j),
                complete = earned(done, v.id);
              return (
                <button
                  key={v.id}
                  className={open ? "open" : ""}
                  disabled={!open}
                  onClick={() => intro(j)}
                >
                  <div style={{ background: v.sky }}>
                    <Art id={v.icon} />
                  </div>
                  <span>
                    {v.name}
                    {open && (
                      <small aria-hidden="true" className="block">
                        {tasks(v.id).filter((t) => done.includes(t.id)).length}{" "}
                        / {tasks(v.id).length}
                      </small>
                    )}
                  </span>
                  {complete ? (
                    <Gem color={v.color} />
                  ) : open ? (
                    <Play fill="#ec619a" />
                  ) : (
                    <LockKeyhole />
                  )}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => go("/collection")}>
              <Trophy />
              Koleksi
            </button>
            {won ? (
              next(() => go("/final"), "Rayakan")
            ) : (
              <button onClick={() => go("/setup")}>
                <Avatar />
                Avatar
              </button>
            )}
          </div>
        </>
      );
    }
  }
  return (
    <MotionConfig reducedMotion={reduce ? "always" : "never"}>
      <main
        className={mode + (reduce ? " reduce" : "")}
        style={{ backgroundImage: "url(" + c.scene + ")" }}
      >
        <div className="tint" style={{ background: sky }} />
        <Magic />
        <header>{header}</header>
        <motion.section
          key={path}
          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24 }}
        >
          {content}
        </motion.section>
      </main>
    </MotionConfig>
  );
}
