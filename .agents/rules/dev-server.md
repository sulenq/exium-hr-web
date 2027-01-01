---
trigger: always_on
---

# Dev Server Lifecycle (Agent)

Aturan mutlak saat **agent** melakukan perubahan kode di repo ini:

1. **Matikan dev server terlebih dahulu** sebelum mulai mengedit kode (untuk menghindari beban HMR berulang dan membersihkan memory).
2. **Nyalakan kembali dev server** setelah perubahan dan verifikasi selesai (jika sebelumnya dev server memang sedang berjalan).
3. Aturan ini hanya berlaku untuk agent — saat user ngoding sendiri, tidak wajib diikuti.
