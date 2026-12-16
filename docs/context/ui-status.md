# Status UI

Diperbarui 2026-12-16. [Indeks dan riwayat](../HISTORY.md).

| Area | Kondisi sekarang | Belum tersedia |
| --- | --- | --- |
| Product | Pencarian, filter kategori, kartu responsif, empty state | Loading/error daftar dan koneksi Add to Cart |
| Cart | Aside desktop, Sheet mobile, data contoh dan total terhitung | Store, perubahan item terhubung, proses transaksi |
| History | Pencarian, pilihan baris, pagination UI, layout responsif | Detail transaksi dan loading/error daftar |
| Login/signup | Layout dan form UI beserta komponen reusable | Backend autentikasi dan audit manual akhir |
| Admin | Empat route dan layout dasar | Kerangka navigasi serta isi halaman |
| Payment | Tipe dan barrel | UI pembayaran |
| Tema | Token terang/gelap | Tombol pengubah tema |

## Perilaku layout yang sudah dibangun

Kasir memakai `h-dvh overflow-hidden` dan guliran internal ScrollArea. Cart desktop tampil mulai 768px. Mobile memakai satu Sheet kanan dengan tombol Order mengambang serta ruang bawah konten.

Grid produk mengikuti lebar kontainer dengan 2 kolom dasar, 3 mulai 36rem, dan 4 mulai 50rem. Susunan harga dan tombol kartu berubah mulai lebar kartu 14rem.

History mengikuti lebar kontainer. Di bawah 28rem, baris bertumpuk tanpa header. Dari 28rem sampai sebelum 44rem, tabel memakai tiga kolom. Mulai 44rem, tabel memakai lima kolom. Commit `0c69271` memperbaiki visibilitas header lima kolom.

## Pekerjaan terbuka

Belum dikerjakan, dengan alasannya:

- Integrasi state keranjang ditunda sesuai keputusan terbaru. Lihat [rencana keranjang](../plans/cart-state.md).

- Belum ada tampilan loading dan error untuk daftar data. Rekomendasi: tambahkan prop `isLoading` dan `error` di `CardList` dan `HistoryList`.

- Tombol mode gelap belum dibuat. Tokennya sudah siap.

- Halaman `/login` dan `/signup` sudah dibangun di `82d276d`, namun masih perlu audit manual akhir (termasuk pertimbangan menghapus `previewNotice` sementara dari `LoginForm.tsx` dan `SignupForm.tsx` agar komponen form benar-benar murni sebelum backend masuk).

- Halaman `/admin/*` masih teks polos, belum diberi kerangka tampilan (rencana polanya sudah ada di `design.md` lokal versi 2.1.0, tetapi halaman-halamannya sendiri belum dibangun).

- Sisa rapi-rapi kecil: ukuran sentuh checkbox, radio, dan item select; periksa ulang penanda fokus di semua komponen; pastikan tidak ada nama token lama yang masih dipakai; isi halaman non-kasir.

- Script uji klik tidak disimpan di repo, jadi harus dibuat lagi kalau ingin diulang.

- JetBrains Mono tidak bisa diunduh saat build. Kalau ingin dipakai, tambahkan sebagai file lokal, jangan ambil dari internet saat build.

## Bukti

Hasil pengujian sebelumnya tercatat di [rekap audit](../audits/baseline-2026-12-16.md). Pengujian aplikasi belum diulang pada migrasi dokumentasi ini. Klik tombol pada UI contoh belum membuktikan integrasi transaksi berfungsi.
