# Pekerjaan aktif

Diperbarui 2026-12-16. [Indeks dan riwayat](../HISTORY.md).

## Posisi terakhir

Dokumentasi terstruktur sudah tersedia. Tim Herdr dibuka dengan koordinator, satu worker, dan satu reviewer. Belum ada tugas aplikasi. Layout belum diubah.

## Fokus berikutnya

Merapikan layout cashier sesuai arahan Aldi. Bagian layout yang akan diubah dan kriteria visual belum ditentukan. Mulai pembahasan dari tampilan product/history dan panel keranjang yang ada, lalu catat rencana yang disepakati sebelum implementasi.

## Keputusan yang berlaku

- Selesaikan rancangan UI lebih dulu.
- State keranjang dan integrasi Zustand ditunda. [Rencana tersimpan](../plans/cart-state.md).
- Saran admin masih usulan. [Catatan admin](../plans/admin-ui.md).
- Backend tetap di luar tugas UI.

## Kondisi saat migrasi

HEAD yang diperiksa adalah `0c69271`. Dua laporan lama dalam `anti-slop/` sudah berstatus terhapus sebelum migrasi ini dan tidak dipulihkan. Ringkasan audit tetap tersedia di docs, dengan lokasi historis tercatat di indeks audit.

## Verifikasi terakhir

Tautan dan kelengkapan pemindahan dokumentasi diperiksa pada migrasi ini. Lint, build, dan browser belum dijalankan ulang karena tidak ada perubahan aplikasi. Lihat [bukti terdahulu](../audits/baseline-2026-12-16.md).

## Workflow Herdr

Koordinator menugaskan worker, lalu reviewer memeriksa hasil setelah perubahan stabil. Worker memperbaiki temuan yang disetujui. Koordinator memverifikasi dan memperbarui dokumentasi, lalu Aldi menilai visual. Kedua anak dilarang membuat agent tambahan. Reviewer tidak mengedit file.

Periksa `hc ls` dan hubungan parent melalui `hc get` sebelum memberi tugas. Nama agent adalah `cashier-worker` dan `cashier-reviewer`. Saat setup worker menunggu izin komunikasi, dan reviewer pertama yang berhenti dengan SIGHUP sudah dibuat ulang. Pastikan kesiapan sesi sebelum penugasan.

Worker dan reviewer sudah selesai orientasi. Tampilan Herdr diatur dengan koordinator di kiri, worker di kanan atas, dan reviewer di kanan bawah. Hubungan parent tetap dipertahankan.

Preferensi pendampingan reviewer untuk Aldi sudah disampaikan dan disimpan di [aturan codebase](../rules/codebase.md). Bimbingan review bertahap dan bahasa sangat sederhana digunakan saat Aldi memintanya.

Aturan one feature per folder telah diperjelas berdasarkan struktur product, cart, history, auth, impor halaman, dan komponen bersama yang diperiksa. Lihat [aturan codebase](../rules/codebase.md). Tidak ada refactor kode aplikasi.

Aldi meminta dokumentasi dan penghapusan audit yang tercatat disimpan ke Git. Seluruh perubahan pada tahap ini berupa dokumentasi. Periksa git log dan git status untuk hasil commit terbaru.
