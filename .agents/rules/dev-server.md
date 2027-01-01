---
trigger: always_on
---

# Dev Server Lifecycle (Agent)

Aturan mutlak saat **agent** melakukan perubahan kode di repo ini:

1. **Matikan dev server terlebih dahulu** sebelum mulai mengedit kode (pakai `pnpm dev:stop` untuk menghindari beban HMR berulang dan membersihkan memory).
2. **Nyalakan kembali dev server (`pnpm dev`)** sebagai background daemon setelah perubahan dan verifikasi selesai. Jika token habis atau user ingin mematikan/mengambil alih port `5173`, user bisa menjalankan `pnpm dev:stop` dari terminal VS Code.
3. Aturan ini hanya berlaku untuk agent — saat user ngoding sendiri, tidak wajib diikuti.
