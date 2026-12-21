# Rencana UI dan alur state pembayaran

Status diperbarui 2026-12-18: Rancangan **disepakati** oleh Aldi mengikuti pola utama [Feature Container & Presentational Components](../rules/codebase.md) dan **Opsi 1** pada [rencana state keranjang](cart-state.md). Perapihan UI diterapkan dan diverifikasi: kontrak lama PaymentViewProps/PaymentConfirmation dihapus; PaymentDialog menerima summary, onCancel, returnFocus. [Indeks](README.md) · [Riwayat](../HISTORY.md).

## Batas pelaksanaan saat ini

Dokumen ini juga mencatat rancangan tahap mendatang. Untuk task aktif, ikuti [handoff terbaru](../context/active-work.md): rapikan kontrak dan komponen UI berbasis props saja. Jangan memasang atau membaca store Zustand, memindahkan state ke store, membuat alur transaksi/API/backend, atau mengimplementasikan validasi bisnis. Aldi akan mengerjakan integrasi Zustand sendiri setelah perapihan UI selesai, dengan koordinator sebagai mentor. Rincian di bawah tentang store dan penyelesaian transaksi adalah catatan rencana masa depan, bukan scope task aktif.

## Pembagian pemilik state (`useCartStore` vs state lokal `PaymentDialog`)

Tidak ada store Zustand kedua khusus `payment`:

1. **Disimpan di `useCartStore` (`CartState`)**:
   - Field `payment: PaymentMethod` (`"Cash" | "Qris"`, default `"Cash"`) beserta action `setPayment(method)` berada di `useCartStore` bersama `customerName`, `orderType`, `tableNumber`, dan `items`.
   - Alasannya: `payment` adalah kepingan ke-5 yang dibutuhkan `CreateOrderPayload`, dan menyimpannya di `useCartStore` menjaga pilihan metode bayar tetap utuh apabila kasir menutup popup pembayaran sementara (`Cancel`) untuk menambah/mengubah item di keranjang.

2. **Disimpan di `useState` lokal `PaymentDialog` (Feature Container `/payment`)**:
   - Hanya state layar sementara yang hidup selama popup terbuka dan **tidak** dikirim ke `CreateOrderPayload`:
     - `open` (`boolean` siklus animasi tutup dialog)
     - `amount` (`string` ketikan uang tunai diterima untuk membantu hitung kembalian kasir; pada tahap UI sebelum `useCartStore` dipasang, `method` juga dipegang lokal di `PaymentDialog`)
     - *(Tahap integrasi transaksi)* `status` (`"idle" | "pending" | "failed" | "success"`), `error` (`string | null`), serta snapshot kecil `receipt` (`{ method, total, change }`).
   - Karena `PaymentDialog` di-*unmount* saat ditutup (`{paymentOpen && <PaymentDialog ... />}`), seluruh state layar sementara di atas otomatis bersih untuk pelanggan berikutnya tanpa perlu fungsi reset store tambahan.

## Struktur tiga lapis & perapihan `PaymentDialog` bengkak

Kontrak lama `PaymentViewProps` + `PaymentConfirmation` (12+ field beserta dual-mode `method`/`defaultMethod` dan `amount`/`defaultAmount`) membocorkan urusan dapur `payment` ke `CartSidebar`. Dengan menaikkan `PaymentDialog` menjadi Feature Container `/payment`, kontraknya dipangkas menjadi dua tahap yang selaras dengan **Opsi 1**:

```text
CartSidebar.tsx  (Feature Container /cart)
   │
   │  Jembatan tipis antar-fitur:
   │  - Tahap UI sekarang: summary, onCancel, returnFocus
   │  - Tahap Zustand (Opsi 1): onCancel, returnFocus (data & payment via barrel @/src/features/cart)
   ▼
PaymentDialog.tsx  (Feature Container /payment)
   ├──► Ringkasan struk item   (daftar pesanan & total)
   ├──► CashPayment.tsx        (Presentational: amount, change?, disabled, onChange)
   ├──► QrisPayment.tsx        (Presentational: panel kode QRIS)
   └──► PaymentSuccess.tsx     (Presentational: method, change?)
```

