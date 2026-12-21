# Pemulihan sesi Herdr dan Codex

ID sesi historis disimpan 2026-12-17; tata pane aktif diverifikasi 2026-12-21. [Indeks dan riwayat](../HISTORY.md).

## Workflow aktif

Sejak 2026-12-18, workflow memakai koordinator yang sekaligus mengimplementasikan task dan satu reviewer read-only sebagai child. Sesi worker dalam tabel berikut disimpan untuk pemulihan riwayat lama; jangan menganggapnya sebagai worker aktif atau membuka worker baru.

## Identitas sesi lokal

### Tata pane yang aktif (2026-12-21)

Tab `cashier-development` sekarang memuat tiga terminal hidup, dari kiri ke kanan: koordinator `t1y`, reviewer `t26`, lalu shell terminal `t28`. Reviewer sebelumnya berada di tab `cashier-reviewer`; prosesnya diparkir lalu ditempatkan kembali ke kanan koordinator dengan perintah Herdr resmi `terminal.park` dan `terminal.keep --place right`. Pemindahan pane tidak mengganti sesi Codex reviewer. Tab terpisah `cashier-reviewer` sudah tidak ada. Ini tata pane, bukan perubahan peran atau hubungan parent.

Terminal Herdr saat ini (`t1y`, `t26`, `t28`) berbeda dari ID historis di tabel bawah. Periksa `hc ls` dan `hc get` sebelum mengirim tugas; jangan memakai ID historis sebagai ID aktif.

| Peran | Terminal Herdr | ID sesi Codex |
| --- | --- | --- |
| Koordinator | t1j | 01a27e24-63db-77e0-a2f3-42d5d3d64ca4 |
| Worker | t1r | 01a2813e-74c9-7682-8817-a045a1a03b40 |
| Reviewer | t1t | 01a2813e-76ad-78d1-b356-655a1b1fb9ed |
| Worker Payment | t1w | 01a2826f-9771-7521-935a-e9d2d2382271 |

ID Codex diverifikasi melalui metadata sesi lokal dan prompt peran. Terminal dapat berubah, sehingga periksa hc ls dan hc get. Riwayat percakapan disimpan oleh Codex di mesin lokal. File ini hanya menyimpan referensi, bukan backup percakapan. Saat pindah mesin, ID saja tidak cukup.

Worker Payment ditambahkan pada implementasi 2026-12-17 sebagai child t1j. Worker t1r menangani History/layout; t1w menangani Cart/Payment. Keduanya dilarang membuat cucu. ID worker tambahan diverifikasi dari metadata serta prompt tugas lokal.

Resume worker Payment dengan `codex --no-daemon --sandbox workspace-write resume 01a2826f-9771-7521-935a-e9d2d2382271` pada pane yang sesuai.

## Membuka kembali

Buka Herdr dan space cashier pada mesin WSL. Jika agent otomatis pulih, gunakan sesi tersebut. Jangan menjalankan duplikat. Jika pane kembali menjadi shell, jalankan perintah yang sesuai di pane masing-masing dari folder `/home/aldi/workspace/apps/cashier`.

Koordinator di kiri.

```sh
codex --no-daemon resume 01a27e24-63db-77e0-a2f3-42d5d3d64ca4
```

Worker di kanan atas.

```sh
codex --no-daemon --sandbox workspace-write resume 01a2813e-74c9-7682-8817-a045a1a03b40
```

Reviewer di kanan bawah.

```sh
codex --no-daemon --sandbox read-only resume 01a2813e-76ad-78d1-b356-655a1b1fb9ed
```

Jika codex tidak ditemukan dalam PATH shell, launcher yang diperiksa saat penyimpanan adalah `/home/aldi/.nvm/versions/node/v26.13.0/bin/codex`. Jalankan dengan Node pada folder bin yang sama bila diperlukan. Lokasi versi Node bisa berubah setelah update.

Hindari resume --last karena ketiga agent memakai folder yang sama. Parent Herdr dan ID percakapan Codex adalah identitas berbeda. Resume percakapan tidak otomatis membangun ulang hubungan parent. Setelah pulih, koordinator memeriksa kedua child melalui hc get sebelum mengirim tugas. Jangan membuat agent cucu.

## Tes penghentian WSL

Aldi mengizinkan tes off WSL. Target Ubuntu, distro yang menjalankan project, melalui `wsl.exe --terminate Ubuntu`. Distro lain tidak ditargetkan. Penghentian ini memutus proses agent dan proses lain pada Ubuntu.

Status sebelum penghentian adalah ID dan panduan sudah disimpan. Keberhasilan pemulihan belum diuji. Setelah WSL dibuka kembali, verifikasi layout tiga pane, ID percakapan masing-masing, hubungan parent, kedua peran, dan larangan membuat cucu. Perbarui HISTORY dan active-work dengan hasil nyata. Bila muncul shell, gunakan resume yang sesuai di atas.

## Hasil tes 2026-12-17

Sesudah perintah terminate, uptime WSL yang diperiksa sekitar 183 detik. Koordinator kembali dengan ID sesi yang sama. Pane worker dan reviewer kembali sebagai shell, sehingga pemulihan Codex anak tidak otomatis.

Koordinator menjalankan resume ke ID tersimpan di pane t1r dan t1t. Kedua agent menampilkan percakapan lama dan mengonfirmasi CODEX_THREAD_ID yang sesuai tabel. hc ls menunjukkan keduanya idle di bawah parent t1j. Peran worker, reviewer read-only, dan larangan membuat cucu tetap dipahami. Pemulihan dengan resume manual terverifikasi untuk percobaan ini.
