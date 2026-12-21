# Riwayat dan indeks project Cashier

Baca file ini lebih dulu, lalu empat dokumen context di bawah. Context merangkum keadaan terkini agar pekerjaan dapat dilanjutkan tanpa analisis penuh berulang. Tetap periksa status Git dan kode yang terkait tugas.

## Indeks seluruh dokumen project

| Dokumen | Kegunaan |
| --- | --- |
| [Gambaran project](context/overview.md) | Tujuan, stack, arah desain, menjalankan aplikasi |
| [Arsitektur](context/architecture.md) | Struktur, alur data, batas model |
| [Status UI](context/ui-status.md) | Yang sudah dibangun dan yang belum tersedia |
| [Pemulihan sesi Herdr](context/herdr-sessions.md) | ID sesi lokal dan langkah resume |
| [Pekerjaan aktif](context/active-work.md) | Fokus, keputusan terbaru, langkah berikutnya |
| [Aturan codebase](rules/codebase.md) | Aturan implementasi dan pembaruan dokumentasi |
| [Indeks rencana](plans/README.md) | Status rencana |
| [Rencana state keranjang](plans/cart-state.md) | Rancangan disepakati, implementasi ditunda |
| [Rencana state pembayaran](plans/payment-state.md) | Kontrak UI props dan integrasi mendatang |
| [Usulan UI admin](plans/admin-ui.md) | Saran yang belum menjadi spesifikasi |
| [Indeks audit](audits/README.md) | Laporan dan referensi audit historis |
| [Rekap audit terdahulu](audits/baseline-2026-12-16.md) | Perbaikan dan bukti verifikasi lama |
| [Verifikasi UI cashier](audits/cashier-ui-2026-12-17.md) | Bukti baru History, clear cart, payment simulasi, dan batas build |
| [Review props dan scroll UI](audits/ui-props-scroll-2026-12-17.md) | Bukti terbaru cleanup, navigasi stabil, dan popup daftar panjang |
| [Handoff lama](PROJECT_HANDOFF.md) | Penunjuk pengganti handoff monolitik |
| [Instruksi agent](../AGENTS.md) | Urutan baca dan aturan Next.js lokal |
| [README](../README.md) | Pengantar repository |
| [PRD lama](../public/prd.md) | Referensi historis, pola history dua kolom sudah dibatalkan |

File desain lokal berlisensi tidak termasuk indeks dokumentasi yang dibagikan.

## 2026-12-21 — Tata pane Herdr diperbarui

- Reviewer yang sebelumnya berada di tab `cashier-reviewer` dipindahkan ke tab `cashier-development`, di antara koordinator dan terminal shell. Urutan yang diverifikasi: koordinator `t1y`, reviewer `t26`, shell `t28`.
- Pemindahan memakai perintah Herdr `terminal.park` dan `terminal.keep --place right`; sesi reviewer tetap hidup. Tab terpisah reviewer sudah tidak ada.
- Memperbarui [panduan sesi Herdr](context/herdr-sessions.md) dan [active-work](context/active-work.md). ID terminal dicatat sebagai keadaan saat verifikasi dan tetap perlu dicek dengan `hc ls`/`hc get` sebelum penggunaan berikutnya.

## 2026-12-18 — Workflow aktif menjadi koordinator-worker + reviewer

- Aldi mengubah workflow: Codex koordinator mengerjakan implementasi sekaligus koordinasi; satu reviewer Herdr menjadi satu-satunya child agent dan tetap read-only.
- Mengganti instruksi workflow aktif di [active-work](context/active-work.md). Referensi `cashier-worker` dan ID sesi worker di riwayat/panduan pemulihan tetap menjadi catatan masa lalu, bukan instruksi membuat worker baru.
- Reviewer tidak membuat agent tambahan. Koordinator mengelola verifikasi, tindak lanjut temuan, dan pembaruan docs.

## 2026-12-18 — Implementasi perapihan UI dimulai

