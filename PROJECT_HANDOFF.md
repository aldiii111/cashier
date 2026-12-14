# Handoff Project Kasir (POS)

Diperbarui 2026-12-14. Versi sebelumnya 2026-12-13.



## Baca ini dulu

Dokumen ini untuk siapa pun, manusia atau agent, yang melanjutkan kerja di project ini. Semua isi di sini benar saat ditulis. Kalau dibaca beberapa hari kemudian, cek dulu keadaan aslinya dengan `git status` dan `git log`, karena bisa sudah berubah.

Project ini masih tahap **UI saja**. Backend, database, dan logika bisnis belum dikerjakan dan bukan bagian tugas UI.



## Status sekarang (ringkas)

- Commit terakhir: `d27d13b` (`refactor: apply Minimalistic design system and accessibility fixes`), `main` berada 1 commit di depan `origin/main`.

- Seluruh perubahan refactor tampilan "Minimalistic", perbaikan aksesibilitas/antislop, update `.gitignore` (`design.md`), dan folder laporan audit `anti-slop/` sudah masuk git (47 file).

- `design.md` lokal (di-ignore git) sudah ditulis ulang menjadi dokumen sistem desain project versi 2.1.0.

- `pnpm run lint` bersih (exit 0).

- `pnpm run build` sukses (exit 0), 10 halaman jadi.

- Semua halaman membalas HTTP 200.

- Halaman `/product` dan `/history` tidak melebar ke samping di layar 375px.



## Tujuan project

Latihan memakai agent sebagai pekerja UI, dengan Aldi sebagai PM dan reviewer. Yang dilatih: UI, komponen yang bisa dipakai ulang, satu fitur satu folder, dan UI yang siap menerima data asli.

Backend dan logika bisnis dipelajari terpisah, agent sebagai mentor, dan Aldi yang menulis kodenya.



## Aturan kerja

- Agent hanya mengerjakan UI. Backend, API, database, dan logika bisnis tidak disentuh dalam tugas UI.

- Komponen yang bisa dipakai ulang hanya menerima data lewat props. Dia tidak mengambil data sendiri.

- Data contoh disimpan di `data.ts` per fitur, nanti diganti query saat backend ada.

- `.env`, token, password, dan kunci SSH tidak dibaca dan tidak diubah.

- File `design.md` tidak boleh di-commit dan tidak boleh dibagikan, karena lisensinya (Foldline). Yang masuk repo hanya hasil ekstraknya, yaitu token di `app/globals.css`.



## Struktur folder

- `app/` berisi halaman. `(cashier)` untuk product dan history, `(auth)` untuk login dan signup, `(admin)` untuk dashboard, products, staff, histories.

- `src/features/` berisi 7 fitur: product, cart, history, auth, payment, dashboard, staff. Fitur `auth` dan `payment` baru punya `types.ts` dan `index.ts` (tanpa komponen), sedangkan `dashboard` dan `staff` masih kosong.

- `src/components/ui/` berisi 21 komponen dasar (button, input, card, select, dan lain-lain).

- `src/components/` berisi komponen bersama antar fitur: `SearchBar` dan `navbar/`.

- Setiap fitur punya `components/`, `data.ts`, `types.ts`, dan `index.ts` (barrel, file yang mengumpulkan export).



## Yang sudah selesai

Tahap 1, merapikan struktur:

- Data contoh di halaman product dan history dipindah ke `data.ts`.

- Data contoh keranjang dipindah ke `src/features/cart/data.ts`, berisi `DUMMY_CART_ITEMS` (5 item).

- `SearchBar` dinaikkan ke `src/components/SearchBar.tsx`, supaya fitur history tidak lagi mengimpor dari fitur product.

- Daftar kategori produk dipindah ke `product/data.ts`. Teks "Show all" tetap di halaman karena itu penanda UI, bukan data.

- Prop `onChange` di `SearchBar` dibuang. Sekarang hanya `value` dan `onValueChange`.



Tahap 2, refactor tampilan "Minimalistic":

- Token warna, ukuran huruf, radius, bayangan, dan durasi animasi diekstrak dari `design.md` ke `app/globals.css`. Hasilnya, tema bisa diganti cukup dengan mengubah file itu.

- Radius memakai satu sumber, `--radius: 16px`, lalu diturunkan menjadi 10 / 16 / 24 / 28 px sesuai DESIGN.md.

- Font memakai Inter untuk teks dan judul. Font mono memakai font sistem karena JetBrains Mono gagal diunduh saat build.

- Efek kaca (blur) hanya dipakai di navbar.

- Token mode gelap sudah lengkap, tetapi tombol pengubah tema belum dibuat.

