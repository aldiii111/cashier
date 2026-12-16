# Rencana state keranjang

Status ditunda oleh Aldi pada 2026-12-16. Rancangan disepakati 2026-12-15, belum diimplementasikan. [Indeks](README.md) · [Riwayat](../HISTORY.md).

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

## Keputusan yang belum selesai

Perilaku UI setelah Process Order, pemilihan pembayaran, serta penanganan sukses/gagal perlu disepakati sebelum integrasi proses order. Bagian backend di atas hanya menjelaskan kontrak mendatang.