- Aldi menyetujui satu worker untuk Cart lalu Payment, dilanjutkan reviewer kode/UI. Sesi Herdr t1r dan t1t diverifikasi sebagai child t1j dan ditugaskan kembali.
- Memperjelas izin state interaksi UI lokal, menunda perubahan CartState untuk tahap Aldi, dan mengoreksi penjelasan batas Server Component di rencana Cart. Tidak memasang Zustand atau transaksi.
- Worker Herdr t1r gagal mengirim patch tanpa perubahan source. Tugas dialihkan ke satu worker pengganti sesi koordinator; reviewer Herdr t1t tetap digunakan.
- Koordinator mengelola dokumentasi; hasil verifikasi implementasi masih menunggu.

## 2026-12-18 — Perapihan kontrak UI Cart–Payment selesai

- Layout Product kini memasang CartSidebar tanpa fixture props. CartSidebar membaca fixture fitur, menurunkan total/count, dan CartItem menghitung subtotal baris sendiri. Model CartState tetap tidak berubah.
- PaymentDialog memakai jembatan `summary`, `onCancel`, `returnFocus`; pilihan metode dan input nominal adalah state UI lokal. Confirm tetap disabled. Tidak ada store, transaksi, atau backend.
- Worker lulus `pnpm exec tsc --noEmit`, `pnpm run lint`, dan `git diff --check`. Pemeriksaan koordinator dengan Playwright Chromium pada 1280×900, 390×812, dan 390×320 lulus untuk buka/tutup Payment, reset input saat dialog dibuka ulang, Confirm disabled, alur mobile Sheet → Payment → Escape → Sheet, Clear disabled, dan tanpa pageerror.
- Reviewer sempat menjalankan pemeriksaan desktop dan melihat screenshot, tetapi kehabisan kuota sebelum menyelesaikan skenario mobile. Pemeriksaan browser koordinator di atas menjadi bukti baru; daftar 40 item dan Safari/Firefox/perangkat fisik tidak diuji ulang.
- Memperbarui [arsitektur](context/architecture.md), [status UI](context/ui-status.md), [active-work](context/active-work.md), dan kedua [rencana Cart](plans/cart-state.md)/[Payment](plans/payment-state.md). Tidak membuat commit.

## 2026-12-18 — Audit manual selesai; fokus perapihan kontrak UI

- Aldi menyelesaikan audit manual dan menetapkan pekerjaan berikutnya: merapikan kontrak UI Cart dan Payment sesuai rencana yang sudah disepakati.
- Scope saat ini mencakup pengurangan mega-props/fixture yang tidak perlu dan penyederhanaan kontrak PaymentDialog, dengan pola Feature Container serta komposisi yang sudah ditetapkan.
- Integrasi Zustand dan state/transaksi tidak termasuk pekerjaan ini. Aldi akan mengimplementasikan Zustand sendiri pada tahap berikutnya dengan koordinator sebagai mentor.
- Menetapkan [pekerjaan aktif](context/active-work.md) sebagai acuan scope terbaru, memperjelas label tahap masa depan di [rencana Payment](plans/payment-state.md), dan menyelaraskan [indeks rencana](plans/README.md) agar agent tidak menafsirkan rincian integrasi mendatang sebagai task sekarang.
- Tidak mengubah kode aplikasi atau mengklaim verifikasi baru.

## 2026-12-18 — Kesepakatan alur state Cart–Payment (Opsi 1) dan rincian pembongkaran mega-props di dokumentasi rencana

- Aldi memilih **Opsi 1**: `payment: PaymentMethod` (default `"Cash"`, dengan action `setPayment`) masuk ke `CartState` di `useCartStore` sehingga kelima bahan `CreateOrderPayload` berkumpul utuh di satu store Zustand, sementara `PaymentDialog` bertindak sebagai Feature Container `/payment` yang hanya menyimpan state layar sementara (`amount`, `status`, `error`, dan snapshot `receipt` saat sukses sebelum `clearCart()`).
- Menambahkan rincian alasan arsitektur dan daftar perapihan `CartSidebar` bengkak (`CartSidebarProps` 17 field, `DUMMY_CART_PREVIEW`, `lineTotal` duplikat pada `CartItem`) serta pemangkasan `PaymentViewProps` (12+ field & dual-mode controlled/uncontrolled) ke dalam [rencana state keranjang](plans/cart-state.md) dan [rencana pembayaran](plans/payment-state.md) tanpa bentrok dengan Opsi 1 (jembatan tipis di tahap UI, lalu akses `useCartStore` melalui barrel publik `@/src/features/cart` di tahap Zustand).
- Memperbarui [indeks rencana](plans/README.md) dan [pekerjaan aktif](context/active-work.md). Kode aplikasi belum diubah pada langkah dokumentasi ini; langkah berikutnya adalah implementasi perapihan UI `/cart` dan `/payment` mengikuti kontrak baru.

