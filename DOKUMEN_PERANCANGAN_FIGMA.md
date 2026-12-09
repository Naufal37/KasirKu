# DOKUMEN PERANCANGAN APLIKASI — KASIRKU

> Catatan: dokumen ini dibuat untuk tugas **Perancangan Aplikasi Menggunakan Figma**.
> File `supabase/schema.sql` dan pembahasan ERD/DFD sebelumnya **tidak wajib** untuk tugas ini dan bisa diabaikan.

---

## 1. Penjelasan Masalah

Di kedai kopi/cafe kecil, pencatatan transaksi masih sering dilakukan secara manual menggunakan buku tulis atau catatan di WhatsApp. Kondisi yang ditemukan:

1. Kasir sering salah menghitung **kembalian** karena harus menghitung manual di saat antrean ramai.
2. Stok minuman dan makanan baru disadari habis **setelah** pelanggan memesan, karena tidak ada pemantauan stok harian.
3. Pemilik toko baru mengetahui total omzet **akhir hari** setelah menghitung struk satu per satu, sehingga sulit mengambil keputusan cepat.
4. Riwayat transaksi tersebar di kertas/WhatsApp sehingga sulit dicari saat ada komplain atau perlu laporan.
5. Calon kasir baru butuh waktu lama untuk memahami alur transaksi karena tidak ada panduan visual yang konsisten.

Dampaknya: antrean lebih panjang, selisih kas, stok kosong mendadak, dan laporan keuangan terlambat.

> Silakan sesuaikan kalimat di atas dengan **hasil identifikasi masalah kalian sebelumnya** agar benar-benar berasal dari data lapangan, bukan karangan.

### Pemetaan Masalah → Solusi Fitur

| Masalah | Fitur dalam aplikasi | Layar terkait |
|---|---|---|
| Salah hitung kembalian | Kalkulasi kembalian otomatis | 08_Pembayaran |
| Stok telat dicek | Alert stok menipis + stok real-time | 04_Dashboard, 05_Katalog, 12_ManajemenProduk |
| Omzet dihitung manual | Dashboard & laporan otomatis | 04_Dashboard, 11_Laporan |
| Riwayat sulit dicari | Riwayat transaksi + pencarian | 10_RiwayatTransaksi |
| Alur belum seragam | Alur baku + navigasi konsisten | Seluruh layar |

---

## 2. Ide dan Solusi Aplikasi

Solusinya adalah merancang **aplikasi kasir digital berbasis smartphone** yang dipakai langsung di meja kasir. Aplikasi ini menyatukan empat kebutuhan sekaligus: **mencatat transaksi, menghitung pembayaran, memantau stok, dan menampilkan laporan** dalam satu alur yang pendek dan konsisten.

Prinsip desain yang dipakai:

- **Efisiensi**: transaksi selesai maksimal 4 ketukan utama (pilih produk → keranjang → bayar → struk).
- **Jelas**: setiap tombol punya label/tujuan, tidak ada tombol mati.
- **Konsisten**: satu warna, satu font, satu gaya ikon, satu pola komponen di semua layar.
- **Role-aware**: kasir fokus pada transaksi; pemilik/admin fokus pada stok dan laporan.

Aplikasi ini **bukan sekadar meniru aplikasi kasir yang sudah ada**. Desainnya berangkat dari masalah kedai kopi di atas, lalu setiap layar punya alasan keberadaan yang bisa dijelaskan.

---

## 3. Nama dan Tujuan Aplikasi

**Nama:** KasirKu

**Tujuan:**
> Membantu kasir kedai kopi mencatat transaksi dengan cepat dan akurat, membantu pemilik toko memantau stok serta omzet secara real-time, dan menyediakan bukti transaksi digital yang mudah dibagikan kepada pelanggan.

---

## 4. Target Pengguna

| Kategori | Pengguna | Kebutuhan utama | Peran dalam desain |
|---|---|---|---|
| **Utama** | Kasir kedai (usia 18–35 tahun, pengguna smartphone Android) | Transaksi cepat, hitung kembalian otomatis, tidak perlu hafal harga | Pengguna paling sering; alur transaksi dibuat paling pendek untuk mereka |
| **Sekunder** | Pemilik toko / admin | Lihat omzet, stok menipis, laporan harian, kelola produk | Mendapat menu Dashboard, Laporan, Riwayat, Manajemen Produk, Pengaturan |
| **Pendukung** | Pelanggan | Menerima bukti pembayaran | Tidak login; menerima struk digital lewat layar Struk |

