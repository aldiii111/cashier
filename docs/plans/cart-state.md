# Rencana state keranjang

Status diperbarui 2026-12-18: Rancangan **disepakati** oleh Aldi (mengikuti pola utama [Feature Container & Presentational Components](../rules/codebase.md) dan **Opsi 1** penyatuan `payment: PaymentMethod` di `useCartStore`). Perapihan kontrak UI `/cart` & `/payment` diterapkan dan diverifikasi; implementasi store Zustand menjadi tahap Aldi dengan pendampingan mentor. [Indeks](README.md) · [Pembayaran](payment-state.md) · [Riwayat](../HISTORY.md).

## Ruang lingkup & lokasi store

- **Satu store Zustand (`useCartStore`)**: Zustand hanya mengurus rakitan pesanan aktif (`cart`), **tidak** menyimpan katalog `products` dan **tidak** membuat store kedua untuk popup pembayaran. Data produk tetap berasal dari `src/features/product/data.ts` sekarang dan dari database/query saat backend masuk agar tidak terjadi data stok atau harga basi di memori browser.
- **Lokasi store**: Di dalam folder **`src/features/cart/store/`** (misalnya `src/features/cart/store/useCartStore.ts`, **bukan** file lepas `src/features/cart/store.ts`), lalu diekspor melalui barrel `src/features/cart/index.ts`. Package `zustand` ditambahkan ke `package.json` saat mulai mengimplementasikan store.

## Bentuk state awal (`CartState` di `src/features/cart/types.ts`)

`CartState` menampung **kelima bahan** yang kelak dirakit menjadi `CreateOrderPayload`:

- `customerName: ""`
- `orderType: "Dine in"`
- `tableNumber: ""` (mulai kosong agar tampil placeholder `"Select table"`)
- `items: []` (mulai dari array kosong; `DUMMY_CART_ITEMS` dipensiunkan setelah store terhubung; `total` dan `itemCount` tidak disimpan di state melainkan diturunkan dengan `.reduce()` dari `items`)
- `payment: "Cash"` (`PaymentMethod`, default `"Cash"` — dipilih/diubah melalui `PaymentDialog` sehingga seluruh bahan `CreateOrderPayload` terkumpul utuh di satu store dan pilihan metode tetap terjaga bila kasir menutup dialog sementara untuk menambah item).

## Actions di `useCartStore`

- `setCustomerName(name)`
- `setOrderType(type)` — otomatis mereset `tableNumber` menjadi `""` saat pindah ke `"Take away"`
- `setTableNumber(table)`
- `setPayment(method)` — mengubah `payment` (`"Cash" | "Qris"`) dari pilihan metode di `PaymentDialog`
- `addItem(dish)` — bila `dish.id` sudah ada di `items`, naikkan `quantity + 1`; bila belum ada, tambahkan `{ dish, quantity: 1 }`
- `increaseItem(dishId)`, `decreaseItem(dishId)` (mentok di `1`), `removeItem(dishId)`
- `clearCart()` — mengembalikan kelima field ke nilai awal (`customerName: ""`, `orderType: "Dine in"`, `tableNumber: ""`, `items: []`, `payment: "Cash"`) segera setelah transaksi berhasil.

## Pembongkaran `CartSidebar` bengkak (perapihan tahap UI sebelum Zustand)

Sebelum `useCartStore` dipasang, kontrak `CartSidebarProps` (17 field) dan `DUMMY_CART_PREVIEW` yang sempat muncul dari revisi props sebelumnya harus dibersihkan lebih dulu karena tiga alasan arsitektur:

1. **Konsistensi tiga lapis dengan halaman lain**: `CartSidebar` selevel dengan `ProductPage` dan `HistoryPage` sebagai **Feature Container** (perakit fitur), bukan komponen atomik seperti `SearchBar` atau `Button`.
2. **Menjaga `app/(cashier)/product/layout.tsx` tetap Server Component tipis**: `CartSidebar` menjadi tempat pembacaan sumber data fitur agar layout cukup menyusun halaman. Banyak props tidak otomatis mengharuskan layout menjadi Client Component; penempatan pembacaan state dan subscription menentukan batas render. Project memilih container mandiri agar tanggung jawab data cart jelas.
3. **Menghapus operan props dan angka duplikat yang bisa selesai di komponennya**:
   - Di keranjang aktif, harga baris selalu `dish.price * quantity` (berbeda dengan `OrderItem.lineTotal` di `/history` yang merupakan arsip struk transaksi masa lalu). Mengoper `lineTotal` di `DUMMY_CART_ITEMS` dan prop `total` terpisah ke `CartItem` hanya menduplikasi data.
   - Angka `total` dan `itemCount` di `CartSidebar` cukup diturunkan langsung dengan `.reduce()` dari daftar item sehingga selalu sinkron tanpa objek manual `DUMMY_CART_PREVIEW`.

