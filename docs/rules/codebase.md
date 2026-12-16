# Aturan codebase

[Indeks dan riwayat](../HISTORY.md).

## Batas pekerjaan

- Agent hanya mengerjakan UI. Backend, API, database, dan logika bisnis tidak disentuh dalam tugas UI.

- Komponen yang bisa dipakai ulang hanya menerima data lewat props. Dia tidak mengambil data sendiri.

- Data contoh disimpan di `data.ts` per fitur, nanti diganti query saat backend ada.

- `.env`, token, password, dan kunci SSH tidak dibaca dan tidak diubah.

- File `design.md` tidak boleh di-commit dan tidak boleh dibagikan, karena lisensinya (Foldline). Yang masuk repo hanya hasil ekstraknya, yaitu token di `app/globals.css`.

## Organisasi kode

- Selalu terapkan **one feature per folder**. Setiap fitur memiliki satu rumah di `src/features/<nama-fitur>/`. Ikuti rincian di bagian berikut.
- Simpan komponen bersama lintas fitur di `src/components`, komponen dasar di `src/components/ui`, dan hook bersama di `src/hooks`.
- Halaman atau komponen penghubung merakit data serta handler. Komponen tampilan menerima props.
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

## Pemeliharaan dokumentasi

Mulai dari [HISTORY](../HISTORY.md), kemudian baca empat dokumen `context/`. Buka aturan, rencana, dan audit yang relevan. Periksa status Git dan kode yang berkaitan dengan tugas untuk memastikan ringkasan masih benar. Hindari mengaudit ulang seluruh repo tanpa kebutuhan.

Setiap pekerjaan yang mengubah kode, keputusan, atau status project wajib memperbarui `docs/HISTORY.md` dan `docs/context/active-work.md`. Perbarui dokumen context lain bila faktanya berubah. Untuk pekerjaan panjang, catat hasil pada titik verifikasi dan sebelum handoff.

Daftarkan setiap dokumen Markdown baru di indeks HISTORY. Gunakan tautan relatif. Beri rencana status dan bedakan usulan dari keputusan yang sudah disepakati. Laporan audit mencantumkan tanggal, temuan, status perbaikan, dan bukti. Jangan menulis hasil pengujian lama sebagai verifikasi baru.

Satu informasi memiliki satu dokumen utama. Dokumen lain menautkannya. Pertahankan entri history lama, dan catat koreksi pada entri baru. Jangan menyimpan rahasia atau isi sumber desain berlisensi di docs.

## Pendampingan review untuk Aldi

Jika Aldi meminta diarahkan mereview kode sendiri, reviewer membimbing langkah demi langkah. Mulai dari tujuan kode, bagian kecil yang dibaca, hal yang diperiksa, serta alasannya. Beri ruang Aldi menilai sebelum melanjutkan. Gunakan bahasa Indonesia sederhana dan jelaskan istilah teknis sesuai kebutuhan.

Jika Aldi meminta penjelasan dengan bahasa bayi, gunakan bahasa sangat sederhana dan contoh konkret, tetap akurat dan menghormati Aldi. Preferensi ini khusus untuk komunikasi belajar dengan Aldi. Dokumentasi teknis, komentar kode, dan laporan kepada koordinator tetap memakai bahasa teknis yang jelas.

Reviewer tetap read-only dan tidak membuat agent tambahan.