Catatan desain: pada layar **Login** disediakan dua tombol demo: **Masuk sebagai Kasir** dan **Masuk sebagai Admin**. Menu khusus admin disembunyikan saat masuk sebagai kasir agar tidak membingungkan.

---

## 5. Daftar Fitur Utama (8 fitur — minimal 5)

1. **Login & Pembagian Peran** — masuk sebagai kasir atau admin; hak akses menyesuaikan.
2. **Katalog Produk** — daftar produk dengan gambar, kategori, harga, dan stok; ada pencarian & filter kategori.
3. **Detail Produk** — informasi lengkap (SKU, deskripsi, stok) dan tombol tambah ke keranjang.
4. **Keranjang & Quantity Stepper** — atur jumlah produk, hapus item, lihat ringkasan harga.
5. **Pembayaran & Kembalian Otomatis** — pilih Tunai/QRIS/Transfer, input uang diterima, kembalian dihitung langsung.
6. **Struk Digital** — bukti transaksi berhasil dengan rincian item, total, dan uang kembalian; bisa dibagikan.
7. **Pantau Stok & Alert** — kartu "Stok menipis" di dashboard dan penanda merah pada produk dengan stok ≤ 5.
8. **Laporan & Riwayat Transaksi** — grafik penjualan, statistik omzet, dan daftar transaksi yang bisa dicari.

---

## 6. Design System (Panduan Konsistensi)

### Warna
| Nama | Hex | Pemakaian |
|---|---|---|
| Ivory (background) | `#F7F6F2` | Latar halaman |
| Ink (teks utama) | `#252B27` | Judul, angka, teks utama |
| Green (primary) | `#397354` | Tombol utama, aksen, aktif |
| Green dark | `#2E6246` | Hover tombol utama |
| Sage | `#DCE8DF` | Latar ikon/stat |
| Amber | `#D99A43` | Peringatan sedang |
| Red | `#C65D55` | Stok menipis, bahaya |
| White | `#FFFFFF` | Kartu, panel, input |

### Tipografi
- **Font:** DM Sans (Regular 400, Medium 500, Semibold 600, Bold 700)
- **H1 halaman:** 20–24 px, Bold
- **Judul kartu:** 14–15 px, Semibold
- **Teks isi:** 12–13 px, Regular
- **Label/keterangan:** 9–11 px, Medium
- **Angka uang:** tabular numerals, SemiBold

### Ikon
- Gaya **outline**, stroke `1.8 px`, grid `24×24`, ujung bulat (`round cap/join`)
- Satu set ikon yang sama dipakai di semua layar: grid, sale, box, chart, settings, search, bell, cart, plus, minus, trash, chevron, logout, check, printer, wallet, bank, qr, dll.

### Radius & Spacing
- Radius kartu/tombol: `8–12 px`
- Spacing skala 8 pt: `8, 12, 16, 20, 24, 32 px`
- Padding layar: `16–20 px`
- Border halus: `1 px #E6E5DE`

### Ukuran Frame
- **360 × 800 px (Android)** — disarankan karena target pengguna kasir Indonesia mayoritas Android.
- Alternatif: 390 × 844 px (iPhone 14/15).
- **Semua frame wajib ukuran sama.**

---

## 7. Daftar Layar (12 screen, semua punya fungsi)

| No | Nama Frame | Fungsi utama | Elemen penting |
|---|---|---|---|
| 01 | `01_Splash` | Branding + transisi otomatis ke login | Logo KasirKu, tagline, loading dots |
| 02 | `02_Login` | Autentikasi & pilih peran demo | Input email/username, password, tombol Masuk, Daftar, **Masuk sebagai Kasir**, **Masuk sebagai Admin** |
| 03 | `03_Register` | Pendaftaran akun toko baru | Nama, email, username, password, konfirmasi |
| 04 | `04_Dashboard` | Ringkasan bisnis hari ini | 4 stat card, grafik batang, aksi cepat, transaksi terbaru, kartu stok menipis |
| 05 | `05_Katalog` | Memilih produk untuk transaksi | Search bar, filter kategori, grid product card, icon keranjang |
| 06 | `06_DetailProduk` | Melihat detail & menambah produk | Gambar besar, SKU, harga, stok, deskripsi, tombol tambah ke keranjang |
| 07 | `07_Keranjang` | Mengatur pesanan sebelum bayar | Daftar item, stepper +/-, hapus item, ringkasan subtotal & total |
| 08 | `08_Pembayaran` | Menentukan metode & menghitung kembalian | 3 metode bayar, input uang diterima, quick cash, kembalian otomatis |
| 09 | `09_Struk` | Bukti transaksi berhasil | Status sukses, rincian item, total, kembalian, tombol cetak/bagikan |
| 10 | `10_RiwayatTransaksi` | Mencari & melihat transaksi lama | Search, filter tanggal, list transaksi, status |
| 11 | `11_Laporan` | Analisis penjualan owner | Grafik tren, 3 stat card, ringkasan pendapatan, ekspor |
| 12 | `12_ManajemenProduk` | Mengelola data produk (admin) | Form tambah/edit produk, stok, harga, status aktif |
| 13 | `13_PengaturanToko` | Identitas toko & keluar akun | Logo toko, nama, alamat, telepon, NPWP, tombol Keluar |

