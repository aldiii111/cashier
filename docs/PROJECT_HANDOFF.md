# Handoff Project Kasir (POS)

Diperbarui 2026-12-16. Versi sebelumnya 2026-12-15.



## Baca ini dulu

Dokumen ini untuk siapa pun, manusia atau agent, yang melanjutkan kerja di project ini. Semua isi di sini benar saat ditulis. Kalau dibaca beberapa hari kemudian, cek dulu keadaan aslinya dengan `git status` dan `git log`, karena bisa sudah berubah.

Project ini masih tahap **UI saja**. Backend, database, dan logika bisnis belum dikerjakan dan bukan bagian tugas UI.



## Status sekarang (ringkas)

- Commit terakhir: `62d6acd` (`refactor(history): add 3-column intermediate layout for narrow containers`), `main` berada 5 commit di depan `origin/main` (setelah `d27d13b`, `7a978ef`, `82d276d`, dan `2eae955`), diikuti pemindahan dokumen ini ke `docs/PROJECT_HANDOFF.md` serta perbaikan header 5 kolom pada `HistoryList.tsx`.

- Seluruh perubahan halaman Login & Signup (`82d276d`), penyempurnaan responsif mobile kasir + `Sheet` keranjang tunggal + `@container` 2 kolom kartu produk + persiapan props `CustomerInfo` (`2eae955`), serta tabel History 3 tahap (`62d6acd`) sudah masuk git.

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

- `src/features/` berisi 7 fitur: product, cart, history, auth, payment, dashboard, staff. Fitur `auth` sudah memiliki `components/`, `types.ts`, dan `index.ts`; fitur `payment` baru punya `types.ts` dan `index.ts` (tanpa komponen); sedangkan `dashboard` dan `staff` masih kosong.

- `src/components/ui/` berisi 21 komponen dasar (button, input, card, select, dan lain-lain).

- `src/components/` berisi komponen bersama antar fitur: `SearchBar` dan `navbar/`.

- `src/hooks/` berisi hook bersama lintas komponen: `use-mobile.ts` (`useIsMobile`, batas `< 768px`).

- `docs/` berisi dokumen handoff project (`PROJECT_HANDOFF.md`).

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



Tahap 4, halaman Login dan Signup (2026-12-16):

- Layout terpusat 1 kolom borderless (`app/(auth)/layout.tsx`) di atas latar `background` dengan lebar maksimum 384px (`max-w-sm`) dan padding aman untuk layar sempit.

- Komponen reusable di `src/features/auth/components/`: `AuthShell` (logo `LogoIcon` + `ashier`, judul `h1`, tautan pindah halaman dengan area sentuh 44px), `AuthErrorAlert`, `PasswordInput` (toggle show/hide password dengan area sentuh 44px), `LoginForm` (`email`, `password`), dan `SignupForm` (`name`, `email`, `password`). Seluruh komponen dan tipe di-export lewat barrel `src/features/auth/index.ts`.

- `app/(auth)/login/page.tsx` dan `app/(auth)/signup/page.tsx` sudah dirakit dengan `Metadata` masing-masing, lulus `tsc --noEmit`, `pnpm run lint`, dan `pnpm run build`, serta sudah di-commit di `82d276d`.



Tahap 5, penyempurnaan responsif mobile & minor changes kasir (2026-12-16, commit `2eae955` & `62d6acd`):

- Layout kasir 1 layar penuh di semua ukuran layar: `app/(cashier)/layout.tsx` memakai `h-dvh overflow-hidden` sehingga baik layar HP maupun desktop menggulir daftar konten memakai `<ScrollArea>` tipis milik shadcn (tanpa scrollbar bawaan browser di pinggir kanan dan tanpa konflik scroll nyangkut di atas kartu).

- Keranjang mobile tunggal tanpa double cart: `CartSidebar.tsx` memakai `useIsMobile()` (`src/hooks/use-mobile.ts`) dan satu komponen isi internal `CartPanelBody`. Di layar `>= 768px` tampil sebagai `<aside>` kanan; di layar `< 768px` `<aside>` di-unmount penuh dari DOM dan diganti tombol floating `Order` di kanan bawah yang membuka `Sheet` kanan (`w-11/12 max-w-sm` di `src/components/ui/sheet.tsx`). Ruang bawah (`max-md:pb-16` di `CardList.tsx` dan `max-md:pb-14` di `app/(cashier)/history/page.tsx`) menjaga tombol kartu terakhir dan pagination tidak tertutup tombol floating.

