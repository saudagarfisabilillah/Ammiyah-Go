# ’AMMIYAH GO! — Landing Page Kamus Pocket Arab Mesir – Indonesia

Landing page produk digital **’AMMIYAH GO!** (*Ngomong Mesir Jadi Lebih Mudah!*) dibangun menggunakan **React + Vite + Tailwind CSS + Lucide Icons**.

## Konfigurasi Cepat (Harga, WhatsApp & Checkout)

Buka file `src/config/siteConfig.js` untuk mengubah:
- **Nomor WhatsApp Business**: `whatsappNumber` (format internasional tanpa `+`, contoh `6281234567890`).
- **URL Checkout per Paket**: `BASIC_CHECKOUT_URL`, `PRO_CHECKOUT_URL`, `ULTIMATE_CHECKOUT_URL`. Jika dikosongkan (`""`), tombol pembelian otomatis mengarah ke WhatsApp Business dengan pesan otomatis sesuai paket yang dipilih.
- **Harga Normal & Promo**: `pricing.basic`, `pricing.pro`, `pricing.ultimate`.
- **Identitas Penerbit & Customer Service**: `publisher`.
- **Analytics ID**: `analytics.googleAnalyticsId` dan `analytics.metaPixelId`.

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Untuk build produksi siap deploy (Vercel, Netlify, Cloudflare Pages):

```bash
npm run build
```

## Pratinjau Tanpa Build (Opsional)

Jika Node.js belum terpasang di komputer Anda, Anda dapat membuka file `preview.html` langsung di browser untuk melihat tampilan dan mencoba seluruh interaksi halaman.
