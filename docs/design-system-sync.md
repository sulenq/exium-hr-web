# Panduan Copy-Paste & Sinkronisasi Design System

Daftar folder dan file yang termasuk domain **Design System / template** (`exium-design-system`) agar proses copy-paste manual antar repo (ketika AI tidak bisa menulis langsung ke repo lain) tetap cepat, aman, dan tidak menimpa kode domain aplikasi.

---

## 1. Struktur Terjemahan (Paraglide Multi-Source)

`project.inlang/settings.json` menggunakan `pathPattern` berbentuk array sehingga dua sumber JSON otomatis digabung saat `pnpm run i18n:compile`:

```text
translations/
├── ds/
│   ├── id.json   ← Domain Design System (copy-paste 1:1 antar repo)
│   └── en.json   ← Domain Design System (copy-paste 1:1 antar repo)
└── app/
    ├── id.json   ← Domain aplikasi (HR, ESS, dll. — JANGAN ditimpa)
    └── en.json   ← Domain aplikasi (HR, ESS, dll. — JANGAN ditimpa)
```

- **Override aman:** jika ada key yang sama di `translations/app/`, nilainya otomatis menimpa `translations/ds/` (urutan terakhir di array menang).
- **Caller tetap 1:** semua komponen tetap memakai `t` dari `@/shared/libs/i18n` dengan 1 runtime dan 1 `setLocale`.

---

## 2. Folder & File Domain DS (Aman Copy-Paste 1:1)

### A. Utama

- `src/design-system/` — seluruh komponen UI, Chakra theme/recipes, stores, hooks, dan utils desain.
  - **Pengecualian:** `src/design-system/constants/_meta.ts` (berisi branding spesifik produk seperti `title: "Karya by Exium"` dan `link`). Jangan ditimpa jika app sudah punya branding sendiri.
- `translations/ds/` — seluruh string UI bawaan Design System (`id.json`, `en.json`).
- `project.inlang/settings.json` — konfigurasi `pathPattern` array Paraglide (pastikan `locales` dan `baseLocale` sesuai).

### B. Utilitas & Tipe `src/shared/` yang Diimpor `src/design-system/`

Berdasarkan scan import aktual dari `src/design-system/` ke `@/shared/`:

| Kelompok                                    | Path                                                                                                                                                                                                                            |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Constants**                               | `src/shared/constants/styles.ts`, `src/shared/constants/paths.ts`                                                                                                                                                               |
| **Hooks**                                   | `src/shared/hooks/use-device-capability.ts`, `src/shared/hooks/use-first-mount-effect.ts`, `src/shared/hooks/use-object-url.ts`                                                                                                 |
| **i18n Core**                               | `src/shared/libs/i18n/index.ts`, `src/shared/libs/i18n/locale-provider.tsx`, `src/shared/libs/i18n/translation.type.ts`                                                                                                         |
| **Types**                                   | `src/shared/types/nav.type.ts`, `src/shared/types/common-response.type.ts`, `src/shared/types/recent-nav.type.ts`, `src/shared/types/device-capability.type.ts`                                                                 |
| **Utils — Client & DOM**                    | `src/shared/utils/client/device-capability.utils.ts`, `src/shared/utils/client/navigation.ts`, `src/shared/utils/dom/dispatch-native-input-event.ts`, `src/shared/utils/dom/text-truncation.utils.ts`                           |
| **Utils — Data & React**                    | `src/shared/utils/data/array.ts`, `src/shared/utils/data/file.ts`, `src/shared/utils/react/merge-refs.ts`                                                                                                                       |
| **Utils — Formatter & Unit**                | `src/shared/utils/formatter/byte.formatter.ts`, `src/shared/utils/formatter/date.formatter.ts`, `src/shared/utils/formatter/number.formatter.ts`, `src/shared/utils/unit/convert-unit.ts`, `src/shared/utils/unit/unit-i18n.ts` |
| **Utils — Navigation, Style, URL, Session** | `src/shared/utils/navigation/recent-nav.utils.ts`, `src/shared/utils/style/color.ts` (+ `color.test.ts`), `src/shared/utils/url/url.utils.ts`, `src/shared/utils/user/user-session.utils.ts`                                    |

### C. Aset Statis Netral (Opsional)

- `public/assets/images/base_map_styles/` — thumbnail basemap MapLibre.
- `public/assets/images/signin-cover.jpg` — cover sign-in statis netral.

---

## 3. Catatan Coupling yang Perlu Diwaspadai

Saat ini `src/design-system/` masih memiliki beberapa import keluar ke domain app (hindari menimpa file app secara buta):

- **`@/features/auth/`** (dipakai shell `common-app-shell-2.tsx`):
  - `src/features/auth/components/ui/user-profile-menu.tsx`
  - `src/features/auth/hooks/use-auth-session.ts`
  - `src/features/auth/types/user-profile-menu.type.ts`
- **`@/shared/constants/`** (fallback nav di shell):
  - `app.navs.ts`, `app.nav-groups.ts`, `ess.navs.ts`, `ess.nav-groups.ts`, `src/shared/types/app-navs.type.ts`

---

## 4. Folder Milik Aplikasi (JANGAN Ditimpa Saat Sync DS)

- `translations/app/` — terjemahan domain app (`hr.*`, `ess.*`, dll.).
- `src/features/` — seluruh fitur produk (HR, ESS, auth kustom, dll.).
- `src/routes/` — routing & halaman produk.
- `src/shared/constants/hr.*.ts`, `src/shared/constants/ess.*.ts`, `src/shared/constants/dummy-data/`
- `src/shared/utils/navigation/nav-flag.utils.ts` — logic flag `P1`/`P2` khusus app.
- `src/design-system/constants/_meta.ts` — metadata/branding produk.
- `.env` — konfigurasi environment lokal.

---

## 5. Checklist Verifikasi Setelah Copy-Paste

```bash
pnpm run i18n:compile
pnpm run routes       # hanya jika menyentuh src/routes/
pnpm run verify       # format:check && lint && typecheck && test
```
