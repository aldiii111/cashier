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
- Tugas UI 2: pindah data dummy cart ke `data.ts` — SELESAI
  - `src/features/cart/data.ts` (baru) — `DUMMY_CART_ITEMS` (5 item).
  - `src/features/cart/components/CartSidebar.tsx` import dari `../data`,
    array lokal (63 baris) dihapus.
  - `pnpm lint` lolos. Array identik dengan HEAD.

## Sedang jalan
- Menunggu commit tugas cart data.ts oleh Aldi.

## Keputusan penting
- Agent Herdr hanya pekerja UI, Aldi PM dan reviewer.
- Backend/data: agent mentor, Aldi yang menulis kode.
- Reusable component terima props, tidak fetch data sendiri.
- Data dummy per fitur di `data.ts`; nanti diganti query saat backend ada.
- Add to Cart perlu state/hook cart global, tapi itu task terpisah.

## Blocker / pertanyaan
- `pnpm build` gagal: `src/components/ui/sonner.tsx` import
  `next-themes` dan `sonner` yang tidak ada di `package.json`/`node_modules`.
  Error sudah ada di commit `4af3213`. Perlu task terpisah
  (install dependency atau hapus/ganti `sonner.tsx`).
- Task berikutnya: pindahkan `SearchBar` ke `src/components/`
  (dipakai lintas fitur) atau wiring Add to Cart. Rekomendasi: SearchBar dulu.

## Langkah berikut
1. Commit tugas cart data.ts. - menunggu Aldi
2. Task UI 3: pindahkan SearchBar ke `src/components/`.
3. Task UI 4: wiring Add to Cart -> CartSidebar via hook cart di fitur cart.

## Verifikasi
- `pnpm lint`: lolos.
- `pnpm build`: gagal di type-check `sonner.tsx` (pre-existing).
- Script package.json: dev, build, start, lint. Tidak ada test.
- `git diff`: CartSidebar.tsx (1 file) + src/features/cart/data.ts baru.

## Jangan sentuh
- Backend, business logic, API, database dalam tugas UI.
- .env, token, password, kunci SSH.
