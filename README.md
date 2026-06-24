# OrangeHRM Automation Testing (Playwright + TypeScript)

End-to-end automation testing framework untuk aplikasi OrangeHRM, dibangun menggunakan **Playwright** dan **TypeScript**.

## Struktur Direktori Proyek

- `/pages`: Berisi class representasi halaman (`LoginPage.ts`, `EmployeePage.ts`) yang membungkus locators dan business logic.
- `/tests`: Kumpulan test suites berurutan dengan pendekatan E2E User Journey (`01-login.spec.ts`, `02-employee.spec.ts`).
- `playwright.config.ts`: Konfigurasi environment, browser, timeout, dan reporting.

## Panduan Eksekusi Testing

1. Install dependencies: `npm install`
2. Download browser binaries: `npx playwright install`
3. Run E2E tests: `npx playwright test --headed`
4. Lihat laporan HTML: `npx playwright show-report`

---

**Catatan Lingkungan Eksekusi (Environment Note):**
Target environment (`https://opensource-demo.orangehrmlive.com`) adalah public demo server yang diakses oleh banyak user secara global. Dalam eksekusi masif, server ini sering mengalami rate limiting atau bottleneck, yang secara acak dapat memicu `TimeoutError` atau `ERR_ABORTED`.