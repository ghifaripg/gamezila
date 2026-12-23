# Laporan pengujian

Lingkungan Windows, Node.js 22.22.0 portabel, npm, build Vite produksi, Playwright Chromium dan WebKit dengan emulasi mobile 390 × 844, sentuhan aktif dan preferensi gerakan berkurang. Pemeriksaan visual tambahan mencakup layar 320 × 568, 375 × 740, 390 × 844 dan 1366 × 768 selama pengembangan.

| Pemeriksaan | Hasil |
|---|---|
| npm run build | Lolos, TypeScript strict dan bundel produksi berhasil |
| PWA | Manifest, ikon PNG, sw.js, Workbox dan daftar precache untuk aset lokal termasuk MP3 dihasilkan |
| Vitest | 4 lulus, termasuk input alfabet huruf kecil dan migrasi progres, mencakup aturan jumlah dunia, soal, kategori, ID, jawaban, akses dan duplikasi hadiah |
| Petualangan lengkap | Lolos di Chromium dan WebKit, 5 dunia dan 60 soal, dua jawaban salah, petunjuk, bintang, kristal, perayaan, sertifikat, replay, progres setelah reload dan reset |
| Puzzle | 4 bagian selesai dengan ketukan pada kedua browser. Seret pointer satu potongan dari 8 bagian pada kedua browser. Seluruh 6 bagian diseret melalui simulasi sentuhan Chromium |
| Offline | Muat ulang setelah koneksi diputus di Chromium dan WebKit. Tab Chromium ditutup, lalu tab baru dibuka offline dalam konteks yang sama |
| Personalisasi | Nama, gaun, cerita tanpa lewati, koleksi, musik, panduan pemasangan, gerbang orang tua, pembatalan reset dan unduhan PNG di kedua browser |
| Semua pertanyaan | Setelah cache terisi, tes mematikan jaringan dan Speech Synthesis. Pemutaran audio dimulai pada 60 dari 60 soal di kedua browser. Ada 40 soal dengan audio khusus dan 20 dengan panduan pengganti. Tes ini tidak menilai kealamian suara atau memastikan seluruh teks dibacakan. |
| Audio offline | Ketukan hewan dan Hijaiyah, ulang bunyi, serta rekaman Lili. Chromium memeriksa pemutaran Web Audio, keberhasilan decode dan amplitudo. WebKit Windows memeriksa event playing dari HTMLMediaElement dan ketersediaan berkas setelah koneksi diputus. |
| Kesalahan runtime | Tes perjalanan lengkap menangkap pageerror dan console.error tanpa temuan |

Tes sentuhan yang mengirim event melalui Chrome DevTools Protocol sengaja dilewati pada WebKit. Hasil akhir Playwright mencakup 11 lulus dan 1 dilewati. Uji ini tidak mencakup setiap kemungkinan kombinasi data dan navigasi.

## Batas pengujian

- Belum diuji di iPhone fisik, Safari terpasang di Home Screen, atau Vercel publik. Uji ulang pada perangkat untuk notch, mode pesawat, keluar dan masuk aplikasi, volume, panggilan masuk, unduhan PNG serta pemulihan progres setelah restart.
- Belum ada pengujian pengguna anak, audit aksesibilitas formal, atau pemeriksaan pengucapan oleh pengajar. Rekaman Hijaiyah telah didengarkan dan dicocokkan dengan 12 huruf. Pemeriksaan pelafalan oleh pengajar masih diperlukan. Uji alfabet memeriksa teks yang dikirim ke suara lokal. Hasil bunyi bergantung pada perangkat.
- Layar kecil dapat memerlukan gulir terutama pada pengaturan, alfabet, dan koleksi. Ketersediaan suara lokal dan ketahanan penyimpanan bergantung pada perangkat.
- Jika tes membutuhkan pemasangan browser, gunakan perintah di README. Peringatan warna terminal Playwright dan peringatan dependensi transitif npm saat instalasi terpisah dari galat aplikasi.

