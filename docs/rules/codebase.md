# Aturan codebase

[Indeks dan riwayat](../HISTORY.md).

## Batas pekerjaan

- Agent hanya mengerjakan UI. Backend, API, database, dan logika bisnis tidak disentuh dalam tugas UI.

- Ikuti pola utama **Feature Container & Presentational Components** (lihat bagian di bawah): komponen tampilan yang dipakai ulang (*Presentational*) hanya menerima data lewat props kecil sesuai tugasnya, sedangkan *Feature Container* (`ProductPage`, `HistoryPage`, `CartSidebar`, `PaymentDialog`) menjadi titik perakitan fitur yang membaca `data.ts` (kelak diganti `store/` atau query saat integrasi).

- Data contoh disimpan di `data.ts` per fitur, nanti diganti query atau store saat backend/state masuk.

- Jangan membuat state bisnis palsu di tahap UI: dilarang menyimpan draft keranjang lokal palsu, mereset order pura-pura, atau menjalankan simulator transaksi (timer, gagal acak, status sukses otomatis). Jika handler data belum terhubung, kontrol tampil aman (`readOnly` atau `disabled`).

- `.env`, token, password, dan kunci SSH tidak dibaca dan tidak diubah.

- File `design.md` tidak boleh di-commit dan tidak boleh dibagikan, karena lisensinya (Foldline). Yang masuk repo hanya hasil ekstraknya, yaitu token di `app/globals.css`.

## Pola utama: Feature Container & Presentational Components

Seluruh fitur UI wajib mengikuti pembagian **tiga lapis** berikut agar kode tetap ramping dan agent tidak membuat kontrak props berlebihan:

```text
Lapis 1: Route / Layout (app/**/layout.tsx)
   └── Memasang kerangka halaman & Feature Container (<CartSidebar />)
          │
Lapis 2: Feature Container (ProductPage, HistoryPage, CartSidebar, PaymentDialog)
   └── Membaca sumber data fitur (data.ts -> kelak store/query) + state UI lokal,
       lalu memecah props spesifik ke komponen anak
          │
Lapis 3: Presentational Components (CustomerInfo, CartItem, CardProduct, CashPayment, dll.)
   └── Murni menerima props kecil sesuai tugasnya sendiri / komposisi children
```

1. **Lapis 1 — Route & Layout (`app/**/layout.tsx`)**
   - Bertugas menyusun kerangka viewport dan posisi panel. Pertahankan `layout.tsx` tetap tipis (Server Component bila tidak butuh state sendiri).
   - Pasang Feature Container secara langsung (contoh: `<CartSidebar />`). Jika kelak ada data awal dari server, kirim hanya data server yang *serializable* seperlunya (contoh: `tables?: string[]`).
   - **Larangan**: Jangan menyuapi Feature Container dari `layout.tsx` dengan objek fixture raksasa atau belasan props gabungan milik komponen anak.

2. **Lapis 2 — Feature Container / Perakit Fitur**
   - Satu komponen induk `"use client"` per area fitur (seperti `ProductPage`, `HistoryPage`, `CartSidebar`, dan `PaymentDialog`) bertugas membaca `data.ts` (kelak `useCartStore` atau query), memegang state UI lokal panel/dialog (buka/tutup modal, tab metode, pencarian/filter, fokus), serta merakit komponen anak.
   - Boleh menurunkan nilai tampilan langsung yang deterministik dari data yang dipegangnya (seperti `isEmpty`, filter daftar, atau total ringkasan tampilan dari item fitur) tanpa memindahkan logika tersebut ke `layout.tsx`.
   - **Larangan**: Jangan memperlakukan Feature Container seperti komponen atomik yang meminta "mega-props" (10–20 props operan seluruh anaknya), dan jangan membuat file wrapper tambahan hanya untuk mengoper props ke Feature Container.