- Grid produk, kartu, dan tabel history berbasis `@container`:
  - `CardList.tsx` mulai dari 2 kolom sejak layar HP (`360px`), lalu naik ke 3 kolom (`@min-[36rem]`) dan 4 kolom (`@min-[50rem]`) mengikuti lebar kontainer. `CardProduct.tsx` juga memakai `@container` (`@min-[14rem]`) sehingga saat kartu sempit bagian harga dan tombol "Add to Cart" menumpuk rapi, dan saat kartu cukup lebar otomatis berjajar mendatar.
  - `HistoryList.tsx` dan `HistoryItem.tsx` sekarang memakai 3 tahap `@container` (Opsi B): di bawah `28rem` tampil 3 baris bertumpuk tanpa header; di `28rem–44rem` (misalnya `557px` atau `1024px` dengan sidebar) tampil tabel 3 kolom (`Invoice + Tanggal`, `Customer + Tipe/Meja`, `Total + Payment`); dan mulai `@min-[44rem]` tampil tabel penuh 5 kolom.

- Perbaikan fokus, autofill, filter, navbar, dan jarak scrollbar:
  - `CustomerInfo.tsx`: fokus ganda dihapus (`<input>` native + `autoComplete="off"` + aturan `input:-webkit-autofill` di `app/globals.css`), ID memakai `useId()`, props disederhanakan menjadi 7 props siap Zustand, dan `DUMMY_TABLES` dipindah ke `src/features/cart/data.ts`.
  - `app/(cashier)/product/page.tsx`: kontainer deretan `FilterBadge` diberi ruang `px-1.5 py-1.5` (`-mx-1.5 -my-1`) + `overflow-y-hidden touch-pan-x scroll-px-1.5` supaya outline fokus `Tab` tidak terpotong dan tidak bisa tergeser vertikal di mobile.
  - `src/components/navbar/Navbar.tsx`: bingkai diselaraskan menjadi `rounded-lg border border-border` seperti panel lain, ditambah `aria-label` pada link navigasi saat teks disembunyikan di layar kecil.
  - `CartSidebar.tsx`: jalur `ScrollArea` keranjang diberi `-mr-2.5` + `pr-2.5` agar batang scrollbar sejajar rapi dan tidak menabrak batas kanan `CartItem`.
  - `src/features/product/queries.ts` kosong (0 byte) dihapus, dan `ProcessButton.tsx` mendukung `onProcess` async (`void | Promise<void>`).
  - Diverifikasi dengan Playwright pada ukuran `360x800`, `375x812`, `557x713`, `768x900`, `1024x900`, dan `1440x900` tanpa console/hydration error.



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

- Halaman kasir dulu memaksa tinggi layar penuh saat keranjang masih menumpuk di bawah, jadi di ponsel isinya terpotong. Sempat diubah ke `min-h-dvh`, lalu di `2eae955` dikunci `h-dvh overflow-hidden` di semua layar setelah keranjang mobile dipindah ke `Sheet` kanan sehingga seluruh guliran memakai `ScrollArea` shadcn. File: `app/(cashier)/layout.tsx`.

- Tabel history dulunya punya 5 kolom kaku. Sekarang memakai 3 tahap container query (`< 28rem` 3 baris bertumpuk tanpa header, `28rem–44rem` tabel 3 kolom, dan `>= 44rem` tabel penuh 5 kolom), artinya mengikuti lebar kotak tabel, bukan lebar layar. File: `src/features/history/components/HistoryItem.tsx` dan `HistoryList.tsx`.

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



## Rencana arsitektur Cart & Zustand (disepakati 2026-12-15)

Hasil brainstorming untuk "task UI 5" (state keranjang) sebelum implementasi store:

- Pembagian ruang lingkup store (Opsi A): Zustand **hanya mengurus `cart`** (`useCartStore`), tidak menyimpan `products`. Data produk tetap dari `src/features/product/data.ts` sekarang dan dari database/query saat backend masuk, supaya tidak ada masalah data stok/harga basi di memori browser.

- Lokasi store: di dalam folder **`src/features/cart/store/`** (misalnya `src/features/cart/store/useCartStore.ts`, **bukan** file lepas `src/features/cart/store.ts`), lalu di-export lewat barrel `src/features/cart/index.ts`. Package `zustand` belum terpasang di `package.json` dan perlu ditambahkan saat mulai mengerjakan store.