> 13 layar > minimal 10. Semua layar berisi konten dan fungsi nyata, bukan hanya beda judul.

---

## 8. Peta Navigasi / Alur Prototype

```mermaid
flowchart TD
    S[01 Splash] -->|delay 1.6 detik / tap| L[02 Login]
    L -->|Masuk sebagai Kasir / Masuk| D[04 Dashboard]
    L -->|Daftar| R[03 Register]
    R -->|Buat akun| L

    D -->|Transaksi baru / nav Transaksi| K[05 Katalog]
    K -->|tap card produk| DP[06 Detail Produk]
    DP -->|Tambahkan ke keranjang| C[07 Keranjang]
    K -->|icon keranjang| C
    C -->|Lanjut ke pembayaran| P[08 Pembayaran]
    P -->|Bayar| ST[09 Struk]
    ST -->|Kembali ke dashboard| D

    D -->|Lihat semua / nav Laporan| REP[11 Laporan]
    REP -->|tap baris transaksi| HIST[10 Riwayat Transaksi]
    HIST -->|kembali| REP

    D -->|Aksi cepat: Kelola produk| MP[12 Manajemen Produk]
    D -->|nav Pengaturan| SET[13 Pengaturan Toko]
    MP -->|Simpan| MP
    SET -->|Keluar| L

    D -.->|kasir: menu admin disembunyikan| K
```

**Bottom navigation (kasir):** Dashboard, Transaksi, Katalog, Keranjang.
**Sidebar/menu (admin):** Dashboard, Transaksi, Produk, Laporan, Pengaturan, Keluar.

---

## 9. Setiap Tombol Punya Fungsi (wajib dicek di prototype)

| Tombol / elemen | Tujuan di prototype |
|---|---|
| Logo di Splash | Tap → langsung ke Login |
| Masuk / Masuk sebagai Kasir / Admin | Navigate ke Dashboard |
| Daftar sekarang | Navigate ke Register |
| Lupa password? | Overlay "Tautan reset dikirim" (jangan dibiarkan mati) |
| Transaksi baru | Navigate ke Katalog |
| Kartu stat "Stok menipis" | Navigate ke Manajemen Produk / filter stok rendah |
| Search produk | Mengetik → hasil filter (bisa pakai overlay hasil) |
| Filter kategori | Tap kategori → grid produk berubah |
| Card produk | Navigate ke Detail Produk |
| Tambahkan ke keranjang | Navigate ke Keranjang + badge bertambah |
| Stepper + / − | Angka quantity berubah |
| Tombol hapus (trash) | Overlay konfirmasi → item hilang |
| Lanjut ke pembayaran | Navigate ke Pembayaran |
| Pilih metode bayar | Metode aktif berubah, panel kembalian/QRIS berubah |
| Quick cash 50rb/100rb | Mengisi field uang diterima |
| Bayar | Navigate ke Struk |
| Cetak / Bagikan struk | Overlay "Struk dikirim / disimpan" |
| Kembali ke dashboard | Navigate ke Dashboard |
| Lihat semua transaksi | Navigate ke Riwayat Transaksi |
| Ekspor laporan | Overlay "Laporan diekspor" |
| Simpan perubahan | Overlay toast "Perubahan tersimpan" |
| Batalkan | Kembali ke layar sebelumnya |
| Bottom nav / sidebar | Navigate ke halaman sesuai menu |
| Icon notifikasi | Buka overlay daftar notifikasi (atau hapus dari desain kalau tidak dipakai) |

> **Perhatikan:** di kode React lama ada tombol notifikasi dan "Cetak struk" yang belum punya `onClick`. Di Figma, tombol seperti ini **harus** diberi interaksi overlay/navigasi supaya tidak melanggar ketentuan nomor 11.

---

## 10. Auto Layout, Components, dan Variant

