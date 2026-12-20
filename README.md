# Kebun Kecilku

Mini Project 3 Back End BNCC TPM 38

Nama: Christian Andries
Kelas: BE-3

## Tema

Project ini merupakan lanjutan dari Mini Project 1 dan 2, yaitu aplikasi pencatat koleksi tanaman pot. Sejak Mini Project 2 datanya memang sudah tersimpan di database lewat REST API. Tapi siapa saja masih bisa menambah dan mengubah tanaman milik orang lain, bahkan menghapusnya.

Karena itu di Mini Project 3 aplikasinya saya amankan. Sebelum bisa mencatat tanaman, setiap pengguna sekarang wajib daftar lalu login dulu. Tiap tanaman juga punya pemilik dan bisa diberi foto, sedangkan pengguna yang baru registrasi otomatis di kirimi email selamat datang.

## Fitur Baru

- Ada model `User` yang berelasi one to many dengan `Tanaman`, jadi satu user bisa memiliki banyak tanaman.
- Register dan login. Password di simpan dalam bentuk hash memakai bcrypt, sementara login mengembalikan token JWT.
- Middleware JWT membaca header `Authorization: Bearer <token>`. Masing masing kondisi token (tidak ada, formatnya salah, tidak valid, atau sudah kedaluwarsa) dibalas 401 dengan pesan yang tidak sama.
- Yang boleh mengubah atau menghapus tanaman hanya pemiliknya (ownership). User lain akan mendapat 403 Forbidden.
- Route login dan register diberi rate limit supaya tidak bisa dicoba berulang ulang (brute force).
- Foto tanaman bisa diupload dengan Multer, khusus format JPG, PNG, atau WEBP dan ukurannya maksimal 2 MB. File disimpan di folder `uploads/`, path-nya dicatat di database.
- Soal pembersihan file. Kalau foto diganti, foto lama langsung dihapus. Foto yang baru diupload juga ikut dihapus apabila data gagal disimpan ke database, begitu juga saat tanamannya dihapus.
- Email selamat datang dikirim lewat Nodemailer dan Mailtrap Sandbox. Seandainya pengiriman email gagal registrasi tetap berhasil, server pun tidak crash.

## Endpoint

Base URL: `http://localhost:3000/api`

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| POST | `/auth/register` | Publik | Daftar akun baru |
| POST | `/auth/login` | Publik | Login, mendapat token |
| GET | `/auth/profil` | Login | Lihat profil sendiri |
| GET | `/jenis` | Publik | Ambil semua jenis beserta tanamannya |
| GET | `/jenis/:id` | Publik | Ambil detail satu jenis |
| POST | `/jenis` | Login | Tambah jenis baru |
| PUT | `/jenis/:id` | Login | Ubah jenis |
| DELETE | `/jenis/:id` | Login | Hapus jenis (tidak bisa kalau masih dipakai tanaman) |
| GET | `/tanaman` | Publik | Ambil semua tanaman beserta jenis dan pemiliknya |
| GET | `/tanaman/:id` | Publik | Ambil detail satu tanaman |
| POST | `/tanaman` | Login | Tambah tanaman, bisa sekaligus upload foto |
| PUT | `/tanaman/:id` | Pemilik | Ubah tanaman, bisa sekaligus ganti foto |
| DELETE | `/tanaman/:id` | Pemilik | Hapus tanaman beserta fotonya |

Setiap foto yang sudah terupload dapat dibuka melalui `http://localhost:3000/uploads/<nama file>`.

Data untuk POST dan PUT tanaman bisa dikirim dengan dua cara. Tanpa foto, cukup pakai JSON sama seperti Mini Project 2.

```json
{
  "nama": "Monstera",
  "jumlah": 2,
  "jenisId": 1
}
```

Sedangkan kalau ada fotonya, body diganti ke `form-data` yang berisi field `nama`, `jumlah`, `jenisId`, dan `foto` (tipe File).

## Isi Folder

- `prisma/` berisi schema, migration, dan seeder
- `src/config/` tempat pengaturan dari `.env` serta konfigurasi Multer dan Nodemailer
- `src/controllers/` logika untuk auth, jenis, dan tanaman
- `src/routes/` daftar route API
- `src/middlewares/` isinya middleware JWT, cek pemilik, upload, rate limit, validasi, dan error handler
- `src/utils/` Prisma Client, format response, serta fungsi untuk menghapus file
- `uploads/` lokasi foto disimpan (isinya tidak ikut di upload ke GitHub)
- `contoh-file/` gambar dan file contoh untuk menguji upload di Postman
- `frontend/` halaman web dari Mini Project 2
- `postman_collection.json` file export collection Postman

## Cara Menjalankan

1. Nyalakan MySQL dulu, misalnya lewat XAMPP.
2. Semua package di install dengan `npm install`.
3. Salin `.env.example` menjadi `.env`. Username dan password MySQL di `DATABASE_URL` disesuaikan, lalu isi `JWT_SECRET` dengan teks acak yang cukup panjang.
4. Daftar akun di [Mailtrap](https://mailtrap.io), masuk ke Email Testing lalu Inboxes, pilih inbox nya dan buka bagian SMTP. Username dan password yang ada di situ disalin ke `MAIL_USER` dan `MAIL_PASS`.
5. Database `kebun_kecilku_mp3` beserta tabelnya dibuat lewat `npx prisma migrate dev`.
6. Data awal diisi dengan `npx prisma db seed`.
7. Server dijalankan memakai `npm run dev`, nanti aksesnya di `http://localhost:3000`.

Dari seeder akan terbuat satu akun demo yang sudah memiliki 20 tanaman awal.

- Email: `demo@kebunkecilku.com`
- Password: `demo12345`

## Pengujian API

1. Import `postman_collection.json` ke Postman.
2. Buka Settings di Postman lalu ubah Working Directory ke folder project ini, supaya file di `contoh-file/` terbaca waktu request upload dijalankan.
3. Apabila `JWT_SECRET` di `.env` diganti, variabel `jwtSecret` di collection juga harus disamakan karena dipakai untuk membuat token kedaluwarsa di salah satu skenario.
4. Collection dijalankan berurutan dari atas sampai bawah.

Total ada 43 request di dalamnya, mengikuti alur mulai dari register dan login lalu akses route yang dilindungi dan upload foto sampai cek ownership. Kasus gagal juga ikut di uji. Contohnya email yang sudah terdaftar, password salah, token tidak ada atau kedaluwarsa, file yang bukan gambar, foto lebih dari 2 MB, sampai user lain yang mencoba mengubah tanaman.

Yang terakhir justru sengaja dibuat untuk memicu rate limit login, jadi server harus di-restart dulu sebelum collection dijalankan lagi.

## Catatan

Form login belum ada di halaman folder `frontend/`. Sementara ini halamannya cuma bisa dipakai untuk melihat daftar tanaman, sedangkan tambah, ubah, dan hapus tanaman di lakukan lewat Postman.