- Bentuk state awal (`CartState` di `src/features/cart/types.ts`):
  - `customerName: ""`
  - `orderType: "Dine in"`
  - `tableNumber: ""` (mulai kosong agar tampil placeholder `"Select table"`, bukan terisi `"Table 06"`)
  - `items: []` (mulai dari array kosong; `DUMMY_CART_ITEMS` dipensiunkan setelah store terhubung; `total` tidak disimpan di state melainkan dihitung dengan `.reduce()` dari `items`).

- Actions di store:
  - `setCustomerName(name)`
  - `setOrderType(type)` — otomatis mereset `tableNumber` menjadi kosong (`""`) saat pindah ke `"Take away"`
  - `setTableNumber(table)`
  - `addItem(dish)` — bila `dish.id` sudah ada di `items`, naikkan `quantity + 1`; bila belum ada, tambahkan `{ dish, quantity: 1 }`
  - `increaseItem(dishId)`, `decreaseItem(dishId)` (mentok di 1), `removeItem(dishId)`
  - `clearCart()` — kembalikan seluruh field ke nilai awal setelah order selesai.

- Alur data ke komponen:
  - `app/(cashier)/product/page.tsx` hanya mengambil selector `addItem` (`useCartStore((s) => s.addItem)`) supaya halaman produk tidak ikut re-render saat isi keranjang atau nama pelanggan berubah, lalu mengopernya ke `CardProduct` (`onAddToCart`).
  - `CartSidebar.tsx` (`"use client"`) menjadi satu-satunya komponen di panel kanan yang membaca `useCartStore`, menghitung `cartTotal`, lalu memecah data dan handler lewat props ke `CustomerInfo`, `CartList`/`CartItem`, `PriceBreakdown`, dan `ProcessButton`.
  - `CustomerInfo.tsx` sudah disederhanakan (7 props lurus: `customerName`, `orderType`, `tableNumber`, `tables`, `onCustomerNameChange`, `onOrderTypeChange`, `onTableNumberChange`) dan bug fokus ganda sudah diperbaiki dengan `<input>` native di dalam `FIELD_SHELL`.

- Aturan meja (`tables`) dan validasi "Process Order":
  - Sumber meja sementara memakai array statis `DUMMY_TABLES` (`string[]`) di `src/features/cart/data.ts` yang dioper lewat prop `tables`. Nanti dapat dinaikkan ke tabel database dengan seed bawaan sederhana tanpa membongkar komponen UI.
  - Saat `orderType === "Take away"` (Gaya A): kotak "Select Table" tetap tampil di grid 2 kolom namun `disabled` (redup) dan nilainya kosong, supaya tata letak sidebar tidak loncat.
  - Syarat tombol "Process Order" aktif: keranjang tidak kosong (`items.length > 0`) **dan** `customerName.trim()` wajib terisi. Nomor meja bersifat **opsional** (tidak memblokir proses order meskipun `"Dine in"`).

- Hasil matang transaksi:
  - Dari `CartState` dirakit menjadi `CreateOrderPayload` (`customerName`, `orderType`, `tableNumber` opsional bila `"Dine in"` dan terisi, `payment`, serta `items: [{ dishId, quantity, notes }]`).
  - Backend/server yang menerima `CreateOrderPayload` lalu menghasilkan objek `Order` utuh (`id`, `invoiceNum`, `createdAt`, `cashierId`, `status`, dan `total` tervalidasi).



## Masalah yang masih terbuka

Belum dikerjakan, dengan alasannya:

- Implementasi `useCartStore` di `src/features/cart/store/` dan penyambungan tombol "Add to Cart", tambah/kurangi/hapus di keranjang, serta "Process Order" ("task UI 5"). Rancangan arsitekturnya sudah dikunci di bagian atas dan siap dikerjakan.

- Belum ada tampilan loading dan error untuk daftar data. Rekomendasi: tambahkan prop `isLoading` dan `error` di `CardList` dan `HistoryList`.

- Tombol mode gelap belum dibuat. Tokennya sudah siap.

- Halaman `/login` dan `/signup` sudah dibangun di `82d276d`, namun masih perlu audit manual akhir (termasuk pertimbangan menghapus `previewNotice` sementara dari `LoginForm.tsx` dan `SignupForm.tsx` agar komponen form benar-benar murni sebelum backend masuk).

- Halaman `/admin/*` masih teks polos, belum diberi kerangka tampilan (rencana polanya sudah ada di `design.md` lokal versi 2.1.0, tetapi halaman-halamannya sendiri belum dibangun).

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
