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
- Efek asli hewan menggunakan kucing.mp3, sapi.mp3 dan ayam.mp3. WAV sintetis lama tidak dipakai. Lihat [atribusi dan lisensi](../public/assets/audio/CREDITS.txt).
- Narasi baru ada di assets/audio/lili-id. Beberapa kosakata lama masih memakai assets/audio/lili. Teks dipetakan dalam src/data/recordings.ts. Untuk dialog tambahan, pasangkan teks dengan berkas MP3 lokal atau isi audio pada data soal. Sebanyak 40 soal memakai rekaman yang terkait dengan pertanyaan, termasuk bunyi hewan dan huruf Hijaiyah. Untuk 20 soal lainnya, game mencoba suara Indonesia lokal lebih dulu, kemudian panduan umum jika suara itu tidak tersedia. Panduan umum tidak mengucapkan jawaban. Sebagian tombol kosakata dan pelafalan alfabet tetap memerlukan suara lokal. Huruf Latin dikirim sebagai huruf kecil tanpa awalan deskriptif.
- Rekaman Hijaiyah dalam assets/audio/hijaiyah dihubungkan ke karakter dan pertanyaan melalui daftar hijaiyah di src/data/extra.ts. Dua belas rekaman sudah didengarkan untuk mengecek kecocokan dengan hurufnya. Belum ada validasi guru. Untuk menambah huruf, periksa pelafalan dan izin penggunaan terlebih dahulu.
- Setelah mengganti aset, buat ulang build dan periksa cache dalam sesi baru. Pertahankan berkas individual di bawah 2 MiB atau tinjau batas Workbox.

