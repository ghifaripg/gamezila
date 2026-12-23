import { useState } from "react";
import { save, useGame } from "../stores/game";
import { maps } from "../data/maps";
import { tasks } from "../data/questions";
export function Settings({
  back,
  offline,
}: {
  back: () => void;
  offline: string;
}) {
  const s = useGame();
  const [parent, show] = useState(false),
    [num, set] = useState(""),
    [reset, confirm] = useState(false);
  const [name, rename] = useState(s.name);
  const standalone =
    matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone;
  if (parent)
    return (
      <>
        <h2>Ruang Orang Tua</h2>
        {num !== "13" ? (
          <label>
            Berapa 6 + 7?
            <input
              inputMode="numeric"
              autoComplete="off"
              placeholder="Jawaban"
              value={num}
              onChange={(e) => set(e.target.value)}
            />
          </label>
        ) : reset ? (
          <>
            <p>
              Hapus semua bintang, kristal, dan tanggal sertifikat di perangkat
              ini?
            </p>
            <button
              onClick={() => {
                save({ done: [], date: "", started: false, hat: 0 });
                back();
              }}
            >
              Ya, hapus progres
            </button>
            <button onClick={() => confirm(false)}>Batal</button>
          </>
        ) : (
          <>
            <label>
              Nama pemain
              <input
                maxLength={18}
                value={name}
                onChange={(e) => rename(e.target.value)}
              />
            </label>
            <button
              disabled={!name.trim()}
              onClick={() => {
                save({ name: name.trim() });
                show(false);
              }}
            >
              Simpan nama
            </button>
            <label>
              Puzzle
              <select
                value={s.pieces}
                onChange={(e) => save({ pieces: Number(e.target.value) })}
              >
                {[4, 6, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} bagian
                  </option>
                ))}
              </select>
            </label>
            <label>
              Materi belajar
              <select
                value={Number(s.extended)}
                onChange={(e) => save({ extended: !!Number(e.target.value) })}
              >
                <option value="1">A–Z dan 1–10</option>
                <option value="0">Pilihan soal saja</option>
              </select>
            </label>
            <div>
              {maps.map((m) => (
                <p key={m.id}>
                  {tasks(m.id)
                    .map(
                      (q) =>
                        q.topic + " " + (s.done.includes(q.id) ? "✓" : "…"),
                    )
                    .join(" · ")}
                </p>
              ))}
            </div>
            <button
              onClick={() => {
                location.hash = "/story";
              }}
            >
              Ulangi cerita dan bermain
            </button>
            <button onClick={() => confirm(true)}>Reset progres</button>
          </>
        )}
        <button
          onClick={() => {
            show(false);
            set("");
            confirm(false);
          }}
        >
          Kembali
        </button>
      </>
    );
  return (
    <>
      <h2>Pengaturan</h2>
      {(
        [
          ["music", "Musik"],
          ["effects", "Efek suara"],
          ["voice", "Narasi"],
          ["reduce", "Kurangi gerakan"],
        ] as const
      ).map(([id, title]) => (
        <label key={id}>
          {title}
          <input
            type="checkbox"
            checked={s[id]}
            onChange={() => save({ [id]: !s[id] })}
          />
        </label>
      ))}
      <label>
        Volume
        <input
          type="range"
          min="0"
          max="1"
          step=".05"
          value={s.volume}
          onChange={(e) => save({ volume: Number(e.target.value) })}
        />
      </label>
      <small>{offline}</small>
      {!standalone && (
        <details>
          <summary>Pasang di iPhone</summary>Buka game di Safari. Tekan Bagikan
          (Share), pilih Tambahkan ke Layar Utama (Add to Home Screen), lalu
          Tambah. Buka ikonnya dan tunggu status siap offline. iOS dapat
          menghapus data situs.
        </details>
      )}
      <button onClick={() => show(true)}>Ruang Orang Tua</button>
      <button className="primary" onClick={back}>
        Selesai
      </button>
    </>
  );
}
