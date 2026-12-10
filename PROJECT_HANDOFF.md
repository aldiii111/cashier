# Handoff — Kasir — diperbarui 2026-12-10

## Tujuan sekarang
Praktik Herdr sebagai PM hanya untuk UI, reusable component,
one feature per folder, dan UI yang siap menerima data.
Backend dan business logic dipelajari dengan agent sebagai
mentor di Antigravity.

## Selesai
- Audit UI read-only 5 poin dengan bukti file — hasil:
  - struktur: 5 fitur (product, cart, history, auth, payment) + barrel,
    `components/ui` 22 file, `components/navbar`.
  - reusable: SearchBar, FilterBadge, Pagination, CartItem, HistoryItem,
    HistoryList/CardList, seluruh `components/ui`.
  - masih campur data/logic: page product & history (data dummy di page),
    CartSidebar (dummy cart), CustomerInfo (default hardcoded), Navbar (nav list).
  - Add to Cart -> CartSidebar: BELUM nyambung. `CardProduct` punya
    `onAddToCart?` tapi tidak dioper; tidak ada state cart sama sekali.
- Tugas UI 1: pindah data dummy ke `data.ts` per fitur — SELESAI
  - `src/features/product/data.ts` (baru), `src/features/history/data.ts` (baru)
  - `app/(cashier)/product/page.tsx` dan `app/(cashier)/history/page.tsx`
    sekarang import dari `data.ts`.
  - `pnpm lint` lolos. Array terbukti identik dengan HEAD.
  - Build gagal karena isu lama `sonner.tsx`, bukan dari tugas ini.
- Tugas UI 2: pindah data dummy cart ke `data.ts` — SELESAI (commit 33458c0)
  - `src/features/cart/data.ts` (baru) — `DUMMY_CART_ITEMS` (5 item).
  - `src/features/cart/components/CartSidebar.tsx` import dari `../data`,
    array lokal (63 baris) dihapus.
  - `pnpm lint` lolos. Array identik dengan HEAD.
- Brainstorm sisa campur logic/data — status per temuan:
  - `CATEGORIES` di `product/page.tsx:13-22` — data domain, pindah ke
    `product/data.ts` di task berikutnya. "Show all" tetap di UI.
  - filter product `product/page.tsx:28-37` dan filter history
    `history/page.tsx:17-28` — UI logic, semantik beda. TUNGGU query param/backend.
  - default hardcoded `"order-1"`, `totalPages={1}` (history/page.tsx:14,51),
    `"Dine in"`/`"Table 06"` (CustomerInfo.tsx:41,59), `total=0`
    (PriceBreakdown.tsx:5) — TUNGGU state cart hook / data asli.
  - format uang duplikat (CardProduct.tsx:70 vs CartItem.tsx:96,
    HistoryItem.tsx:71, PriceBreakdown.tsx:10) — JANGAN disatukan; aturan
    desimal beda dan menyatukan mengubah tampilan.
  - `CardList.tsx:9` vs `HistoryList.tsx:11` empty-state kembar — opsional,
    bukan sekarang.
  - `Navbar.tsx:12-25` daftar nav — biarkan.
  - SearchBar dipakai lintas fitur: `history/page.tsx:4` import dari
    `@/src/features/product` — pelanggaran arah dependensi, harus naik ke
    `src/components/`.

- Tugas UI 3: naikkan SearchBar ke shared component — SELESAI
  - `src/components/SearchBar.tsx` (baru), isi byte-identik dengan file lama.
  - `src/features/product/components/SearchBar.tsx` dihapus.
  - `src/features/product/index.ts` tidak lagi export SearchBar.
  - `product/page.tsx:10` dan `history/page.tsx:4` import default dari
    `@/src/components/SearchBar`.
  - `pnpm lint` lolos. Dependensi history -> product hilang.

- Tugas UI 4: pindah `CATEGORIES` ke `product/data.ts` — SELESAI
  - `src/features/product/data.ts` export `CATEGORIES` (7 kategori, tanpa
    "Show all").
  - `product/page.tsx:13` `SHOW_ALL` tetap di UI sebagai sentinel;
    render `[SHOW_ALL, ...CATEGORIES]`. List render terbukti identik
    dengan HEAD (8 badge, urutan sama).
  - `pnpm lint` lolos. Diff 2 file.

- Task terpisah: buang prop `onChange` SearchBar — SELESAI
  - `src/components/SearchBar.tsx` hanya punya `value` + `onValueChange`;
    `onChange` dibuang dari props dan interface (Omit `onChange` + `value`).
  - `pnpm lint` + `pnpm build` hijau. Diff 1 file; perilaku ketik/clear sama.

## Sedang jalan
- Tidak ada tugas UI berjalan. Task UI 5 (wiring cart) DITUNDA — melebar
  ke state management (lihat keputusan).

## Keputusan penting
- Agent Herdr hanya pekerja UI, Aldi PM dan reviewer.
- Backend/data: agent mentor, Aldi yang menulis kode.
- Reusable component terima props, tidak fetch data sendiri.
- Data dummy per fitur di `data.ts`; nanti diganti query saat backend ada.
- Task UI 5 (wiring Add to Cart -> CartSidebar) = ranah state management,
  bukan presentational UI. Ditunda sampai `pnpm build` hijau. Batas:
  boleh client-side UI state (in-memory), dilarang bisnis logic/API/persist.
- SearchBar naik ke `src/components/SearchBar.tsx` (PascalCase, ikut pola
  `components/navbar`). API sekarang `value` + `onValueChange` saja;
  `onChange` sudah dibuang (tidak ada pemakai).
- `CATEGORIES` tidak digabung ke task SearchBar; task terpisah setelahnya.
- Filter logic di page TIDAK dipindah selama backend belum ada.

## Blocker / pertanyaan
- Tidak ada blocker teknis. `pnpm build` hijau setelah `sonner.tsx` dihapus.
- Task UI 5 (wiring cart) menunggu keputusan Aldi: dikerjakan atau ditunda.

## Langkah berikut
1. Commit buang `onChange` SearchBar.
2. Task UI 5: wiring Add to Cart -> CartSidebar (state management) — tunggu
   keputusan Aldi.
3. Kandidat kecil lain (opsional): hapus `queries.ts` kosong di
   product/history, atau satukan empty-state `CardList`/`HistoryList`.

## Verifikasi
- `pnpm lint`: lolos.
- `pnpm build`: HIJAU.
- Script package.json: dev, build, start, lint. Tidak ada test.
- `git diff` (onChange SearchBar): 1 file kode, belum commit.
  Commit terakhir `aae117a`.

## Jangan sentuh
- Backend, business logic, API, database dalam tugas UI.
- .env, token, password, kunci SSH.
