# SleepWell Backend API

Backend REST API untuk aplikasi **SleepWell**, dibangun menggunakan Node.js, Express.js, Sequelize ORM, dan PostgreSQL. API ini menangani autentikasi pengguna, pencatatan tidur, laporan tidur mingguan, katalog produk, serta transaksi penukaran poin.

## Struktur Project

```text
0166_API_SleepWell/
├── index.js
├── package.json
└── src/
    ├── config/
    │   └── database.js
    ├── controllers/
    │   ├── auth.controller.js
    │   ├── product.controller.js
    │   ├── redemption.controller.js
    │   ├── report.controller.js
    │   └── sleep.controller.js
    ├── middlewares/
    │   ├── auth.middleware.js
    │   ├── error.middleware.js
    │   ├── role.middleware.js
    │   └── validate.middleware.js
    ├── models/
    │   ├── index.js
    │   ├── product.model.js
    │   ├── redemption.model.js
    │   ├── sleep.model.js
    │   └── user.model.js
    ├── routes/
    │   └── v1/
    │       ├── auth.routes.js
    │       ├── index.js
    │       ├── product.routes.js
    │       ├── redemption.routes.js
    │       ├── report.routes.js
    │       └── sleep.routes.js
    ├── services/
    │   ├── auth.service.js
    │   ├── product.service.js
    │   ├── redemption.service.js
    │   ├── report.service.js
    │   └── sleep.service.js
    └── validations/
        ├── auth.validation.js
        ├── product.validation.js
        ├── redemption.validation.js
        └── sleep.validation.js
```

## Progress Mingguan (Weekly Progress)

Linimasa berikut disusun berdasarkan tanggal commit pada branch `main`. Setiap minggu mengikuti kalender penuh, yaitu Senin sampai Minggu. Waktu commit GitHub ditampilkan dalam UTC; pengelompokan tanggal mengikuti kalender Indonesia (WIB).

### 📅 Minggu 1 (15 Desember 2026)
- **Inisialisasi project dan konfigurasi database:**
  - (`d282854`): Membuat initial commit project backend.
  - (`566448b`): Mengintegrasikan Sequelize dengan konfigurasi database melalui environment variables.
  - (`26c41a1`, `638d01a`): Membuat pengumpulan model database dan fungsi koneksi database untuk memeriksa konektivitas.

- **Pembuatan model dan relasi database:**
  - (`f25f068`): Membuat model User beserta kolom dan tipe data.
  - (`f7582f0`): Membuat model Sleep Logs.
  - (`6b71d13`): Membuat model Product.
  - (`91a7fdd`): Membuat model Redemption.
  - (`20639ca`, `f4392d3`, `a2dfcbf`, `667d80f`): Menambahkan relasi antarentitas User, Sleep, Product, dan Redemption, termasuk relasi one-to-many.

- **Middleware dan validasi request:**
  - (`de12c8c`): Membuat middleware autentikasi JWT untuk melindungi endpoint.
  - (`b2a577b`): Membuat role middleware untuk membatasi akses berdasarkan role pengguna.
  - (`abea2d7`): Membuat error middleware untuk penanganan kesalahan.
  - (`f4c3acc`): Mengintegrasikan express-validator agar request divalidasi sebelum diproses.

- **Implementasi service pencatatan tidur dan laporan:**
  - (`bcaf317`, `a8b99e6`): Membuat pengambilan seluruh catatan tidur pengguna dan detail catatan berdasarkan ID.
  - (`55ba870`, `3353165`, `faca058`): Membuat operasi create, update, dan delete catatan tidur.
  - (`b786ef6`): Membuat service laporan tidur mingguan.
  - (`58afa75`): Menambahkan perhitungan durasi tidur, kategori tidur, dan poin yang diperoleh.
  - (`c455db9`): Menambahkan validasi format tanggal.

- **Implementasi service katalog produk:**
  - (`13c9aaa`, `4916b80`): Membuat pengambilan seluruh produk dan detail produk berdasarkan ID.
  - (`05c8c8e`, `b201404`, `1426456`): Membuat operasi tambah, ubah, dan hapus produk untuk admin.

- **Implementasi service transaksi redemption:**
  - (`7dc4199`): Membuat proses penukaran produk menggunakan poin pengguna.
  - (`e1f925e`): Membuat pengambilan riwayat penukaran pengguna.
  - (`b1478b9`): Membuat pengambilan seluruh transaksi.
  - (`3b0ad64`): Membuat proses pembaruan status transaksi oleh admin.