Pada tahap preview UI, Process Order boleh membuka Payment ketika fixture berisi item, termasuk saat nama pelanggan kosong. Syarat nama pelanggan di bagian integrasi merupakan validasi mendatang. Input pelanggan readonly, tombol mutasi item dan submit Clear disabled sampai integrasi Aldi.

### Daftar perapihan file `/cart` (tahap UI)

- `app/(cashier)/product/layout.tsx`: hapus impor/spread `DUMMY_CART_PREVIEW`, cukup pasang `<CartSidebar />` di Server Component.
- `src/features/cart/types.ts` & `src/features/cart/index.ts`: hapus kontrak `CartSidebarProps` lama yang berlebihan. Penambahan `payment: PaymentMethod` ke `CartState` ditunda untuk tahap integrasi yang dikerjakan Aldi.
- `src/features/cart/data.ts`: hapus objek `DUMMY_CART_PREVIEW` dan hapus field `lineTotal` dari `DUMMY_CART_ITEMS`.
- `src/features/cart/components/CartItem.tsx`: hapus prop `total: number`; hitung harga tampilan baris `item.dish.price * item.quantity` langsung di dalam `CartItem`.
- `src/features/cart/components/CartSidebar.tsx`: baca `DUMMY_CART_ITEMS` dan `DUMMY_TABLES` langsung di dalam `CartSidebar` (opsional prop `tables?: string[]` dengan default `DUMMY_TABLES`), hitung `total` dan `itemCount` dengan `.reduce()`, pertahankan kontrol tanpa handler tetap aman (`readOnly`/`disabled` tanpa draft state palsu), serta buka `PaymentDialog` hanya dengan jembatan tipis.

## Alur tiga lapis di komponen

1. **Route / Layout (`app/(cashier)/product/layout.tsx`)**
   - Tetap menjadi Server Component tipis yang merender `<main>{children}</main>` dan `<CartSidebar />` secara langsung (tanpa `CartSidebarProps` 17 field atau objek `DUMMY_CART_PREVIEW`).
   - Bila kelak daftar meja diambil dari database di server, `ProductLayout` cukup mengirim satu prop opsional serializable `tables?: string[]` (default `DUMMY_TABLES`).

2. **Feature Containers (`ProductPage`, `CartSidebar`, `PaymentDialog`)**
   - `app/(cashier)/product/page.tsx`: hanya mengambil selector `useCartStore((s) => s.addItem)` lalu meneruskannya ke `CardProduct` (`onAddToCart`), sehingga halaman produk tidak ikut re-render saat isi keranjang atau nama pelanggan berubah.
   - `CartSidebar.tsx`: menjadi satu-satunya komponen di panel kanan yang membaca `DUMMY_CART_ITEMS` & `DUMMY_TABLES` pada tahap UI, dan kelak membaca `useCartStore()`, menurunkan `cartTotal`, `itemCount`, serta `canProcess`, lalu membagikan props kecil ke komponen anaknya.
   - `PaymentDialog.tsx`: menjadi Feature Container fitur `payment` yang melengkapi langkah pemilihan `payment` (`"Cash" | "Qris"`), merakit `CreateOrderPayload`, dan menjalankan penyelesaian pesanan (lihat [rencana pembayaran](payment-state.md)).

3. **Presentational Components (`CustomerInfo`, `CartList`, `CartItem`, `PriceBreakdown`, `ProcessButton`, `MobileCartSheet`, `ClearCartDialog`)**
   - `CustomerInfo.tsx`: menerima 7 props lurus (`customerName`, `orderType`, `tableNumber`, `tables`, dan 3 callback perubahan). Saat `orderType === "Take away"`, kotak `"Select Table"` tetap tampil di grid 2 kolom namun `disabled` dan kosong.
   - `CartList.tsx` & `MobileCartSheet.tsx`: memakai komposisi `children` tanpa meneruskan data/callback item.
   - `CartItem.tsx`: menerima `item` serta callback `onIncrease`, `onDecrease`, `onRemove`, dan menghitung harga tampilan baris aktif `item.dish.price * item.quantity` langsung dari `item`.
   - Syarat tombol `"Process Order"` aktif (`canProcess`): `items.length > 0` **dan** `customerName.trim().length > 0`; nomor meja bersifat **opsional**.

## Hasil matang transaksi (`CreateOrderPayload`)

- Saat kasir menekan **Confirm payment** di `PaymentDialog`, kelima field di `useCartStore` dirakit menjadi `CreateOrderPayload`:
  - `customerName` (di-`trim()`)
  - `orderType`
  - `tableNumber` (disertakan hanya bila `orderType === "Dine in"` dan terisi)
  - `payment` (`"Cash" | "Qris"`)
  - `items: [{ dishId, quantity, notes? }]`
- Backend/server menerima `CreateOrderPayload`, memvalidasi harga & stok, menyimpan transaksi, lalu menghasilkan objek `Order` utuh (`id`, `invoiceNum`, `createdAt`, `cashierId`, `status`, dan `total`).