- Aturan animasi untuk pengguna yang memintanya dikurangi (`prefers-reduced-motion`) sudah ada.



Tahap 3, audit:

- `anti-slop/audit-001-2026-12-11.md` berisi 17 temuan, status gate masih gagal.

- `anti-slop/audit-002-2026-12-11.md` berisi 22 temuan, termasuk masukan dari skill apple-design.

- Audit terbaru dijalankan sambil langsung memperbaiki (mode "during"). Hasilnya ada di bagian berikut.

- Seluruh hasil refactor, perbaikan audit, dan laporan `anti-slop/` sudah di-commit di `d27d13b`.

- `design.md` (lokal, di-ignore git) sudah ditulis ulang 2026-12-13 jadi sistem desain project ini (versi 2.1.0). Isinya: token yang benar-benar dipakai, aturan komponen, pola halaman kasir, dan rencana pola halaman login, signup, serta admin.



## Perbaikan terakhir (antislop, 2026-12-13)

Dijalankan dengan skill `antislop`, `antislop-ui`, `antislop-human`, `antislop-code`, dan `antislop-layoutmobile`.

Semua poin di bawah sudah dikerjakan dan dicek ulang.



Bug yang membuat tampilan salah:

- Tulisan di tombol "Process Order" tidak terlihat, hitam di atas hitam. Penyebabnya, alat penggabung class bernama `cn` mengira `text-label` adalah nama warna, jadi warna putih tombol ikut terhapus. Perbaikan: `src/lib/utils.ts` sekarang memakai `cn` buatan sendiri yang tahu `text-label`, `text-small`, dan kawan-kawannya adalah ukuran huruf. Ke-21 file di `src/components/ui/` diarahkan ke file itu.

- Judul memakai variabel font yang tidak pernah dibuat (`var(--font-display)`). Sekarang memakai `var(--font-heading)`, di `app/globals.css`.

- Class `.no-scrollbar` dipakai di `app/(cashier)/product/page.tsx` tapi belum pernah ditulis di CSS, jadi tidak ada efeknya. Sekarang sudah didefinisikan di `app/globals.css`.

- Tombol dasar memakai `outline-none`, yang mematikan penanda fokus untuk pengguna keyboard. Class itu dibuang dari `src/components/ui/button.tsx`.



Keterbacaan dan kontras:

- Garis tepi kolom isian terlalu pudar. Warna `--input` dinaikkan dari 0.14 ke 0.45, kontras 1.4:1 menjadi 3.3:1 (batas minimal 3:1 untuk batas komponen). Berlaku di mode terang dan gelap.

- Saat kolom isian dipilih, penandanya terlalu samar. Sekarang garis tepi biru ditambah bayangan 1px penuh, di `src/components/ui/input.tsx`, `src/components/SearchBar.tsx`, dan `FIELD_SHELL` pada `src/features/cart/components/CustomerInfo.tsx`.

- Semua pasangan warna teks dihitung ulang dengan rumus kontras WCAG. Hasilnya semua di atas 4.5:1.



Keyboard dan pembaca layar:

- Baris tabel history dulu hanya bisa diklik dengan mouse. Sekarang berupa `<button>` sungguhan, punya `aria-pressed`, dan bisa dicapai dengan tombol Tab. File: `src/features/history/components/HistoryItem.tsx`.

- Tombol panah pagination tidak punya nama. Sekarang ada `aria-label="Previous page"` dan `"Next page"`, plus `aria-current` untuk halaman aktif. File: `src/features/history/components/Pagination.tsx`.

- Label "Order Type" dan "Select Table" dulu hanya teks biasa. Sekarang memakai `<label for>` yang terhubung ke id pilihannya. File: `src/features/cart/components/CustomerInfo.tsx`.

- Titik status di history dulu membedakan hanya lewat warna. Sekarang bentuknya juga berbeda: titik penuh untuk selesai, cincin untuk belum.

- Ukuran sasaran sentuh dinaikkan ke 44px lewat lapisan tak terlihat, jadi tampilannya tetap kecil. Berlaku untuk `FilterBadge`, tombol "Add to Cart", tombol hapus di kotak pencarian, dan link navbar.

- Urutan judul dirapikan. Judul halaman memakai `h1`, nama menu di keranjang memakai `h3`, supaya tidak ada tingkat judul yang melompat.



Mobile:

- Halaman kasir dulu memaksa tinggi layar penuh, jadi di ponsel isinya terpotong. Sekarang `min-h-dvh` di ponsel dan tetap `md:h-screen` di desktop. File: `app/(cashier)/layout.tsx`.

