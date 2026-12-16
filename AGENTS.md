<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Dokumentasi project

Sebelum mengerjakan tugas, baca [docs/HISTORY.md](docs/HISTORY.md), lalu `docs/context/overview.md`, `architecture.md`, `ui-status.md`, dan `active-work.md`. Baca [aturan codebase](docs/rules/codebase.md) serta rencana dan audit yang relevan melalui indeks HISTORY.

Periksa status Git dan kode terkait tugas untuk memastikan ringkasan masih benar. Analisis ulang seluruh repo hanya jika dibutuhkan oleh tugas atau ditemukan ketidaksesuaian.

Setiap pekerjaan yang mengubah kode, keputusan, atau status project wajib memperbarui `docs/HISTORY.md` dan `docs/context/active-work.md`. Perbarui dokumen context lain yang terdampak. Untuk pekerjaan panjang, perbarui pada titik verifikasi dan sebelum handoff. Daftarkan setiap dokumen Markdown baru di indeks HISTORY dan gunakan tautan relatif. Bedakan hasil pengujian lama dari verifikasi baru.

Fokus saat ini adalah UI. Backend, API, database, dan logika bisnis berada di luar tugas UI. Jangan membaca atau mengubah file rahasia. Jangan membagikan atau memasukkan `design.md` ke commit.
