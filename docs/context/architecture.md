# Arsitektur

Diperbarui 2026-12-16. [Indeks dan riwayat](../HISTORY.md).

## Struktur aplikasi

- `app/(cashier)` berisi halaman product dan history beserta layout kasir.
- `app/(auth)` berisi login dan signup.
- `app/(admin)` berisi dashboard, products, staff, dan histories yang masih placeholder.
- `src/features` mengelompokkan product, cart, history, auth, payment, dashboard, dan staff. Kelengkapan folder mengikuti kebutuhan fitur. Payment baru berisi tipe dan barrel, dashboard serta staff belum memiliki implementasi UI.
- `src/components/ui` berisi komponen dasar. `src/components/SearchBar.tsx` dan `navbar/` dipakai lintas fitur.
- `src/hooks/use-mobile.ts` menyediakan `useIsMobile` dengan batas di bawah 768px.
- `src/types/index.ts` mendefinisikan model bersama seperti `Dish`, `Order`, `User`, pembayaran, dan status.

## Alur data saat ini

Halaman product menyaring `DUMMY_DISHES` dari data fitur menggunakan pencarian dan kategori. Halaman merakit kartu melalui `children` pada `CardList`. History mengikuti pola komposisi yang sama dengan `HistoryList`.

`CartSidebar` membaca `DUMMY_CART_ITEMS`, menghitung total serta jumlah item, dan merakit `CartPanelBody`. Desktop memakai aside, mobile memakai Sheet. Komponen anak menerima data dan callback melalui props. Integrasi store belum ada.

`CustomerInfo` menerima tujuh props untuk nama, tipe order, meja, daftar meja, dan tiga callback perubahan. `CartItem` menyiapkan callback tambah, kurang, dan hapus. `ProcessButton` mendukung callback sinkron maupun async, loading, dan disabled.

## Batas model

`Dish.stock` berupa Available atau Sold Out, belum jumlah stok. Role pengguna berupa cashier atau admin. Pembayaran berupa Cash atau Qris. Status order berupa Completed atau Refunded. Model order memiliki item, kasir, tanggal, dan total. Backend belum tersedia.

Rancangan state mendatang ada di [rencana keranjang](../plans/cart-state.md). Status tampilan ada di [status UI](ui-status.md).

Aturan satu fitur per folder beserta batas komponen, tipe, data, dan barrel dijelaskan di [aturan codebase](../rules/codebase.md).
