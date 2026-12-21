# Verifikasi UI cashier 2026-12-17

[Riwayat](../HISTORY.md) · [Rencana pembayaran](../plans/payment-state.md).

Laporan ini merekam tahap demo awal. Simulator dan draft cart kemudian dihapus; [review props dan scroll terbaru](ui-props-scroll-2026-12-17.md) menjelaskan kondisi yang berlaku sekarang. Hasil lama tetap disimpan sebagai riwayat.

## Hasil baru

ESLint seluruh project, TypeScript, dan whitespace diff lulus. Browser Chromium lokal menguji server pengembangan port 3000. Script sementara berada di `/tmp/cashier-ui-check.cjs` dan `/tmp/cashier-ui-edge-check.cjs`; bukan test suite permanen repository.

| Skenario | Hasil |
| --- | --- |
| History desktop, pilih transaksi, pencarian, hasil kosong | Lulus |
| History lebar 320, 390, 768, 1024, 1124, 1440px | Tidak ada overflow horizontal dokumen |
| History mobile Enter membuka detail, Escape menutup dan mengembalikan fokus | Lulus |
| Clear batal mempertahankan data, konfirmasi mereset cart | Lulus |
| Clear desktop/mobile memulihkan fokus ke heading saat Clear disabled | Lulus |
| Cash kosong/kurang ditolak, nominal cukup menampilkan kembalian | Lulus |
| Simulasi gagal, retry berhasil, ringkasan sukses tetap ada setelah cart reset | Lulus |
| Mobile cart menutup sebelum payment, hanya satu dialog pembayaran aktif | Lulus |
| QRIS placeholder, cancel mempertahankan cart dan kembali membuka cart | Lulus |
| Resize cart terbuka ke desktop | Sheet menutup |
| Resize ketika handoff ke payment | Payment tetap terbuka dan dapat diselesaikan |
| Pending menahan Escape, QRIS sukses | Lulus |
| Take away | Meja dikosongkan dan dinonaktifkan |
| Browser page errors pada pengujian gabungan | Tidak ada |

Screenshot diperiksa untuk detail desktop/mobile, popup QRIS mobile, dan sukses Cash. Screenshot sementara tersimpan di `/tmp/cashier-*.png`.

## Review dan perbaikan

Reviewer Herdr memeriksa kedua scope secara read-only. Temuan P2 diperbaiki: target fokus baris memakai event.currentTarget, Sheet tetap mounted selama handoff, resize menutup cart mobile, target fokus Clear memiliki fallback, dan target fokus setelah resize memakai heading desktop. Bukti browser di atas menguji alur terkait; Safari/perangkat fisik belum diuji.

## Retest P2 pembatalan pembayaran

Review independen berikutnya menemukan fokus keluar dari cart setelah Cancel payment mobile. Hasil awal di atas memverifikasi data/pembukaan cart, tetapi belum menguji fokus setelah Cancel. Worker memperbaiki lifecycle penutupan PaymentDialog dengan onOpenChangeComplete sebelum membuka ulang Sheet, menonaktifkan pemulihan fokus payment ke trigger luar saat pembatalan mobile, dan menetapkan initialFocus ke heading Sheet.

Regresi koordinator `/tmp/cashier-cancel-focus-check.cjs` lulus pada Chromium 390×844 untuk motion normal dan reduced: Cancel tombol dan Escape memfokuskan heading, data pelanggan tetap, Tab/Shift+Tab kembali di dalam Sheet, Done sukses memfokuskan tombol Order. Reviewer mengonfirmasi retest mandiri serta Cancel desktop kembali ke Process Order, tanpa temuan actionable tambahan. Elemen focus guard Base UI dapat menerima fokus sesaat sebelum redirect; tes menunggu redirect tersebut, bukan mengganti primitive dengan keyboard trap manual. Tidak ada pageerror pada pengujian regresi koordinator. TypeScript, ESLint fitur, dan whitespace lulus sesudah perubahan. Build tidak diulang; batas build sebelumnya masih berlaku.

## Pemeriksaan antislop pada perubahan (cakupan awal)

Arahan berasal dari overview dan token existing, tanpa membaca sumber desain lokal berlisensi. ENERGY 1, RHYTHM 1, MOTION 1: kepadatan konsisten untuk kasir, aksen biru untuk pilihan, angka tabular dan pemisah struk untuk hierarki. Tidak membuat ilustrasi atau aset baru.

- PASS responsivitas dan interaksi: bukti klik/keyboard/resize pada tabel di atas; komponen memakai primitive dialog, label input, serta kontrol native.
- PASS kejujuran konten: pembayaran berlabel SIMULATION, QRIS tidak dapat dipindai, fixture tidak dianggap transaksi sungguhan. Tidak menambah klaim, testimoni, atau angka performa.
- PASS tujuan visual: panel detail tetap menjaga lebar daftar; Sheet memberi ruang baca pada layar kecil; total menjadi fokus popup; wrapper cart lama dipertahankan. Lucide dan Inter mengikuti pilihan project.
- PASS batas motion dan tema: transisi mengikuti primitive/token existing dan aturan reduced-motion global; tidak menambah toggle tema, font, media, atau script eksternal.
- Loading/error daftar async, backend, tombol Add to Cart, dan pagination data asli tetap di luar pekerjaan ini. Pagination lama hanya mengubah indikator halaman; perubahan pengguna totalPages=10 dipertahankan.

## Batas build dan demo

Build default gagal mengunduh Inter dari Google Fonts pada sandbox. Percobaan dengan akses tambahan menemui error izin port proses CSS Turbopack. Build Webpack juga gagal karena koneksi font timeout. Build produksi **belum lulus**; tidak mengubah konfigurasi font atau bundler project untuk menutupi hambatan lingkungan.

State cart hanya demo React lokal dari dummy items. Navigasi keluar dari Product atau refresh memuat ulang dummy cart. Add to Cart produk belum terhubung. Tidak ada Zustand, persistensi, transaksi asli, jaringan pembayaran, atau penambahan History. Verifikasi ini tidak membuktikan pembayaran sebenarnya berhasil.