## 2026-12-18 — Penetapan aturan utama Feature Container & Presentational Components

- Atas keputusan Aldi, meresmikan pola tiga lapis (**Route/Layout → Feature Container → Presentational Components**) sebagai aturan utama di [aturan codebase](rules/codebase.md) agar agent tidak membuat "mega-props" pada Feature Container (`CartSidebar`, `PaymentDialog`) atau membebani `layout.tsx` dengan objek preview besar.
- Memperjelas batas jembatan antar fitur (`cart` → `payment`) serta aturan penurunan nilai tampilan langsung di komponen item (seperti harga baris aktif di `CartItem`) tanpa simulator/draft bisnis palsu. Belum mengubah kode aplikasi pada langkah ini sambil menyepakati perapihan `CartSidebar` dan `features/payment`.

## 2026-12-17 — Pemisahan MobileCartSheet dan perapihan CartSidebar

- Memisahkan laci Sheet keranjang mobile, tombol pemicu mengambang (`Order · count · $total`), dan listener penutup otomatis `matchMedia("(min-width: 768px)")` ke komponen internal `src/features/cart/components/MobileCartSheet.tsx` memakai komposisi `children` dan `headerAction` tanpa prop drilling.
- Menambahkan dukungan prop `ref` langsung pada `ProcessButton` sehingga pemulihan fokus desktop di `CartSidebar` tidak lagi memakai `querySelector("button")`. Merapikan penulisan `CartSidebar.tsx` dan `ClearCartDialog.tsx`, serta mengganti inline type import di `src/features/cart/types.ts` menjadi impor barrel `@/src/features/payment`.
- Verifikasi baru: `pnpm exec tsc --noEmit`, `pnpm run lint`, `git diff --check`, serta uji browser Chromium/Playwright pada viewport mobile (`375×812`) dan desktop (`1280×900`) lulus tanpa error konsol (buka/tutup `MobileCartSheet`, konfirmasi `Clear`, estafet `PaymentDialog` mobile/desktop, auto-close saat resize ke desktop, dan pemulihan fokus keyboard). Tidak membuat commit otomatis.

## 2026-12-17 — Keputusan lebar CartSidebar dicatat

- CartSidebar tidak memakai penghitung lebar JavaScript atau komponen shadcn khusus untuk mengukur sidebar. Lebar desktop ditentukan kelas Tailwind `md:w-72 lg:w-80 xl:w-96`; Sheet menangani panel cart pada mobile.
- `matchMedia` hanya dipakai untuk keputusan perilaku mobile dan fokus, bukan untuk mengukur lebar sidebar. Dokumentasi arsitektur dan status UI diperjelas untuk handoff ke Antigravity.
- Tidak mengubah kode aplikasi atau menjalankan verifikasi aplikasi.

## 2026-12-17 — Kontrak props dan batas state UI diperjelas

- Riset dokumentasi resmi React dan audit reviewer mengonfirmasi aliran fitur tetap pendek; CartList memakai composition children. Tidak menambah Context/store/wrapper hanya untuk mengurangi jumlah props. [Aturan diperjelas](rules/codebase.md).
- Memperbaiki PaymentDialog: value props menentukan controlled mode; defaultMethod/defaultAmount hanya nilai awal UI lokal, callback tidak menentukan sumber nilai. Value-only readonly/disabled. Menghapus dirty flag yang dapat menyembunyikan angka received/change baru dari props.
- Browser same-instance lulus untuk controlled, value-only, uncontrolled default, dan uncontrolled dengan callback, termasuk pembaruan angka sesudah edit lokal. Worker/reviewer menutup temuan, tanpa state bisnis/backend tambahan.
- Harness sementara dihapus. [Bukti terbaru](audits/ui-props-scroll-2026-12-17.md) dan kontrak rencana diperbarui. Tidak membuat commit.