- Tabel history punya 5 kolom kaku. Di kotak yang sempit, header tabel disembunyikan dan tiap baris disusun jadi 3 baris kecil: invoice dan total di atas, nama pelanggan di tengah, tanggal dan pembayaran di bawah. Pengaturannya memakai container query, artinya mengikuti lebar kotak tabel, bukan lebar layar. File: `src/features/history/components/HistoryItem.tsx` dan `HistoryList.tsx`.

- Hasil ukur di lebar 375px: lebar halaman tetap 375, tidak ada geseran ke samping.



Isi dan perilaku:

- Total keranjang dulu selalu tampil $0.00 karena tidak dihitung. Sekarang dijumlahkan dari `DUMMY_CART_ITEMS`, di `src/features/cart/components/CartSidebar.tsx`.

- Menu "Logout" dulu tidak melakukan apa-apa. Sekarang menuju `/login` lewat `Link`. File: `src/components/navbar/Profile.tsx`.

- Gambar produk dulu semuanya dimuat langsung. Sekarang hanya kartu pertama yang diprioritaskan, sisanya dimuat saat perlu. File: `src/features/product/components/CardProduct.tsx` dan `app/(cashier)/product/page.tsx`.



Kebersihan kode:

- Komentar panjang dipangkas jadi 1 sampai 2 baris, hanya yang menjelaskan alasan. Aturan ini dari skill antislop-code.



## Bukti verifikasi

- `pnpm run lint` exit 0.

- `pnpm run build` exit 0, 10 halaman statis.

- Uji klik dengan Playwright di 375x812 dan 1440x900, tanpa error di console. Yang diuji: pencarian dan tombol hapusnya, filter kategori, tambah ke keranjang, menu profil, Logout ke `/login`, ubah tipe order, ubah meja, tombol proses order, pencarian history, memilih baris, dan pagination.

- Lebar halaman di 375px: 375, tidak ada geseran horizontal.

- Semua halaman membalas HTTP 200: `/`, `/product`, `/history`, `/login`, `/signup`, `/admin/dashboard`, `/admin/products`, `/admin/staff`, `/admin/histories`.



## Masalah yang masih terbuka

Belum dikerjakan, dengan alasannya:

- Tombol "Add to Cart", tombol tambah/kurangi/hapus di keranjang, dan "Process Order" belum punya aksi karena state keranjang belum ada. Ini keputusan PM dan dicatat sebagai pengecualian, bukan lulus. Pekerjaannya disebut "task UI 5" dan masih ditunda.

- Belum ada tampilan loading dan error untuk daftar data. Rekomendasi: tambahkan prop `isLoading` dan `error` di `CardList` dan `HistoryList`.

- Tombol mode gelap belum dibuat. Tokennya sudah siap.

- Halaman `/login`, `/signup`, dan `/admin/*` masih teks polos, belum diberi kerangka tampilan (rencana polanya sudah ada di `design.md` lokal versi 2.1.0, tetapi halaman-halamannya sendiri belum dibangun).

- Sisa rapi-rapi kecil: ukuran sentuh checkbox, radio, dan item select; periksa ulang penanda fokus di semua komponen; pastikan tidak ada nama token lama yang masih dipakai; isi halaman non-kasir.

- Script uji klik tidak disimpan di repo, jadi harus dibuat lagi kalau ingin diulang.

- JetBrains Mono tidak bisa diunduh saat build. Kalau ingin dipakai, tambahkan sebagai file lokal, jangan ambil dari internet saat build.



## Cara menjalankan

    pnpm install
    pnpm run dev      # server pengembangan
    pnpm run lint     # cek aturan kode
    pnpm run build    # build produksi
    pnpm start        # jalankan hasil build

Kalau port masih dipegang server lama, matikan dulu prosesnya dengan `kill` pada PID-nya. Server baru akan gagal naik kalau port dipakai.



## Riwayat singkat

- Clearday dipakai sebagai arah desain, lalu dibatalkan karena hasilnya tidak disukai. Arah sekarang "Minimalistic": monokrom dengan satu aksen biru, Inter, tombol ink.

- Komponen yang dipakai dari arah itu: token warna, tipografi, radius, bayangan, dan motion; komponen button, input, card, badge, nav, table; efek kaca hanya di nav. Bagian landing page tidak dipakai.

- Logo produk tetap milik Aldi, tidak diganti.

- Ikon tetap Lucide, keputusan Aldi.

- "History dua kolom" dari PRD lama dibatalkan karena konteksnya sudah tidak berlaku.



## Yang tidak boleh disentuh

- Backend, logika bisnis, API, dan database dalam tugas UI.

- `.env`, token, password, kunci SSH, dan file rahasia lain.
