# Arsitektur

Diperbarui 2026-12-18. [Indeks dan riwayat](../HISTORY.md).

## Struktur aplikasi

- `app/(cashier)` menyediakan Navbar dan kerangka viewport bersama. Layout Product memasang panel konten dan CartSidebar; History merakit daftar serta detail sendiri.
- `app/(auth)` berisi login dan signup.
- `app/(admin)` berisi dashboard, products, staff, dan histories yang masih placeholder.
- `src/features` mengelompokkan product, cart, history, auth, payment, dashboard, dan staff. Payment memiliki dialog serta tampilan Cash/QRIS/sukses berbasis props. Simulator sudah dihapus. Dashboard serta staff belum memiliki implementasi UI.
- `src/components/ui` berisi komponen dasar. `src/components/SearchBar.tsx` dan `navbar/` dipakai lintas fitur.
- `src/hooks/use-mobile.ts` menyediakan `useIsMobile` dengan batas di bawah 768px.
- `src/types/index.ts` mendefinisikan model bersama seperti `Dish`, `Order`, `User`, pembayaran, dan status.

## Alur data saat ini

Halaman product menyaring `DUMMY_DISHES` dari data fitur menggunakan pencarian dan kategori. Halaman merakit kartu melalui `children` pada `CardList`. History mengikuti pola komposisi yang sama dengan `HistoryList`.

Lebar CartSidebar desktop ditentukan CSS, bukan diukur atau dihitung dengan JavaScript: `md:w-72`, `lg:w-80`, dan `xl:w-96` pada elemen aside. Di mobile, `MobileCartSheet` membungkus tombol pemicu mengambang (`md:hidden`), `Sheet` dari komponen UI dasar, serta listener penutup saat resize ke desktop melalui komposisi `children`. `matchMedia` di `CartSidebar` dan `MobileCartSheet` hanya memilih perilaku mobile untuk transisi cart/payment dan fokus; nilainya tidak dipakai untuk menghitung lebar panel.

`CartSidebar` adalah Feature Container dengan nol props wajib; `tables?: string[]` boleh diberikan dengan default DUMMY_TABLES. Layout Product cukup memasang `<CartSidebar />`. Container membaca DUMMY_CART_ITEMS, menurunkan total dan itemCount, lalu membagikan props kecil kepada anak. CartItem menurunkan harga baris dari dish.price × quantity. Data pelanggan masih fixture statis, kontrol mutasi readonly/disabled, dan submit konfirmasi Clear disabled. Tidak ada draft bisnis lokal atau store Zustand.

History memilih order dari hasil pencarian. Area minimal 1.100px menampilkan detail kanan 380px melalui CSS container query sejak first paint; observer hanya mengatur perilaku Sheet. Detail menerima `Order` termasuk lineTotal item melalui props, tanpa menghitung nominal baris. Area sempit membuka Sheet melalui klik baris.

Process Order membuka preview Payment untuk fixture berisi item; validasi pelanggan/transaksi ditunda. CartSidebar mengirim `summary`, `onCancel`, dan `returnFocus` ke PaymentDialog. Summary berisi nilai total dan subtotal tampilan dari cart, bukan status transaksi.

PaymentDialog adalah Feature Container yang mengelola open, pilihan metode Cash/QRIS, dan ketikan nominal string secara lokal. Nilai awalnya Cash dan string kosong; penutupan selesai sebelum callback Cancel dan unmount, sehingga pembukaan berikutnya memakai nilai awal. Confirm payment disabled dengan keterangan koneksi belum tersedia. Tidak ada kalkulasi kembalian, simulator, atau status transaksi. PaymentSuccess tetap komponen tampilan terpisah untuk tahap mendatang. Body dan daftar item memiliki ScrollArea terpisah.

Aliran props tetap pendek: CartSidebar merakit CustomerInfo, CartItem, footer, dan PaymentDialog. CartList dan MobileCartSheet memakai children/slot. Tidak ada Context atau wrapper tambahan untuk meneruskan props. CashPayment menerima amount, change opsional, disabled, dan onChange; dialog sekarang tidak memberikan change.

`CustomerInfo` menerima tujuh props untuk nama, tipe order, meja, daftar meja, dan tiga callback perubahan. `CartItem` menyiapkan callback tambah, kurang, dan hapus. `ProcessButton` mendukung callback sinkron maupun async, loading, disabled, dan meneruskan `ref` tombol untuk pemulihan fokus.

## Batas model

`Dish.stock` berupa Available atau Sold Out, belum jumlah stok. Role pengguna berupa cashier atau admin. Pembayaran berupa Cash atau Qris. Status order berupa Completed atau Refunded. Model order memiliki item, kasir, tanggal, dan total. Backend belum tersedia.

Rancangan state mendatang ada di [rencana keranjang](../plans/cart-state.md). Status tampilan ada di [status UI](ui-status.md).

Aturan satu fitur per folder beserta batas komponen, tipe, data, dan barrel dijelaskan di [aturan codebase](../rules/codebase.md).