## 2026-12-17 — Audit ulang kontrak props dan state UI

- Aldi meminta pemeriksaan best practice dan pencegahan prop drilling dengan pola fitur existing. Referensi resmi React menyarankan props/composition sebelum Context, serta sumber nilai controlled yang jelas tanpa mirror props ke state.
- Audit menemukan mode PaymentDialog ditentukan oleh keberadaan callback sehingga pembaruan value props tanpa handler bisa diabaikan. Worker ditugaskan memperbaiki kontrak value/default dan reviewer mengaudit aliran props. Tidak menambah Context, store, atau backend.

## 2026-12-17 — UI props, navigasi, dan scrollbar selesai direview

- Menghapus draft cart lokal, reset/snapshot, simulator, kalkulasi angka dan status transaksi otomatis. Angka/validasi/status dari props; callback meneruskan tindakan pengguna. Preview hanya fixture statis; kontrol data tanpa handler readonly/disabled.
- Memperbaiki kedipan History dengan CSS container query sejak first paint. Cart memakai shell responsif CSS stabil. HistoryDetail menerima lineTotal dari model data.
- Memperbaiki scroll body popup serta daftar item dengan ScrollArea terpisah dan tinggi dialog terbatas. Uji 40 item pada lima viewport termasuk 390×320 lulus; scrollbar custom terlihat dan footer tidak overlap. Gesture sentuh emulasi serta fokus Cancel juga lulus.
- Dua worker selesai; reviewer kode/browser independen menyatakan tidak ada blocker. Lint seluruh project lulus, TypeScript dan whitespace diverifikasi akhir. [Bukti dan batas terbaru](audits/ui-props-scroll-2026-12-17.md).
- Route pengujian sementara sudah dihapus. Dokumentasi aturan/context/rencana diperbarui sesudah review. Tidak membuat commit; tidak mengimplementasikan backend/state store.

## 2026-12-17 — Revisi batas UI dan temuan scroll/navigasi

- Aldi memilih seluruh angka cart/payment diterima melalui props. UI hanya mengelola interaksi tampilan, bukan menyimpan draft cart, menghitung transaksi, mereset order, atau menjalankan simulator pembayaran.
- Dua worker ditugaskan membersihkan logic demo, menyiapkan kontrak data/callback, mengatasi kedipan Product–History, serta memperbaiki ScrollArea popup dan daftar item pembayaran yang panjang termasuk mobile.
- Implementasi dan review masih berjalan. Status dan bukti demo lama tetap menjadi catatan historis, bukan jaminan behavior setelah revisi ini.

## 2026-12-17 — Pendampingan audit manual

- Aldi meminta reviewer menjelaskan perubahan dan mendampingi audit manual dengan bahasa sederhana, satu langkah setiap balasan, menunggu pemahaman sebelum lanjut. Mulai dari History desktop; minor change dibahas berdasarkan penilaian Aldi.
- Reviewer ditugaskan melalui Herdr, tetap read-only tanpa agent tambahan. Belum ada perubahan aplikasi atau fitur baru pada tahap pendampingan ini.

## 2026-12-17 — Perbaikan fokus pembatalan pembayaran

- Worker memperbaiki satu P2 review independen: PaymentDialog menyelesaikan penutupan sebelum cart dibuka kembali, menahan pemulihan fokus ke luar, dan Sheet memfokuskan heading. Tidak menambahkan focus trap manual.
- Retest koordinator Chromium normal/reduced motion lulus untuk Cancel tombol/Escape, data cart tetap, Tab/Shift+Tab dalam Sheet, dan Done kembali ke Order. Reviewer mengonfirmasi mandiri pembatalan mobile dan fokus Process desktop, tanpa temuan actionable baru.
- TypeScript, ESLint cart/payment, dan whitespace lulus. Build tidak diulang karena perubahan terbatas fokus dan kendala font sebelumnya masih berlaku. [Bukti diperbarui](audits/cashier-ui-2026-12-17.md). Tidak membuat commit.

## 2026-12-17 — Tindak lanjut review browser independen