3. **Lapis 3 — Presentational Components (Komponen Tampilan Reusable)**
   - Hanya menerima data dan callback yang benar-benar dipakainya lewat props ringkas; tidak mengimpor `data.ts` atau store global secara langsung.
   - Jika nilai tampilan sudah bisa dihitung langsung dari prop utamanya sendiri (contoh: harga baris aktif `dish.price * quantity` dari prop `item` di `CartItem`), turunkan langsung di komponen tersebut — jangan menambah prop duplikat dari luar. *(Berbeda dengan data arsip transaksi masa lalu seperti `OrderItem.lineTotal` di `HistoryDetail` yang memang disimpan di model data).*
   - Gunakan komposisi `children` / slot pada pembungkus daftar atau laci (`CardList`, `CartList`, `HistoryList`, `MobileCartSheet`) agar pembungkus tidak mengoper data/callback item (*tanpa prop drilling*).

## Organisasi kode

- Selalu terapkan **one feature per folder**. Setiap fitur memiliki satu rumah di `src/features/<nama-fitur>/`. Ikuti rincian di bagian berikut.
- Simpan komponen bersama lintas fitur di `src/components`, komponen dasar di `src/components/ui`, dan hook bersama di `src/hooks`.
- Halaman atau komponen penghubung merakit data serta handler. Komponen tampilan menerima props.
- Utamakan CSS breakpoint/container query untuk ukuran dan susunan responsif. Gunakan JavaScript media query hanya bila perilaku interaksi memang perlu berubah; jangan menghitung lebar layout di JavaScript jika CSS dapat mengaturnya.
- Pakai token `app/globals.css` dan helper `cn` dari `src/lib/utils.ts` untuk menjaga penggabungan kelas tipografi.
- Pertahankan logo project, ikon Lucide, fokus keyboard, label aksesibel, dan dukungan reduced motion.
- Baca panduan Next.js lokal yang relevan sesuai instruksi `AGENTS.md` sebelum menulis kode.

## Satu fitur per folder

Tempatkan seluruh implementasi khusus fitur di `src/features/<nama-fitur>/`, mengikuti pola product, cart, history, dan auth yang sudah ada. Satu fitur dapat melayani beberapa halaman. Login dan signup tetap berada di fitur auth. Halaman admin tidak otomatis memerlukan salinan fitur product atau history.

```text
src/features/<nama-fitur>/
├── components/
├── data.ts
├── types.ts
├── index.ts
└── store/
```

Struktur ini menunjukkan lokasi tanggung jawab. Buat hanya bagian yang diperlukan. Folder store dipakai jika fitur membutuhkan state bersama. Tidak perlu membuat file kosong agar semua fitur tampak seragam.

- `components/` menampung komponen milik fitur. Komponen yang digunakan ulang tetap menerima data dan handler lewat props.
- `data.ts` menampung data contoh fitur. Halaman boleh mengimpornya langsung seperti pola product dan history saat ini.
- `types.ts` menampung tipe khusus fitur. Model yang digunakan lintas fitur tetap berada di `src/types/index.ts`.
- `index.ts` mengekspor komponen dan tipe yang diperlukan pemakai di luar fitur. Ikuti pola impor halaman dari barrel fitur. Di dalam fitur, gunakan impor relatif untuk komponen saudara.
- Store atau hook khusus fitur tetap berada di folder fitur tersebut. Contohnya, rancangan store cart berada di `src/features/cart/store/`.
- `app/` menangani route, layout, metadata, dan perakitan UI. Pencarian, filter, serta state tampilan lokal boleh berada di halaman sesuai pola saat ini. Komponen khusus fitur ditempatkan di folder fiturnya.
- Komponen yang benar-benar dipakai lintas fitur ditempatkan di `src/components/`, komponen dasar di `src/components/ui/`, dan hook bersama di `src/hooks/`. SearchBar dan use-mobile menjadi contoh pola ini.
- Hindari ketergantungan ke detail internal fitur lain. Jika komponen menjadi kebutuhan bersama, tempatkan di lokasi bersama seperti pemindahan SearchBar dari product. Jika komposisi memerlukan kemampuan fitur lain, gunakan ekspor publik fitur tersebut.

