# KasirKu

**Aplikasi kasir (POS) untuk kedai kopi dan UMKM** — mencatat transaksi, menghitung kembalian otomatis, memantau stok, dan menampilkan laporan penjualan dalam satu alur yang singkat.

<p>
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-schema%20siap-3ECF8E?logo=supabase&logoColor=white">
</p>

---

## Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Fitur](#fitur)
- [Alur Aplikasi](#alur-aplikasi)
- [Teknologi](#teknologi)
- [Menjalankan Proyek](#menjalankan-proyek)
- [Struktur Proyek](#struktur-proyek)
- [Skema Database](#skema-database-opsional)
- [Design System](#design-system)
- [Status Pengembangan](#status-pengembangan)
- [Dokumen Perancangan](#dokumen-perancangan)

---

## Tentang Proyek

Di kedai kopi kecil, transaksi masih sering dicatat manual di buku atau chat WhatsApp. Akibatnya kasir salah menghitung kembalian saat antrean ramai, stok baru ketahuan habis setelah pelanggan memesan, dan pemilik toko baru tahu omzet di akhir hari.

**KasirKu** menjawab masalah itu dengan satu alur pendek: *pilih produk → keranjang → bayar → struk*. Setiap layar punya fungsi nyata, dan antarmuka dibuat konsisten agar kasir baru bisa langsung memakainya.

> Proyek ini awalnya dirancang sebagai prototipe Figma, lalu diimplementasikan menjadi aplikasi web yang bisa dijalankan langsung di browser.

## Fitur

| Fitur | Keterangan |
|---|---|
| 🛒 **Katalog produk** | Daftar produk dengan gambar, kategori, harga, dan stok. Ada pencarian dan filter kategori. |
| 📄 **Detail produk** | SKU, deskripsi, harga, sisa stok, dan tombol tambah ke keranjang. |
| 🧾 **Keranjang** | Atur jumlah dengan stepper `+`/`−`, hapus item, lihat ringkasan subtotal dan total. |
| 💵 **Pembayaran & kembalian otomatis** | Metode Tunai / QRIS / Transfer, tombol uang cepat (50rb, 100rb), kembalian dihitung langsung. |
| ✅ **Struk digital** | Bukti transaksi berisi rincian item, total, uang diterima, dan kembalian. |
| 📊 **Dashboard** | Ringkasan omzet hari ini, jumlah transaksi, grafik penjualan, dan kartu **stok menipis**. |
| 📈 **Laporan penjualan** | Tren pendapatan, statistik periode, produk terlaris, dan riwayat transaksi. |
| ⚙️ **Pengaturan toko** | Identitas toko (nama, alamat, telepon, NPWP) yang muncul di struk dan laporan. |
| 🔐 **Login & daftar** | Halaman masuk dan pendaftaran akun toko. |
| 📱 **Responsif** | Sidebar di layar lebar, bottom navigation di layar ponsel. |

## Alur Aplikasi

```mermaid
flowchart LR
    A[Splash] --> B[Login]
    B --> C[Dashboard]
    B --> R[Register] --> B
    C --> D[Katalog / Transaksi]
    D --> E[Detail Produk]
    E --> F[Keranjang]
    D --> F
    F --> G[Pembayaran]
    G --> H[Struk]
    H --> C
    C --> I[Laporan]
    C --> J[Pengaturan]
```

Layar yang sudah ada: `Splash` · `Login` · `Register` · `Dashboard` · `Transaksi/Katalog` · `Detail Produk` · `Keranjang` · `Pembayaran` · `Struk` · `Laporan` · `Pengaturan`.

## Teknologi

- **[React 19](https://react.dev/)** — komponen fungsional + hooks, tanpa state library tambahan
- **[Vite 8](https://vite.dev/)** — dev server & build
- **[TypeScript 5.7](https://www.typescriptlang.org/)** — tipe untuk data produk, layar, dan ikon
- **[Tailwind CSS 4](https://tailwindcss.com/)** — utility class + CSS variables untuk design token
- **Ikon SVG kustom** — satu set ikon outline 24×24 dengan stroke 1.8 px
- **[Supabase](https://supabase.com/)** — skema database PostgreSQL (opsional, lihat [Skema Database](#skema-database-opsional))

## Menjalankan Proyek

**Prasyarat:** Node.js 22+ dan pnpm (disarankan) atau npm.

```bash
# 1. clone repo
git clone https://github.com/Naufal37/KasirKu.git
cd KasirKu

# 2. install dependency
pnpm install
# atau: npm install

# 3. jalankan dev server
pnpm dev
# atau: npm run dev
```

Buka `http://localhost:5173` di browser. Halaman splash akan otomatis berpindah ke halaman login setelah 1,6 detik.

**Build produksi:**

```bash
pnpm build      # hasil ada di folder dist/
pnpm preview    # cek hasil build secara lokal
```

**Format kode:**

```bash
pnpm format
```

## Struktur Proyek

```
KasirKu/
├── src/
│   ├── App.tsx              # seluruh layar + logika transaksi & navigasi
│   ├── main.tsx             # entrypoint React
│   ├── index.css            # design token, style komponen, import Tailwind
│   └── assets/              # gambar produk (sprite sheet)
├── public/                  # aset statis
├── supabase/
│   └── schema.sql           # tabel, trigger stok, dan RLS policy
├── DOKUMEN_PERANCANGAN_FIGMA.md  # dokumen perancangan & panduan prototipe
├── index.html
└── vite.config.ts
```

Seluruh UI saat ini berada di `src/App.tsx`: setiap layar adalah komponen kecil (`Dashboard`, `Transactions`, `Cart`, `Payment`, `Receipt`, `Reports`, `SettingsPage`) yang dirender oleh `App` berdasarkan state `screen`.

## Skema Database (opsional)

Folder `supabase/schema.sql` berisi skema PostgreSQL yang siap dijalankan di **Supabase → SQL Editor**. Isinya:

- `profiles` — data user yang terhubung ke `auth.users`, dengan peran `admin` / `kasir`
- `outlets`, `categories`, `products` — data toko dan produk
- `transactions`, `transaction_items`, `payments` — transaksi dan detail pembayaran
- `stock_movements` — riwayat mutasi stok
- **Trigger** yang otomatis mengurangi stok saat item terjual, menghitung ulang total transaksi, dan mencatat mutasi stok
- **Row Level Security** per tabel agar kasir hanya bisa membaca data yang diizinkan

Aplikasi web saat ini masih memakai data contoh di sisi klien, jadi skema ini bersifat persiapan untuk tahap integrasi backend.

## Design System

| Token | Nilai | Pemakaian |
|---|---|---|
| Ivory | `#F7F6F2` | Latar halaman |
| Ink | `#252B27` | Teks utama |
| Green | `#397354` | Warna utama, tombol, aksen aktif |
| Sage | `#DCE8DF` | Latar ikon & statistik |
| Amber | `#D99A43` | Peringatan sedang |
| Red | `#C65D55` | Stok menipis / bahaya |
| Border | `#E6E5DE` | Garis pemisah halus |

- **Font:** DM Sans (400/500/600/700) via Google Fonts
- **Ikon:** outline, stroke 1.8 px, grid 24×24, ujung membulat
- **Radius:** 8–12 px · **Spacing:** skala 8 pt · **Padding layar:** 16–20 px
- **Target frame desain:** 360 × 800 px (Android)

## Status Pengembangan

- [x] 11 layar utama dapat dijelajahi tanpa tombol mati
- [x] Alur transaksi lengkap sampai struk
- [x] Responsif desktop & mobile
- [ ] Integrasi autentikasi Supabase
- [ ] Data produk & transaksi dari database (saat ini statis)
- [ ] Manajemen produk (CRUD) di UI
- [ ] Ekspor laporan ke PDF/Excel
- [ ] Cetak struk ke printer thermal

## Dokumen Perancangan

Latar belakang masalah, target pengguna, daftar fitur, panduan design system, sampai langkah pembuatan prototype Figma tersedia di [DOKUMEN_PERANCANGAN_FIGMA.md](DOKUMEN_PERANCANGAN_FIGMA.md).

---

Dibuat dengan ❤️ untuk UMKM Indonesia.