- Reviewer menemukan P2: setelah Cancel pembayaran mobile, cart terbuka kembali tetapi fokus berada pada tombol Order di luar modal, termasuk sesudah Tab pertama. Pengujian awal hanya memastikan data dan pembukaan cart, belum mencakup fokus sesudah Cancel.
- Aldi meminta worker memperbaiki temuan. Worker Payment ditugaskan menjaga fokus di dalam cart setelah pembatalan, tanpa mengubah scope state/backend. Pengujian ulang dan konfirmasi reviewer masih berjalan.

## 2026-12-17 — History detail, clear cart, dan payment simulasi selesai

- Memisahkan cart ke layout Product. History memakai panel detail tetap 380px pada area minimal 1.100px dan Sheet kanan pada area sempit; pilihan mengikuti hasil pencarian. Fixture nominal diperbaiki.
- Menambahkan draft cart lokal, konfirmasi Clear, serta popup Cash/QRIS simulasi dengan pending, gagal/coba lagi, sukses, dan snapshot sebelum reset. [Rencana integrasi](plans/payment-state.md) tersedia; Zustand/backend tetap ditunda.
- Dua worker Herdr dan reviewer read-only menyelesaikan scope terpisah. Perbaikan review mencakup fokus baris/Clear, resize cart, serta handoff modal. ID worker tambahan disimpan di panduan pemulihan.
- Lint seluruh project, TypeScript, whitespace, dan uji browser gabungan/edge case lulus. Build produksi terblokir unduhan Inter dan izin proses Turbopack; Webpack juga terblokir koneksi font. [Bukti dan batas](audits/cashier-ui-2026-12-17.md).
- Tidak membuat commit. Perubahan pagination pengguna dipertahankan; pagination masih demo indikator halaman.

## 2026-12-17 — Implementasi History dan Payment dimulai

- Aldi menyetujui dua worker dan satu reviewer Herdr di bawah koordinator, tanpa agent cucu. Worker history menangani layout route dan detail; worker payment menangani internal cart, pembayaran simulasi, dan rencana state.
- History memakai panel detail tetap pada area minimal 1.100px dan Sheet pada area sempit. Cart dipindahkan ke layout Product.
- Clear cart dan pembayaran memakai state lokal demo. Zustand, persistensi, backend, dan penambahan transaksi ke History belum termasuk. Keluar dari Product melepas draft lokal sementara.
- Pemeriksaan awal menemukan perubahan pengguna pada pagination History (`totalPages=10`); perubahan itu dipertahankan. Verifikasi implementasi masih berjalan.

## 2026-12-17 — Hasil tes pemulihan WSL

- WSL kembali dengan uptime sekitar tiga menit. Koordinator mempertahankan ID percakapan, kedua child kembali menjadi shell.
- Resume manual memakai ID tersimpan memulihkan percakapan worker dan reviewer di pane yang sama. Kedua agent mengonfirmasi ID dan peran, hc ls menunjukkan parent t1j serta status idle.
- [Panduan pemulihan](context/herdr-sessions.md) diperbarui. Pemulihan otomatis child belum tersedia pada percobaan ini. Tidak mengubah kode aplikasi atau membuat commit.

## 2026-12-17 — Penyimpanan ID dan persiapan tes off WSL

- Menyimpan ID sesi Codex koordinator, worker, dan reviewer yang diverifikasi dari metadata lokal ke [panduan pemulihan](context/herdr-sessions.md).
- Menyiapkan perintah resume per peran. Target tes yang diizinkan Aldi adalah penghentian distro Ubuntu. Pemulihan setelah penghentian belum diverifikasi.
- Dokumentasi tersimpan di working tree. Tidak membuat commit otomatis atau mengubah kode aplikasi.

## 2026-12-17 — Pemulihan agent setelah restart

- Pemeriksaan hc menunjukkan pane worker t1r dan reviewer t1t masih hidup sebagai shell, dengan parent t1j.
- Menjalankan ulang Codex di kedua pane yang sama tanpa membuat child baru. Worker memakai workspace-write, reviewer read-only. Larangan membuat cucu dan preferensi belajar Aldi diberikan kembali.
- Belum ada tugas aplikasi. Tidak mengubah kode aplikasi atau membuat commit.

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
