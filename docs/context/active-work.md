# Pekerjaan aktif

Diperbarui 2026-12-21. [Indeks dan riwayat](../HISTORY.md).

## Workflow agent yang berlaku

Aldi memberi task dan menilai hasil. Koordinator (Codex utama) mengerjakan implementasi sekaligus mengatur scope, verifikasi, review, dan pembaruan docs. Hanya ada satu child agent, yaitu reviewer Herdr yang read-only; tidak ada worker terpisah. Reviewer memeriksa perubahan setelah implementasi koordinator stabil, menjelaskan temuan dengan bahasa sederhana, dan tidak membuat agent tambahan. ID worker lama di panduan sesi adalah catatan historis, bukan anggota workflow aktif.

## Catatan handoff terbaru

**Baca bagian ini sebagai batas kerja paling baru.** Audit manual dan perapihan kontrak UI `/cart` serta `/payment` selesai. Tahap berikutnya adalah Aldi mengimplementasikan Zustand sendiri dengan koordinator sebagai mentor. Opsi 1 dan rincian integrasi lain di dokumen rencana adalah acuan belajar tahap tersebut, bukan pekerjaan yang sudah diterapkan. Catatan lama di bawah bersifat historis.

## Posisi terakhir

Perapihan UI Cart–Payment selesai. Worker Herdr `t1r` gagal mengirim patch tanpa perubahan source; satu worker pengganti menyelesaikan implementasi. TypeScript, lint, whitespace, dan skenario Playwright koordinator pada tiga viewport lulus. Reviewer Herdr `t1t` mulai review tetapi kehabisan kuota saat skenario mobile; hasil dan batasnya dicatat di [HISTORY](../HISTORY.md). Model `CartState` tetap utuh; integrasi Zustand menjadi latihan Aldi berikutnya dengan mentor.

Audit manual selesai. Hasil sebelumnya untuk UI berbasis props, navigasi History, dan scroll popup tercatat di [audit props dan scroll](../audits/ui-props-scroll-2026-12-17.md). Perubahan kode dan dokumentasi terkait masih berada di working tree.

## Fokus berikutnya

Langkah berikutnya: Aldi mulai mengimplementasikan Zustand untuk cart sendiri dengan koordinator sebagai mentor. Gunakan [rencana Cart](../plans/cart-state.md) dan [rencana Payment](../plans/payment-state.md); fokus mentor pada pemahaman selector, update state, derivasi nilai tampilan, dan sambungan UI tanpa mengambil alih penulisan Aldi.

**Batas tahap berikutnya:** Aldi yang menulis integrasi Zustand. Backend, API, dan logika transaksi tetap di luar pekerjaan UI. Perubahan dan verifikasi pada tahap belajar berikutnya tetap dicatat di docs.

## Keputusan yang berlaku

- Selesaikan rancangan UI lebih dulu.
- Rancangan Opsi 1 Cart–Payment sudah disepakati dan dicatat; integrasi Zustand dikerjakan Aldi dengan pendampingan mentor setelah perapihan UI yang kini selesai.
- Saran admin masih usulan. [Catatan admin](../plans/admin-ui.md).
- Backend tetap di luar tugas UI.

## Kondisi saat migrasi

HEAD yang diperiksa adalah `0c69271`. Dua laporan lama dalam `anti-slop/` sudah berstatus terhapus sebelum migrasi ini dan tidak dipulihkan. Ringkasan audit tetap tersedia di docs, dengan lokasi historis tercatat di indeks audit.

## Verifikasi terakhir

Verifikasi baru pada 2026-12-17 untuk pemisahan `MobileCartSheet` dan perapihan `/cart`: `pnpm exec tsc --noEmit`, `pnpm run lint`, `git diff --check`, serta pengujian browser Chromium/Playwright pada `375×812` dan `1280×900` lulus tanpa error konsol (buka/tutup Sheet mobile, konfirmasi Clear, transisi `MobileCartSheet` ↔ `PaymentDialog`, penutupan otomatis saat resize ke desktop, dan pemulihan fokus ke heading/trigger/`ProcessButton`). Verifikasi sebelumnya pada tanggal yang sama mencakup daftar 40 item di `PaymentDialog`, kontrak controlled/uncontrolled, dan frame navigasi ([bukti props/scroll](../audits/ui-props-scroll-2026-12-17.md)). Build produksi tidak diulang; hambatan font/Turbopack terdahulu belum dinyatakan selesai.

## Pemeriksaan sesi reviewer

Sebelum menugaskan reviewer, periksa `hc ls` dan parent melalui `hc get`. Gunakan sesi reviewer yang hidup di bawah koordinator; jika sesi tidak tersedia, laporkan kendalanya dan koordinator tetap melakukan review. Reviewer tidak mengedit file dan tidak membuat agent tambahan. Tata pane tidak mengubah pembagian peran.

Tata pane terakhir diverifikasi 2026-12-21: tab `cashier-development` berisi koordinator `t1y`, reviewer `t26`, dan terminal shell `t28` dari kiri ke kanan. Sesi reviewer dipindahkan dari tab terpisah dengan Herdr `terminal.park` lalu `terminal.keep --place right`; proses reviewer dipertahankan. Lihat [panduan sesi Herdr](herdr-sessions.md). ID terminal dapat berubah dan harus dicek lagi sebelum tugas.

Preferensi pendampingan reviewer untuk Aldi sudah disampaikan dan disimpan di [aturan codebase](../rules/codebase.md). Bimbingan review bertahap dan bahasa sangat sederhana digunakan saat Aldi memintanya.

Aturan one feature per folder telah diperjelas berdasarkan struktur product, cart, history, auth, impor halaman, dan komponen bersama yang diperiksa. Lihat [aturan codebase](../rules/codebase.md). Tidak ada refactor kode aplikasi.

Aldi meminta dokumentasi dan penghapusan audit yang tercatat disimpan ke Git. Seluruh perubahan pada tahap ini berupa dokumentasi. Periksa git log dan git status untuk hasil commit terbaru.

Pada 2026-12-17, proses Codex anak hilang setelah restart sementara pane t1r dan t1t tetap hidup sebagai shell. Codex dijalankan ulang dalam pane yang sama. Parent tetap t1j, peran dan larangan membuat cucu diberikan kembali. Belum ada tugas aplikasi.

## Checkpoint sebelum tes off WSL

ID tiga sesi dan perintah resume tersimpan di [pemulihan sesi Herdr](herdr-sessions.md). Aldi mengizinkan penghentian distro Ubuntu. Setelah kembali, periksa pemulihan sesi dan hubungan parent sebelum melanjutkan pekerjaan. Status tes masih menunggu hasil setelah WSL dibuka kembali. Dokumentasi belum di-commit pada tahap ini.

Hasil tes off WSL telah diperiksa. Koordinator pulih ke ID yang sama. Worker/reviewer sempat menjadi shell, lalu resume manual memulihkan kedua percakapan beserta ID dan peran. hc ls mengonfirmasi kedua anak idle di bawah t1j. Lihat hasil terperinci di panduan pemulihan sesi. Tidak ada tugas aplikasi yang dijalankan.