### Komponen yang dibuat sebagai Component
| Komponen | Variant / Property |
|---|---|
| `Button` | `variant = primary / secondary / ghost / danger`; `state = default / hover / disabled`; `size = sm / md`; `icon = on/off` |
| `IconButton` | `icon = menu/bell/cart/close`; `state = default/hover` |
| `ProductCard` | `size = grid / compact`; `lowStock = true/false` |
| `StatCard` | `tone = green / sage / amber / red` |
| `QtyStepper` | `value = angka`; `size = small / large` |
| `Badge` | `type = success / warning` |
| `TextField` | `state = default / focus / error`; `withLabel = true/false` |
| `TopBar` | `title`, `subtitle`, `cartBadge = 0 / >0` |
| `BottomNav` | `active = dashboard/transaksi/katalog/keranjang` |
| `ReceiptRow` | `name`, `qty`, `price` |
| `Toast / Overlay` | `type = sukses / info / konfirmasi` |

### Auto Layout
- Setiap frame utama: **Vertical Auto Layout**, `Hug` tinggi, `Fill` lebar.
- Header & baris kartu: **Horizontal Auto Layout**, `space between`.
- Grid produk: **Wrap / Grid layout** dengan `column gap 14`, `row gap 14`.
- Gunakan `padding 16–20`, `-item spacing 8/12/16`.
- Terapkan **constraints** untuk elemen yang melekat (bottom nav, sticky header).

---

## 11. Langkah Membuat Prototype di Figma

1. Pilih frame `01_Splash` → buka tab **Prototype** (panel kanan).
2. Drag titik panah dari frame Splash ke `02_Login` → atur:
   - `On tap → Navigate To 02_Login` **dan/atau**
   - `After delay → 1.6s → Navigate To 02_Login`.
3. Ulangi untuk semua tombol sesuai tabel di bagian 9.
4. Untuk menu sidebar:
   - Tombol ☰ → `On tap → Open overlay Sidebar Menu`.
   - Backdrop → `On tap → Close overlay`.
5. Untuk bottom nav → `On tap → Navigate To` masing-masing frame.
6. Atur transisi: `Smart Animate` dengan durasi `300 ms`, ease `Ease In and Out`.
7. Klik **Presentation / Play** ▶ dari Splash, lalu uji semua alur berikut:
   - Kasir: Splash → Login → Dashboard → Katalog → Detail → Keranjang → Pembayaran → Struk → Dashboard
   - Admin: Login sebagai Admin → Dashboard → Laporan → Riwayat → Manajemen Produk → Pengaturan → Keluar
8. Pastikan tidak ada tombol yang tidak merespons.

---

## 12. Checklist Hasil Akhir yang Dikumpulkan

| No | Kebutuhan tugas | Status / catatan |
|---|---|---|
| 1 | Penjelasan masalah | Bagian 1 (sesuaikan dengan data kalian) |
| 2 | Ide & solusi | Bagian 2 |
| 3 | Nama & tujuan aplikasi | Bagian 3 |
| 4 | Target pengguna | Bagian 4 |
| 5 | Minimal 5 fitur | Bagian 5 (8 fitur) |
| 6 | Minimal 10 halaman | Bagian 7 (13 frame) |
| 7 | Prototype bisa dijalankan | Bagian 8 & 11 |
| 8 | Link Figma | Share → **Anyone with the link → Can view** → copy link |
| 9 | Screenshot hasil rancangan | Export tiap frame sebagai PNG 2×: `01_splash.png` … `13_pengaturan.png` |

### Cara ambil screenshot rapi
- Klik frame → kanan atas **Export** → pilih `2x` PNG → Export.
- Atau saat Play mode, gunakan screenshot sesuai kebutuhan guru.
- Saran: kumpulkan 6–8 screenshot terbaik (Splash, Login, Dashboard, Katalog, Keranjang, Pembayaran, Struk, Laporan).

### Cara bagikan link
- Klik **Share** di kanan atas file Figma.
- Permission: **Anyone with the link** → **Can view**.
- Copy link, tempel di laporan.

---

## Catatan Penting

- **Jangan mengumpulkan folder proyek React / file SQL** untuk tugas ini. Yang dikumpulkan adalah **dokumen tertulis + file Figma + link + screenshot**.
- Kode React yang sudah ada boleh tetap disimpan sebagai referensi pribadi, tapi bukan hasil akhir tugas.
- Kalau dosen meminta ERD/DFD juga, baru gunakan ERD/DFD yang sudah dibahas sebelumnya sebagai lampiran tambahan.
