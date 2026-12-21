# Review UI props, navigasi, dan scroll 2026-12-17

[Riwayat](../HISTORY.md) · [Kontrak payment](../plans/payment-state.md).

## Perubahan dan review

Atas koreksi Aldi, dua worker membersihkan logic demo dan memperbaiki layout. Reviewer Herdr memeriksa kode serta browser secara independen, tetap read-only. Tidak ada agent tambahan atau commit.

- CartSidebar menerima data, total, itemCount, nilai per baris, izin tindakan dan callback melalui props. Draft item/pelanggan, reset, snapshot dan kalkulasi sudah dihapus.
- Payment menerima status, validasi, received/change dan lineTotal melalui props. Simulator, delay, checkbox simulasi gagal dan penentuan sukses lokal sudah dihapus. State lokal hanya popup/metode/input mentah; callback tidak mengubah status otomatis.
- HistoryDetail menerima lineTotal melalui OrderItem, bukan unitPrice dikali quantity.
- Kedipan terukur sebelum perbaikan: lebar daftar History 1416px lalu 1024px saat panel 380px dipasang oleh observer. Setelah CSS container query mengatur tampilan sejak first paint, rekaman frame navigasi menunjukkan satu ukuran History 1024px dan detail 380px pada viewport 1440px. Worker juga memeriksa arah balik ke Product.
- Review menemukan body popup memotong isi dan bertumpuk dengan footer pada layar pendek. Perbaikan memberi tinggi dialog eksplisit dan ScrollArea body tinggi nol dengan flex-1 dari ruang tersisa. Daftar item memiliki ScrollArea sendiri. Reviewer menyatakan tidak ada blocker tersisa sesudah retest.

## Verifikasi baru

| Pemeriksaan | Bukti |
| --- | --- |
| 40 item pada 1440×900, 320×568, 390×500, 844×390, 390×320 | Inner list scroll sampai item terakhir; body scroll saat overflow; footer tetap di dalam popup; tidak ada overflow horizontal |
| Scrollbar mobile | Thumb custom terlihat pada area yang overflow, tanpa hover |
| Layar 390×320, retest reviewer | Body viewport 102px untuk konten 441px, scrollTop 339; list 40 item scrollTop 1948; footer tidak overlap |
| Kontrak angka | UI menampilkan nilai total/lineTotal/change fixture yang dipasok; tidak menghitung ulang dari quantity |
| Callback Confirm | Method dan input string mentah diteruskan; tidak otomatis sukses atau mereset data |
| Status eksternal | Pending menahan dismiss; failed menampilkan error props; success menampilkan Done |
| Preview Product | Pelanggan readonly, quantity disabled tanpa handler; Clear membuka konfirmasi dengan submit disabled; Confirm payment disabled tanpa handler |
| Cancel mobile tombol/Escape dan Tab | Fokus kembali ke heading di dalam Sheet; data props tetap; Tab tetap di dalam modal setelah focus guard selesai |
| Metode/raw input | Cash/QRIS dan raw amount lokal hanya untuk interaksi UI; value controlled mengikuti props. Angka received/change selalu diberikan pemakai, tanpa kalkulasi/freshness flag lokal |
| Gesture sentuh emulasi | CDP touchStart/touchMove/touchEnd menaikkan scrollTop daftar item |
| Konsol | Tidak ada pageerror pada pengujian kontrak/scroll dan Product |
| Pemeriksaan statis | ESLint seluruh project lulus; TypeScript dan whitespace diperiksa kembali setelah penghapusan harness |

Pengujian memakai Chromium lokal port 3000. Fixture 40 item dan callback observasi berada di route sementara `/ui-review-check`, lalu route dihapus sebelum handoff. Tidak ada harness, simulator, atau logic transaksi testing yang ditinggalkan di source aplikasi. Script/screenshot sementara tetap di `/tmp`, antara lain `cashier-props-scroll-check.cjs`, `props-payment-*.png`, dan `history-flash-after.png`.

## Pemeriksaan desain pada scope revisi

PASS: struktur struk, token, Inter/Lucide, serta aksen pilihan mengikuti arah project; tanpa aset atau animasi baru. PASS: screenshot mobile pendek diperiksa, body/footer memiliki ruang sendiri, scrollbar sesuai overflow. PASS: state transaksi disuplai data, preview tanpa handler tidak berpura-pura berhasil. PASS: keyboard dan fokus Cancel diuji, primitive tetap menangani trap. Bagian brand, navigasi di luar cashier, dan autentikasi tidak didesain ulang.

## Audit lanjutan kontrak props

Riset resmi React dan audit reviewer tidak menemukan kebutuhan Context: CartSidebar merakit pemakai data secara langsung; CartList children menghindari wrapper meneruskan data/callback item. Tidak menambah state management untuk menyamarkan props.

Dua kelemahan kontrak diperbaiki: controlled mode sebelumnya dipilih berdasarkan callback sehingga value baru tanpa handler dapat diabaikan; dirty flag dapat menyembunyikan received/change baru setelah input diedit. Value method/amount kini langsung menentukan mode controlled, defaultMethod/defaultAmount hanya inisialisasi uncontrolled, dan received/change selalu mengikuti props. Tanpa handler controlled, field readonly/pilihan disabled. Tidak ada effect mirror atau data/state transaksi.

Browser Chromium pada instance dialog yang sama lulus untuk empat mode: controlled dengan handler, value-only, default lokal, dan default lokal dengan callback. Nilai controlled baru tampil, perubahan default tidak menimpa input lokal, string mentah diteruskan tanpa status otomatis, dan change props baru tampil sesudah edit lokal. Tidak ada pageerror. Reviewer menutup P2, worker memverifikasi TypeScript/ESLint/whitespace. Route `/ui-contract-check` hanya harness sementara dan telah dihapus.

Rujukan penelitian: [React composition sebelum Context](https://react.dev/learn/passing-data-deeply-with-context#before-you-use-context), [mirror props ke state](https://react.dev/learn/choosing-the-state-structure#dont-mirror-props-in-state), [single source of truth](https://react.dev/learn/sharing-state-between-components#a-single-source-of-truth-for-each-state).

## Batas verifikasi yang tetap berlaku

Belum diuji Safari/Firefox atau perangkat fisik/keyboard virtual. Gesture Chromium tidak membuktikan perilaku seluruh browser mobile. Tidak ada backend, store, persistensi, validasi transaksi, atau QRIS asli. Preview Product memasok fixture statis; callback data belum dihubungkan. Build produksi tidak diulang pada revisi ini; hambatan Inter/Turbopack dari [verifikasi sebelumnya](cashier-ui-2026-12-17.md) belum dinyatakan selesai. Bukti simulator pada laporan lama adalah historis dan tidak berlaku sebagai perilaku UI saat ini.
