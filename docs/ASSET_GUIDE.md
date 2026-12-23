# Aset lokal

Semua jalur dimulai di public kecuali kode SVG dan font. Jangan menaruh URL pihak ketiga di data soal. Simpan lisensi jika menambah aset dari luar.

| Berkas | Format dan ukuran | Arahan untuk membuat pengganti |
|---|---|---|
| assets/kingdom.webp | WebP 1672 × 941 | Padang bunga fantasi, langit biru, pelangi kiri, kastil kecil kanan, jalan tengah, dahan sakura membingkai, lukisan buku cerita lembut tanpa tulisan. |
| assets/portrait.webp | WebP 862 × 1824 | Kerajaan yang sama, komposisi potret, ruang tengah lega, kastil kanan bawah, bunga besar di sudut. |
| assets/lili.webp | WebP transparan lebar 920 | Peri mungil tersenyum melayang, tangan menyapa, rambut cokelat bersanggul, mahkota emas, gaun kelopak merah muda, sayap pirus, tongkat bintang. |
| assets/puzzle.webp | WebP 720 × 720 | Lili utuh di tengah padang bunga. Detail unik pada tiap bagian agar mudah dicocokkan. |
| icons/180.png, 192.png, 512.png, 640.png | PNG persegi sesuai nama | Potret Lili, latar kerajaan buram, wajah di pusat zona aman. Gunakan 640 untuk maskable. |

Ilustrasi utama dibuat khusus untuk proyek. Avatar, kristal, bentuk, hewan, bunga, buah dan dekorasi dunia masih berupa SVG sederhana di src/components/Art.tsx dan Landscape.tsx dengan beberapa ikon Lucide. Ganti melalui komponen Art berdasarkan id. Untuk aset pengganti, buat WebP transparan 512 × 512 dalam assets/objects dengan nama id. Gunakan arahan umum “satu objek besar, tampak depan, bentuk bulat, ilustrasi buku cerita pastel, tanpa teks”. Untuk kelompok warna pertahankan bentuk bunga yang sama. Pertahankan warna merah, kuning dan biru yang jelas. Untuk hewan tonjolkan kumis kucing, bercak sapi dan jengger ayam. Untuk buah tampilkan apel merah, anggur ungu dan pisang kuning. Untuk bentuk gunakan siluet lingkaran, segitiga dan persegi tanpa tambahan detail. Lili melayang dan berkedip dengan pose senyum dan tangan terangkat yang tetap. Jika mengganti pose, sesuaikan posisi kedipan di CSS. Animasi lambaian tangan terpisah belum tersedia.

Fredoka Variable dan Noto Naskh Arabic 700 dibundel lokal dari paket Fontsource. Lisensi ada pada paket npm. Gunakan karakter Unicode tunggal untuk huruf Arab.

## Audio

- assets/audio/music.wav adalah melodi sintetis orisinal berdurasi 16 detik. tap, yes, star dan gem dalam format WAV dipakai sebagai efek. Jalankan `node scripts/animals.mjs` untuk membuat ulang semua WAV. Perintah ini menimpa WAV dengan nama yang sama.
- kucing.wav, sapi.wav dan ayam.wav adalah tiruan sintetis sementara. Ganti dengan rekaman berlisensi saat tersedia.
- Belum ada paket rekaman narasi Indonesia. Speech Synthesis hanya memakai suara lokal berbahasa Indonesia bila ditemukan. Jika tidak tersedia, gunakan teks, contoh visual dan bantuan orang dewasa. Suara perangkat tidak ikut masuk cache.
- Untuk rekaman instruksi, simpan misalnya assets/audio/red.mp3 lalu isi audio pada soal red dengan /assets/audio/red.mp3. Dialog dan kosakata dapat dipetakan lewat recordings di src/services/audio.ts. Kunci adalah teks yang tampil, termasuk karakter Arab tunggal untuk tombol belajar.
- Siapkan alif.mp3, ba.mp3, ta.mp3, tsa.mp3 serta berkas pertanyaan alif-question.mp3 dan ba-question.mp3. Minta pengajar Hijaiyah memeriksa bentuk, makhraj dan kecocokan tiap berkas sebelum mengaktifkan. Pelafalan otomatis untuk materi ini dinonaktifkan. Jangan memetakan rekaman yang belum tersedia.
- Setelah mengganti aset, buat ulang build dan periksa cache dalam sesi baru. Pertahankan berkas individual di bawah 2 MiB atau tinjau batas Workbox.

