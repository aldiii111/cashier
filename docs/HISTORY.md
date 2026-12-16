# Riwayat dan indeks project Cashier

Baca file ini lebih dulu, lalu empat dokumen context di bawah. Context merangkum keadaan terkini agar pekerjaan dapat dilanjutkan tanpa analisis penuh berulang. Tetap periksa status Git dan kode yang terkait tugas.

## Indeks seluruh dokumen project

| Dokumen | Kegunaan |
| --- | --- |
| [Gambaran project](context/overview.md) | Tujuan, stack, arah desain, menjalankan aplikasi |
| [Arsitektur](context/architecture.md) | Struktur, alur data, batas model |
| [Status UI](context/ui-status.md) | Yang sudah dibangun dan yang belum tersedia |
| [Pekerjaan aktif](context/active-work.md) | Fokus, keputusan terbaru, langkah berikutnya |
| [Aturan codebase](rules/codebase.md) | Aturan implementasi dan pembaruan dokumentasi |
| [Indeks rencana](plans/README.md) | Status rencana |
| [Rencana state keranjang](plans/cart-state.md) | Rancangan disepakati, implementasi ditunda |
| [Usulan UI admin](plans/admin-ui.md) | Saran yang belum menjadi spesifikasi |
| [Indeks audit](audits/README.md) | Laporan dan referensi audit historis |
| [Rekap audit terdahulu](audits/baseline-2026-12-16.md) | Perbaikan dan bukti verifikasi lama |
| [Handoff lama](PROJECT_HANDOFF.md) | Penunjuk pengganti handoff monolitik |
| [Instruksi agent](../AGENTS.md) | Urutan baca dan aturan Next.js lokal |
| [README](../README.md) | Pengantar repository |
| [PRD lama](../public/prd.md) | Referensi historis, pola history dua kolom sudah dibatalkan |

File desain lokal berlisensi tidak termasuk indeks dokumentasi yang dibagikan.

## 2026-12-16 — Penyimpanan dokumentasi ke Git

- Atas arahan Aldi, menyiapkan commit dokumentasi terstruktur, aturan codebase, preferensi reviewer, dan workflow Herdr.
- Commit mencakup penghapusan dua laporan audit lama yang sudah tercatat sebelum migrasi. Referensi historisnya tersedia di [indeks audit](audits/README.md).
- Pemeriksaan tautan lokal dan whitespace lulus. Tidak ada perubahan aplikasi. Hasil commit dapat diperiksa melalui git log.

## 2026-12-16 — Aturan satu fitur per folder

- Memeriksa struktur fitur, barrel, impor halaman history, serta lokasi komponen dan hook bersama.
- Memperjelas aturan one feature per folder, penggunaan data dan tipe, tanggung jawab route, ekspor fitur, serta lokasi store/hook. [Aturan codebase](rules/codebase.md).
- Bagian folder dibuat sesuai kebutuhan. Tidak ada refactor aplikasi atau perubahan rencana cart yang ditunda.
- Verifikasi dokumentasi melalui pemeriksaan tautan lokal dan git diff --check. Pengujian aplikasi tidak diulang.

## 2026-12-16 — Preferensi pendampingan reviewer

- Menyampaikan arahan Aldi kepada reviewer melalui hc send. Saat diminta, reviewer membimbing review kode langkah demi langkah dan menjelaskan analisis dengan bahasa sangat sederhana.
- Preferensi khusus komunikasi belajar dengan Aldi disimpan di [aturan codebase](rules/codebase.md). Tidak mengubah kode aplikasi.

## 2026-12-16 — Penempatan pane Herdr

- Menampilkan worker di kanan atas dan reviewer di kanan bawah melalui terminal.keep. Koordinator tetap di kiri. Tidak membuat agent baru atau mengubah hubungan parent.
- Worker dan reviewer selesai orientasi. Fokus dikembalikan ke koordinator.

## 2026-12-16 — Tim Herdr untuk latihan

- Aldi menetapkan koordinator dengan dua anak, worker dan reviewer. Kedua anak dilarang membuat agent tambahan.
- Agent dijalankan melalui herdr-core `hc` sebagai anak terminal koordinator. Worker menggunakan sandbox workspace-write, reviewer read-only. Belum ada tugas aplikasi.
- Koordinator mengelola dokumentasi utama. Worker mengimplementasikan tugas terbatas, reviewer memeriksa tanpa mengedit.
- Nama peran adalah `cashier-worker` dan `cashier-reviewer`. ID terminal bersifat sementara, periksa `hc ls` dan `hc get` sebelum berkomunikasi.
- Saat setup, reviewer pertama berhenti dengan SIGHUP dan dibuat ulang. Worker meminta persetujuan komunikasi melalui hc. Status kesiapan harus dicek sebelum penugasan.

## 2026-12-16 — Dokumentasi terstruktur

- Memecah handoff terbaru menjadi context, aturan, rencana, dan rekap audit. Handoff lama menjadi penunjuk.
- Menambahkan instruksi baca dan pemeliharaan docs ke AGENTS serta tautan masuk dari README.
- Menetapkan perapihan layout cashier sebagai fokus berikutnya. State keranjang ditunda. Saran admin disimpan sebagai usulan.
- Mempertahankan penghapusan dua laporan audit yang sudah ada sebelum pekerjaan ini. [Referensi historis](audits/README.md).
- Verifikasi migrasi mencakup tautan lokal, indeks dokumen, cakupan bagian handoff, dan whitespace diff. Aplikasi tidak berubah sehingga lint, build, dan browser tidak diulang.
- HEAD sebelum migrasi adalah `0c69271`. Perubahan dokumentasi ini belum di-commit.

## 2026-12-16 — Header history dan pemindahan handoff

Commit `0c69271` memindahkan handoff ke docs dan memperbaiki visibilitas header lima kolom. [Status UI](context/ui-status.md).

## 2026-12-16 — History responsif tiga tahap

Commit `62d6acd` menambahkan layout antara tiga kolom mengikuti lebar kontainer. [Status UI](context/ui-status.md).

## 2026-12-16 — Layout mobile cashier

Commit `2eae955` menyempurnakan layout satu layar, Sheet keranjang tunggal, container query produk, fokus/autofill, navbar, scrollbar, dan props CustomerInfo. File queries kosong dihapus, ProcessButton menerima callback async. [Arsitektur](context/architecture.md) dan [rekap audit](audits/baseline-2026-12-16.md).

## 2026-12-16 — Login dan signup

Commit `82d276d` menambahkan halaman auth, metadata, shell, error alert, input password, serta form reusable. Handoff mencatat tsc, lint, dan build lulus. Commit `7a978ef` memperbarui dokumentasi. [Status UI](context/ui-status.md).

## 2026-12-15 — Rancangan cart

Arsitektur store cart disepakati. Implementasinya kemudian ditunda pada percakapan 2026-12-16. [Rencana tersimpan](plans/cart-state.md).

## 2026-12-11 sampai 2026-12-13 — Struktur, desain, dan audit

Data contoh dipindah per fitur, SearchBar menjadi komponen bersama dengan value/onValueChange, dan komponen daftar memakai komposisi children. Token desain Minimalistic dan perbaikan audit dicatat dalam `d27d13b`. [Rekap perbaikan](audits/baseline-2026-12-16.md) dan [arah desain](context/overview.md).