- **Implementasi controller dan endpoint API:**
  - (`a969516`, `5ef5d07`): Menambahkan proses register dan login pada controller autentikasi.
  - (`e2930f2`, `860163f`): Menambahkan endpoint POST untuk register dan login.
  - (`2f2d72e`): Menghubungkan seluruh route fitur melalui router API.
  - (`2b8aff2`): Menambahkan endpoint pengambilan data pengguna.
  - (`a88a6d2`, `158349d`, `28a3d9a`, `a4304d4`): Menambahkan endpoint detail, tambah, ubah, dan hapus produk.
  - (`8c51c65`, `3143928`, `a470ded`, `b194ae4`): Menambahkan endpoint penukaran, riwayat penukaran, daftar transaksi admin, dan pembaruan status transaksi.
  - (`abed0df`, `5aa82df`, `a2d424d`, `65ee405`): Menambahkan endpoint laporan tidur dan operasi update serta delete catatan tidur.
  - (`f176163`, `8ada107`, `31c3915`, `311e70a`, `37663b0`): Menambahkan endpoint pengambilan banyak data, detail, create, update, dan delete catatan tidur.
  - (`66ca92e`, `19a39dc`, `8cbc2d0`, `9c71244`, `9f08dd6`): Melengkapi endpoint pengambilan banyak data, detail, create, update, dan delete produk.
  - (`7a7d82e`, `a5d67d1`, `1a78233`, `e6249a2`): Melengkapi endpoint create redemption, riwayat pengguna, daftar transaksi admin, dan update status.
  - (`fb1c0bd`, `26f3d67`, `0d689da`, `bab246b`): Melengkapi proses register dan login pada service/controller autentikasi.

### 📅 Minggu 2 (21 Desember 2026 - 27 Desember 2026)
- **Pengujian dan penyempurnaan API:**
  - (`c76ec59`): Melakukan pengujian awal pada API.
  - (`efa2f2e`, `542d8da`, `bd47c04`, `fe17ebc`, `4e026f3`): Memperbaiki beberapa method, parameter, dan kesalahan implementasi agar endpoint berjalan sesuai kebutuhan.
  - (`bc379ec`, `f632ad0`): Menyempurnakan proses penghapusan dan deklarasi status code pada response API.

- **Penyempurnaan pencatatan tidur:**
  - (`bb6511e`): Menambahkan method POST dan GET untuk pembuatan serta pengambilan catatan tidur pengguna.
  - (`b4dbb7a`): Menambahkan validasi agar satu pengguna tidak dapat membuat lebih dari satu catatan tidur pada tanggal yang sama.

- **Penyempurnaan transaksi redemption dan akun admin:**
  - (`eddd367`): Menambahkan method updateStatus untuk memperbarui status transaksi penukaran.
  - (`018757d`): Menambahkan seedAdmin.js agar akun admin dapat disiapkan secara terpisah dan tidak tersedia melalui registrasi publik.

- **Penyesuaian database dan kesiapan deployment:**
  - (`37368ff`): Menambahkan konfigurasi dialect PostgreSQL agar koneksi database dapat digunakan pada lingkungan deployment Vercel.
  - (`4e026f3`): Memperbaiki kesalahan kecil untuk mendukung proses deployment.
  - (`f5b148c`): Menambahkan pemanggilan app.listen agar server dapat dijalankan dan menerima koneksi pada lingkungan yang sesuai.

- **Endpoint profil pengguna:**
  - (`d26d373`): Menambahkan proses pengambilan data profil pengguna yang sedang login melalui endpoint getMe.
  - (`02b431b`): Mendaftarkan endpoint getMe pada route autentikasi.
  - (`721801b`): Mendeklarasikan endpoint getMe pada controller agar data profil pengguna dapat diakses melalui API.


### 📅 Minggu 3 (28 Desember 2026 - 3 Januari 2027)
*Progress dicatat sampai 29 Desember 2026.*

- **Penyempurnaan autentikasi dan pengelolaan sesi:**
  - (`633e7dd`): Menambahkan konfigurasi/penyiapan akun admin agar admin dapat melakukan login tanpa membuka registrasi admin melalui endpoint publik.
  - (`9ef8236`): Mengimplementasikan Access Token dan Refresh Token, termasuk pembuatan Refresh Token acak, penyimpanan hash token pada tabel `refresh_tokens`, masa berlaku, serta mekanisme rotasi dan validasi token.
  - (`9ef8236`): Menambahkan model `RefreshToken`, relasi dengan User, endpoint `POST /refresh`, dan proses penerbitan token baru.
  - (`4e59b28`): Menambahkan service, controller, dan endpoint `POST /logout` untuk mencabut Refresh Token aktif milik pengguna.
  - (`abc6bc2`): Melakukan penyesuaian kecil pada response endpoint profil pengguna (`GET /me`).

- **Dokumentasi API menggunakan Swagger/OpenAPI:**
  - (`4d72adf`): Menambahkan spesifikasi OpenAPI 3.0.3 melalui konfigurasi Swagger, mencakup dokumentasi endpoint dan skema request/response.
  - (`2d6dc02`): Menambahkan dependency Swagger untuk penyusunan dokumentasi API.
  - (`5092e7c`): Mengintegrasikan Swagger UI ke aplikasi backend agar dokumentasi API dapat diakses melalui antarmuka interaktif.
  - (`193274f`): Mengatur server produksi Vercel sebagai server default pada dokumentasi Swagger.
  - (`0b638bb`): Menyinkronkan dependency Swagger agar integrasi UI berjalan konsisten.

- **Penyempurnaan endpoint dan stabilisasi:**
  - (`4e59b28`): Melindungi endpoint logout menggunakan middleware autentikasi JWT.
  - (`abc6bc2`): Memperbaiki kesalahan kecil pada implementasi controller.