Aturan ini mengarahkan perubahan berikutnya. Aturan ini tidak memerintahkan refactor seluruh project di luar cakupan tugas.

## Aliran props dan pemilik state UI

- Props langsung dari *Feature Container* ke *Presentational Component* adalah pola utama. Hindari rantai komponen perantara yang hanya meneruskan data tanpa memakainya.
- Gunakan komposisi `children`/slot pada wrapper tampilan (`CartList`, `CardList`, `HistoryList`, `MobileCartSheet`). Perakit langsung merender item; wrapper tidak menerima data dan callback yang hanya digunakan item.
- Jangan menambah React Context, store baru, atau komponen wrapper hanya untuk menyembunyikan props.
- Satu sumber nilai (*single source of truth*) per field: state tampilan lokal (seperti tab metode bayar atau ketikan input mentah di dalam dialog pembayaran) dimiliki oleh *Feature Container* terkait dan diteruskan satu arah ke komponen tampilan anaknya. Jangan menyalin (*mirror*) props ke `useState` atau menyinkronkannya dengan `useEffect`.
- Jembatan antar fitur (misalnya `CartSidebar` membuka `PaymentDialog`) hanya mengirim data ringkasan dan callback siklus modal yang diperlukan di perbatasan fitur, bukan membocorkan seluruh state internal fitur tujuan ke fitur pemanggil.

Rujukan: [React, props dan composition sebelum Context](https://react.dev/learn/passing-data-deeply-with-context#before-you-use-context), [hindari mirror props ke state](https://react.dev/learn/choosing-the-state-structure#dont-mirror-props-in-state), dan [satu pemilik untuk setiap state](https://react.dev/learn/sharing-state-between-components#a-single-source-of-truth-for-each-state).

## Pemeliharaan dokumentasi

Mulai dari [HISTORY](../HISTORY.md), kemudian baca empat dokumen `context/`. Buka aturan, rencana, dan audit yang relevan. Periksa status Git dan kode yang berkaitan dengan tugas untuk memastikan ringkasan masih benar. Hindari mengaudit ulang seluruh repo tanpa kebutuhan.

Setiap pekerjaan yang mengubah kode, keputusan, atau status project wajib memperbarui `docs/HISTORY.md` dan `docs/context/active-work.md`. Perbarui dokumen context lain bila faktanya berubah. Untuk pekerjaan panjang, catat hasil pada titik verifikasi dan sebelum handoff.

Daftarkan setiap dokumen Markdown baru di indeks HISTORY. Gunakan tautan relatif. Beri rencana status dan bedakan usulan dari keputusan yang sudah disepakati. Laporan audit mencantumkan tanggal, temuan, status perbaikan, dan bukti. Jangan menulis hasil pengujian lama sebagai verifikasi baru.

Satu informasi memiliki satu dokumen utama. Dokumen lain menautkannya. Pertahankan entri history lama, dan catat koreksi pada entri baru. Jangan menyimpan rahasia atau isi sumber desain berlisensi di docs.

## Pendampingan review untuk Aldi

Jika Aldi meminta diarahkan mereview kode sendiri, reviewer membimbing langkah demi langkah. Mulai dari tujuan kode, bagian kecil yang dibaca, hal yang diperiksa, serta alasannya. Beri ruang Aldi menilai sebelum melanjutkan. Gunakan bahasa Indonesia sederhana dan jelaskan istilah teknis sesuai kebutuhan.

Jika Aldi meminta penjelasan dengan bahasa bayi, gunakan bahasa sangat sederhana dan contoh konkret, tetap akurat dan menghormati Aldi. Preferensi ini khusus untuk komunikasi belajar dengan Aldi. Dokumentasi teknis, komentar kode, dan laporan kepada koordinator tetap memakai bahasa teknis yang jelas.

Reviewer tetap read-only dan tidak membuat agent tambahan.
