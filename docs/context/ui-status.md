# Status UI

Diperbarui 2026-12-18. [Indeks dan riwayat](../HISTORY.md).

| Area | Kondisi sekarang | Belum tersedia |
| --- | --- | --- |
| Product | Pencarian, filter kategori, kartu responsif, empty state | Loading/error daftar dan koneksi Add to Cart |
| Cart | Container fixture mandiri, aside Product, Sheet mobile, total dari item, konfirmasi clear | Handler data, Zustand, Add to Cart, persistensi, transaksi |
| History | Pencarian, pilihan baris, pagination UI, detail desktop/Sheet responsif | Integrasi transaksi dan loading/error daftar |
| Login/signup | Layout dan form UI beserta komponen reusable | Backend autentikasi dan audit manual akhir |
| Admin | Empat route dan layout dasar | Kerangka navigasi serta isi halaman |
| Payment | Popup Cash/QRIS, summary dari props, metode/ketikan UI lokal, dua ScrollArea, Confirm disabled | Callback transaksi, validasi domain, QRIS asli, integrasi store |
| Tema | Token terang/gelap | Tombol pengubah tema |

## Perilaku layout yang sudah dibangun

Kasir memakai `h-dvh overflow-hidden` dan guliran internal. Cart hanya terpasang di Product; desktop tampil mulai 768px. Mobile Product memakai satu Sheet kanan dengan tombol Order mengambang serta ruang bawah konten. History tidak menampilkan pemicu cart.

Lebar CartSidebar desktop memakai kelas CSS `md:w-72 lg:w-80 xl:w-96`; tidak ada pengukuran lebar manual di JavaScript dan tidak ada komponen shadcn terpisah untuk menghitungnya. `MobileCartSheet` membungkus tombol mengambang dan panel `Sheet` mobile melalui komposisi `children`. Pemeriksaan `matchMedia` hanya membantu perilaku mobile (auto-close saat resize, estafet modal) dan fokus.

Grid produk mengikuti lebar kontainer dengan 2 kolom dasar, 3 mulai 36rem, dan 4 mulai 50rem. Susunan harga dan tombol kartu berubah mulai lebar kartu 14rem.

History mengikuti lebar kontainer. Di bawah 28rem, baris bertumpuk tanpa header. Dari 28rem sampai sebelum 44rem, tabel memakai tiga kolom. Mulai 44rem, tabel memakai lima kolom. Commit `0c69271` memperbaiki visibilitas header lima kolom.

Area History minimal 1.100px memakai daftar dan panel detail kanan 380px secara bersamaan. Area lebih sempit memakai Sheet kanan, penuh pada mobile. Detail hanya baca, tanpa refund atau cetak. Fixture dirapikan agar item dan nominal konsisten.

Visibilitas panel History dan shell cart mengikuti CSS sejak first paint untuk mencegah kedipan navigasi. Popup payment memiliki header/footer tetap serta dua area scroll dengan tinggi terbatas. Preview memakai fixture statis di CartSidebar; field/tombol data tanpa handler readonly atau disabled. Metode dan input nominal Payment dapat diedit sebagai state UI lokal. Clear/Confirm tidak menjalankan perubahan pesanan atau pembayaran.

## Pekerjaan terbuka

Belum dikerjakan, dengan alasannya:

- Perapihan kontrak UI selesai; integrasi Zustand dikerjakan Aldi kemudian dengan mentor. Lihat [rencana keranjang](../plans/cart-state.md).

- Belum ada tampilan loading dan error untuk daftar data. Rekomendasi: tambahkan prop `isLoading` dan `error` di `CardList` dan `HistoryList`.

- Tombol mode gelap belum dibuat. Tokennya sudah siap.

- Halaman `/login` dan `/signup` sudah dibangun di `82d276d`, namun masih perlu audit manual akhir (termasuk pertimbangan menghapus `previewNotice` sementara dari `LoginForm.tsx` dan `SignupForm.tsx` agar komponen form benar-benar murni sebelum backend masuk).

- Halaman `/admin/*` masih teks polos, belum diberi kerangka tampilan (rencana polanya sudah ada di `design.md` lokal versi 2.1.0, tetapi halaman-halamannya sendiri belum dibangun).

- Sisa rapi-rapi kecil: ukuran sentuh checkbox, radio, dan item select; periksa ulang penanda fokus di semua komponen; pastikan tidak ada nama token lama yang masih dipakai; isi halaman non-kasir.

- Script uji klik tidak disimpan di repo, jadi harus dibuat lagi kalau ingin diulang.

- JetBrains Mono tidak bisa diunduh saat build. Kalau ingin dipakai, tambahkan sebagai file lokal, jangan ambil dari internet saat build.

## Bukti

Hasil sebelumnya tercatat di [rekap audit](../audits/baseline-2026-12-16.md). [Review terbaru props dan scroll](../audits/ui-props-scroll-2026-12-17.md) menggantikan perilaku demo pada audit sebelumnya: kontrak angka/status dari props pada tahap lama, simulator sudah dihapus, scroll panjang dan navigasi stabil telah diuji pada tahap itu. Kontrak Payment kini disederhanakan sesuai rencana 2026-12-18; bukti lama bukan verifikasi kontrak baru. Build produksi belum dinyatakan lulus; tidak ada integrasi transaksi asli.
