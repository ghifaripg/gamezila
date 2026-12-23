# Desain permainan

Splash menunggu dua ilustrasi utama. Beranda mengarah ke pembuatan avatar dan tiga dialog pendek atau langsung ke peta untuk pemain lama. Peta membuka misi, belajar bebas, soal, apresiasi lalu kristal. Setiap misi dapat diulang. Koleksi memuat aksesori, kristal dan lencana. Setelah semua dunia selesai, perayaan mengarah ke sertifikat PNG. Pengaturan dapat dibuka dari beranda dan layar permainan.

Setiap dunia berisi 12 soal. Sepuluh soal awal ada di questions.ts dan 50 soal tambahan ada di extra.ts. Maksimal 60 bintang.

| Dunia | Aktivitas | Kristal |
|---|---|---|
| Taman Bunga Pelangi | Enam warna bunga dan enam bentuk | Pelangi |
| Hutan Sahabat Ajaib | Suara dan ciri hewan, jenis dan warna buah | Kehidupan |
| Negeri Huruf dan Angka | Huruf A–F dan menghitung 1–6 kupu-kupu | Pengetahuan |
| Istana Bulan dan Bintang | Alif sampai Sin | Cahaya |
| Kastil Peri Ajaib | Tiga puzzle dan sembilan pola | Keajaiban |

Tidak ada batas waktu atau penalti. Anak boleh mengetuk gambar pada layar belajar. Alfabet A–Z dan angka 1–10 tersedia melalui pilihan materi lengkap. Pilihan terbatas hanya menyajikan materi yang diuji. Setelah dua kesalahan atau ketukan lampu, jawaban atau posisi puzzle mendapat sorotan. Ketuk potongan lalu tempatnya, atau seret menuju pusat tempat yang cocok. Puzzle dapat terdiri dari 4, 6, atau 8 bagian.

## Konfigurasi

1. Ubah judul, nama awal, peri, gaun, label utama, gelar, cerita dan jumlah potongan awal di `src/data/gameConfig.ts`. Sesuaikan metadata statis di index.html jika mengganti merek. Ubah warna di `src/styles.css`. Ganti SVG Avatar di Art.tsx untuk mengganti pemain. Pengaturan nama pemain lama melalui Ruang Orang Tua.
2. Tambahkan entri ber-ID unik di `maps.ts` dan minimal satu soal di `questions.ts`. Urutan array menentukan urutan permainan. Pilih ikon yang didukung Art, warna langit, warna dan nama kristal serta misi. Tambahkan dekorasi bila perlu di Landscape. Perbarui cerita dan tes jika jumlah dunia berubah.
3. Setiap soal memiliki id stabil, map, topic, kind, prompt dan hint. Jenis picture, animal, count, letter, arabic, match dan pattern memakai choices serta answer yang harus muncul tepat satu kali. Gunakan show untuk stimulus, lesson untuk materi tambahan dan audio untuk jalur rekaman. Puzzle memakai image persegi. Hitung jumlah bintang dari soal aktif. Gunakan tiga pilihan pendek agar muat di ponsel.
4. Untuk mekanisme baru, perluas union Question, tambahkan komponen di src/games dan pasangkan cabang Lesson serta Activity. Panggil answer dengan hasil boolean dan pertahankan tombol lanjut setelah berhasil. Tambah tes untuk input sentuh, jawaban salah dan pengulangan.
5. Nama hadiah per dunia ada di maps, aksesori mengikuti jumlah kristal berurutan dari nol. Satu ID soal bernilai satu bintang. Sesuaikan progress dan tes jika mengubah aturan.

## Progres

Kunci LocalStorage `nazila-game`, versi 2. Migrasi menandai kristal lama dengan awalan legacy agar akses lama tetap terbuka. Bintang tambahan tetap harus diperoleh. Data menyimpan ID soal selesai, tanggal, profil dan preferensi. Bintang, peta selesai, peta terbuka dan kristal dihitung kembali agar tidak bertambah saat bermain ulang. Jangan gunakan ulang ID untuk soal berbeda. ID lama di luar katalog tidak dihitung. Menambah syarat pada dunia lama dapat mengunci kembali dunia berikutnya sampai syarat baru dipenuhi. Naikkan version dan tulis migrasi di stores/game.ts bila mengganti ID atau struktur. Uji dengan salinan data lama. Posisi potongan yang belum selesai tidak disimpan.

Gerbang hitung sederhana memisahkan pengaturan orang tua. Reset meminta konfirmasi tambahan dan mempertahankan nama serta preferensi. Gerbang ini hanya mencegah sentuhan tidak sengaja.

