# Cashier POS Application

Web application kasir (Point of Sale) berbasis web yang sedang aktif saya kembangkan sebagai proyek portofolio lanjutan, setelah sebelumnya membangun proyek **Food Ordering**, **MyRecipe**, dan **DevSocial**.

Fokus utama pada proyek ini adalah membangun antarmuka kasir yang cepat, responsif, dan nyaman digunakan untuk operasional harian di perangkat tablet maupun desktop.

---

## Tantangan & Pendekatan Teknis

Berbeda dengan aplikasi web pada umumnya, aplikasi kasir memiliki kebutuhan interaksi yang spesifik:

1. **Single-Viewport Layout (Bebas Window Scroll)**
   Kasir membutuhkan antarmuka yang selalu terkunci dalam satu layar (`100vh`). Scrolling hanya terjadi di dalam kontainer yang dituju (katalog produk dan daftar keranjang), sehingga header dan panel samping tetap berada di posisinya.
2. **Komposisi Komponen Minimal Prop-Drilling**
   Komponen pembungkus seperti `CardList` dan `HistoryList` dirancang sebagai kontainer murni yang hanya menangani tata letak dan kondisi kosong (*empty state*). Data transaksi dan produk dirender langsung di tingkat halaman melalui `children`.
3. **Presisi Tata Letak & Scrollbar**
   Penggunaan kombinasi margin negatif dan *padding-right* pada kontainer scroll memastikan scrollbar menempel tepat di sisi tepi kontainer tanpa menimpa nominal harga atau batas kartu produk.

---

## Fitur yang Sudah Diimplementasikan

### 1. Katalog Menu (`/product`)
* **Grid Produk:** Kartu menu dengan thumbnail gambar, label ketersediaan stok (*Available* / *Sold out*), harga, dan tombol *Add to Cart*.
* **Filter Kategori:** Filter berbentuk pill dengan batas tipis yang selaras dengan tema input, dirancang tanpa pergeseran tata letak (*layout shift*) saat status aktif berganti.
* **SearchBar Modular:** Komponen input pencarian terpisah yang dapat digunakan ulang di halaman lain. Mendukung pembersihan teks instan serta kompatibel dengan handler `onChange` standar maupun `onValueChange` berbasis string.

### 2. Panel Transaksi (`CartSidebar`)
* Terletak di sisi kanan halaman kasir untuk memantau transaksi yang sedang aktif.
* Form informasi pelanggan sederhana (nama pelanggan, tipe pesanan *Dine in* / *Take away*, dan nomor meja).
* Daftar item pesanan scrollable dengan tombol penyesuaian kuantitas (`+` / `-`), catatan menu, dan total harga.

### 3. Riwayat Transaksi (`/history`)
* Tabel riwayat pesanan bergaya kartu minimalis.
* **Sticky Column Header:** Baris judul kolom (*Invoice, Date & Time, Customer, Payment, Total*) yang tetap diam di atas saat data transaksi digulung.
* Indikator status visual (*Completed* dengan dot hijau dan *Refunded* dengan dot merah).
* Disiapkan dengan kontrol paginasi di bagian footer tabel.

---

## Tech Stack

* **Framework:** Next.js (App Router), React 19
* **Bahasa:** TypeScript
* **Styling:** Tailwind CSS
* **Komponen UI:** Base UI / Shadcn UI
* **Ikon:** Lucide Icons

---

## Rencana Selanjutnya (Roadmap)

- [ ] Integrasi state management global (Zustand) untuk menghubungkan aksi *Add to Cart* dari katalog langsung ke `CartSidebar`.
- [ ] Panel rincian struk belanja (*read-only receipt*) di sisi kanan halaman riwayat.
- [ ] Integrasi ke API backend dan database riil.

---

## Cara Menjalankan Proyek

```bash
# 1. Install dependensi
pnpm install

# 2. Jalankan server lokal
pnpm dev
```
