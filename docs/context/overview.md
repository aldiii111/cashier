# Gambaran project

Diperbarui 2026-12-16. [Indeks dan riwayat](../HISTORY.md).

Latihan memakai agent sebagai pekerja UI, dengan Aldi sebagai PM dan reviewer. Yang dilatih: UI, komponen yang bisa dipakai ulang, satu fitur satu folder, dan UI yang siap menerima data asli.

Backend dan logika bisnis dipelajari terpisah, agent sebagai mentor, dan Aldi yang menulis kodenya.

## Stack

Next.js 16.4.6 App Router, React 19.3.0, TypeScript, Tailwind CSS 4, Base UI/shadcn, dan Lucide. Package manager mengikuti `package.json` dan lockfile.

## Arah produk dan desain

- Clearday dipakai sebagai arah desain, lalu dibatalkan karena hasilnya tidak disukai. Arah sekarang "Minimalistic": monokrom dengan satu aksen biru, Inter, tombol ink.

- Komponen yang dipakai dari arah itu: token warna, tipografi, radius, bayangan, dan motion; komponen button, input, card, badge, nav, table; efek kaca hanya di nav. Bagian landing page tidak dipakai.

- Logo produk tetap milik Aldi, tidak diganti.

- Ikon tetap Lucide, keputusan Aldi.

- "History dua kolom" dari PRD lama dibatalkan karena konteksnya sudah tidak berlaku.

Token desain yang boleh masuk repo berada di `app/globals.css`. Sumber desain lokal berlisensi tidak disalin ke dokumentasi.

## Menjalankan project

pnpm install
    pnpm run dev      # server pengembangan
    pnpm run lint     # cek aturan kode
    pnpm run build    # build produksi
    pnpm start        # jalankan hasil build

Kalau port masih dipegang server lama, matikan dulu prosesnya dengan `kill` pada PID-nya. Server baru akan gagal naik kalau port dipakai.

## Dokumen terkait

- [Arsitektur](architecture.md)
- [Status UI](ui-status.md)
- [Aturan codebase](../rules/codebase.md)