1. **Jembatan tipis dari `CartSidebar` ke `PaymentDialog` (tanpa melanggar batas folder fitur)**
   - `CartSidebar` tidak mengurus pilihan `Cash`/`QRIS`, input nominal uang tunai, kembalian, maupun status pembayaran.
   - **Tahap UI (sebelum Zustand)**: `CartSidebar` mengirim `{ summary, onCancel, returnFocus }` ke `PaymentDialog`, dan `method` (`"Cash" | "Qris"`) dipegang sementara lewat `useState` lokal di `PaymentDialog`.
   - **Tahap Zustand (Opsi 1)**: `useCartStore` diekspor resmi lewat barrel publik `@/src/features/cart` (bukan impor path internal `cart/store/...`, sehingga tetap patuh aturan satu fitur satu folder di [aturan codebase](../rules/codebase.md)). `PaymentDialog` langsung membaca pesanan aktif, `payment`, `setPayment`, serta `clearCart` dari `@/src/features/cart`.
   - Kontrak lama `PaymentViewProps` dan dual-mode controlled/uncontrolled (`suppliedMethod`/`defaultMethod`, `suppliedAmount`/`defaultAmount`) dihapus sepenuhnya.

2. **Feature Container: `PaymentDialog.tsx`**
   - Mengelola header/footer tetap dan dua `ScrollArea` terpisah (satu untuk body dialog dengan `h-0 min-h-0 flex-1`, satu untuk daftar item `h-32`) agar tetap aman pada daftar panjang maupun layar pendek.
   - **Perilaku tahap UI (sebelum Zustand & backend)**:
     - Tab `Cash` / `QRIS` dan input `Amount received` dapat diklik/diketik melalui `useState` lokal `PaymentDialog` dan diteruskan satu arah ke `CashPayment`.
     - Tombol `Confirm payment` tetap `disabled` dengan keterangan *"Payment connection pending."* — tanpa timer, kalkulasi kembalian palsu, atau simulator transaksi.
   - **Perilaku tahap integrasi state & backend (ditulis Aldi bersama mentor)**:
     - Membaca `customerName`, `orderType`, `tableNumber`, `items`, `payment`, `setPayment`, dan `clearCart` dari `useCartStore` (`@/src/features/cart`).
     - Menurunkan `change = Number(amount) - total` (untuk `Cash`) dan validasi `canConfirm` (`Qris` langsung valid; `Cash` valid bila angka nominal `>= total`).
     - Saat **Confirm payment** diklik: merakit `CreateOrderPayload`, mengubah `status` ke `"pending"` (menahan penutupan dialog), dan mengirim payload ke server.

3. **Presentational Components (`CashPayment.tsx`, `QrisPayment.tsx`, `PaymentSuccess.tsx`)**
   - `CashPayment`: menerima `{ amount, change?, disabled, onChange }` satu arah dari `PaymentDialog` (tanpa dual-mode `readOnly` akibat ketiadaan handler luar).
   - `QrisPayment`: menampilkan panel kode QRIS.
   - `PaymentSuccess`: menerima `{ method, change? }` untuk layar konfirmasi selesai.

## Urutan penyelesaian pemesanan (mencegah tagihan ganda & bug `$0.00`)

1. **Jika request gagal**: `status` menjadi `"failed"`, pesan `error` ditampilkan, dan isi `useCartStore` **tetap utuh** agar kasir dapat menekan *Retry payment*.
2. **Jika request sukses**:
   - `PaymentDialog` terlebih dulu mengunci angka akhir ke state lokal `receipt` (`{ method, total, change }`),
   - lalu **langsung memanggil `clearCart()`** di `useCartStore` (sebelum kasir menekan `Done`) agar pesanan yang sudah tercatat di server tidak tertinggal di keranjang bila halaman ter-refresh, sekaligus layar `PaymentSuccess` tetap menampilkan angka dari `receipt` tanpa berubah menjadi `$0.00`.
3. **Klik `Done`**: `PaymentDialog` menutup diri (`onCancel`), fokus kembali ke keranjang/tombol Order, dan `CartSidebar` sudah dalam keadaan kosong siap melayani pelanggan berikutnya.

## Transisi fokus & mobile Sheet

Mobile menutup `MobileCartSheet` lebih dulu sebelum membuka `PaymentDialog`. Jika pembayaran dibatalkan (`Cancel` / `Escape` saat status bukan `"success"`), `PaymentDialog` menyelesaikan animasi tutup sebelum membuka `MobileCartSheet` kembali dan memfokuskan judul `"Order Detail"`. Pada desktop, pembatalan mengembalikan fokus ke `ProcessButton`.
