# Deployment dan instalasi

## GitHub dan Vercel

1. Jalankan build dan tes sesuai README. Buat repositori GitHub yang Anda kendalikan. Masukkan sumber, dokumentasi, public, konfigurasi, package.json dan package-lock.json. Abaikan node_modules, dist, .tmp serta hasil pengujian.
2. Di Vercel pilih Add New → Project, impor repositori GitHub dan pilih direktori yang berisi package.json.
3. Gunakan preset Vite, Node 22 yang kompatibel, instalasi npm ci, build npm run build, output dist. Tidak ada variabel rahasia. Pastikan pemakaian sesuai syarat paket gratis Anda.
4. Terbitkan hanya setelah pemilik menyetujui. Gunakan domain HTTPS di root. Routing hash seperti /#/map tidak membutuhkan rewrite server. Untuk subdirektori, ubah base Vite, scope, start_url, semua path aset absolut serta pemeriksaan cache terlebih dahulu.
5. Buka /manifest.webmanifest, /sw.js dan /icons/180.png. Uji muat ulang, mulai permainan dan periksa status Siap offline. Service worker baru menunggu sesi lama ditutup. Tutup semua tab dan aplikasi lalu buka lagi untuk mengambil pembaruan.

## iPhone

1. Buka alamat HTTPS game dengan Safari di iPhone. Alamat localhost komputer tidak dapat digunakan dari iPhone.
2. Tekan Bagikan (Share).
3. Pilih Tambahkan ke Layar Utama (Add to Home Screen).
4. Aktifkan opsi aplikasi web jika muncul lalu tekan Tambah.
5. Buka ikon dari Layar Utama saat masih terhubung. Tunggu Siap offline muncul di beranda atau pengaturan. Mainkan satu soal, tutup aplikasi, aktifkan mode pesawat lalu buka kembali untuk memeriksa progres dan aset.

Gunakan ikon yang sama saat melanjutkan. Penyimpanan aplikasi terpasang dapat berbeda dari sesi browser. iOS dapat menghapus cache dan progres, misalnya ketika ruang penyimpanan menipis atau data situs dibersihkan. Sambungkan kembali jika aset tidak tersedia. Simpan sertifikat secara terpisah. Tidak diperlukan App Store atau TestFlight.

