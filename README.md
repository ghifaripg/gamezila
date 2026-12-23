# Nazila's Magical Adventure

Lima dunia, masing-masing 12 tantangan. Total 60 bintang dan 5 kristal. Game belajar bahasa Indonesia untuk usia 3–4 tahun. Aplikasi statis React, TypeScript strict, Vite, Tailwind CSS, Motion, Zustand, React Router, Howler dan Vite PWA. Tidak ada akun, iklan, pelacak, izin perangkat atau layanan berbayar.

## Menjalankan di VS Code pada Windows

### Persiapan pertama

1. Pasang [Node.js LTS](https://nodejs.org/) untuk Windows. npm sudah disertakan. Jika baru selesai memasang Node.js, tutup semua jendela VS Code lalu buka kembali agar terminal mengenali instalasi baru.
2. Di VS Code, pilih **File → Open Folder** dan buka folder proyek yang berisi `package.json`, misalnya `D:\GameZila`.
3. Pilih **Terminal → New Terminal** dan periksa versi Node.js dan npm.

```powershell
node -v
npm -v
```

Jika kedua perintah menampilkan nomor versi, pasang dependensi proyek lalu jalankan game.

```powershell
npm install
npm run dev
```

Buka alamat **Local** yang ditampilkan Vite, biasanya [http://localhost:5173](http://localhost:5173). Biarkan terminal tetap terbuka selama bermain. Tekan **Ctrl+C** untuk menghentikan server.

### Menjalankan kembali

Buka folder proyek di VS Code lalu jalankan `npm run dev` di terminal. Ulangi `npm install` jika dependensi berubah atau folder `node_modules` belum ada.

Jika PowerShell memblokir `npm.ps1`, gunakan `npm.cmd` dan `npx.cmd` untuk perintah di panduan ini. Contohnya `npm.cmd run dev`. Tidak perlu mengubah kebijakan PowerShell.

### Menguji versi produksi dan mode offline

Jalankan kedua perintah ini dari folder proyek setelah menghentikan server pengembangan.

```powershell
npm run build
npm run preview
```

Buka alamat preview yang ditampilkan Vite, biasanya [http://localhost:4173](http://localhost:4173). Tunggu hingga muncul **Siap offline** sebelum memutus koneksi dan memuat ulang halaman.

## Pengujian

```sh
npm run test
npx playwright install webkit chromium --only-shell
npm run build
npm run test:e2e
```

Playwright menjalankan atau memakai ulang preview 127.0.0.1 port 4173. Gunakan hasil build terbaru. Lihat [laporan pengujian](docs/TEST_REPORT.md).

## Berkas utama

- `src/data` berisi judul, cerita, pemain, peta, soal, materi, kunci dan hadiah.
- `src/App.tsx` mengatur navigasi hash, pembukaan dunia, koleksi dan perayaan.
- `src/components`, `src/games` dan `src/pages` menampung seni, interaksi, sertifikat dan pengaturan.
- `src/stores/game.ts` menyimpan status dengan Zustand persist. `src/services/audio.ts` menangani suara.
- `public` berisi ilustrasi, audio dan ikon. Font lokal dibundel dari Fontsource. `scripts` membuat bunyi sintetis.
- `tests` berisi Vitest dan Playwright. `dist` adalah keluaran produksi yang dapat dihasilkan kembali.

## Panduan

- [Desain dan personalisasi](docs/GAME_DESIGN.md)
- [Rencana implementasi](docs/IMPLEMENTATION_PLAN.md)
- [Aset dan audio sementara](docs/ASSET_GUIDE.md)
- [Deployment dan pemasangan di iPhone](docs/DEPLOYMENT.md)

Anak perlu pendamping untuk membaca jika suara Indonesia lokal tidak tersedia. Rekaman 12 huruf Hijaiyah dan tiga suara hewan tersedia offline. Narasi perempuan dewasa menggunakan klip sintetis lokal. Jika suara Indonesia tidak terpasang, sebagian pertanyaan memakai panduan singkat dan contoh visual. Alfabet memakai suara lokal perangkat dengan input huruf kecil. Nama, preferensi dan progres ada di penyimpanan situs perangkat. Tidak ada pencadangan ke server.

