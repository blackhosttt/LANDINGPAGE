# Admin OSMANJO — Login melalui undangan email

Paket ini menggunakan halaman login Netlify Identity dan Decap CMS dengan backend `git-gateway`.

## Sebelum dipakai
Paket ini **belum otomatis mengaktifkan autentikasi** pada akun Netlify kamu. Konfigurasi layanan harus dilakukan di dashboard Netlify, dan dukungan Git Gateway/Identity dapat berubah. Pastikan fitur yang dibutuhkan masih tersedia pada akun/site kamu sebelum mengandalkan paket ini untuk produksi.

## Instalasi
1. Ekstrak ZIP.
2. Unggah seluruh isi ke root repository `blackhosttt/LANDINGPAGE`.
3. Pastikan branch di `admin/config.yml` sesuai branch deploy Netlify (saat ini tertulis `main`).
4. Commit perubahan dan tunggu deploy selesai.

## Mengundang email admin
1. Buka dashboard Netlify dan pilih site yang terhubung ke repository.
2. Buka pengaturan Identity jika tersedia, lalu aktifkan Identity.
3. Atur pendaftaran menjadi **Invite only**.
4. Undang email admin yang kamu miliki/percaya melalui **Invite users**.
5. Penerima membuka email undangan dan membuat password sendiri.
6. Akses halaman `https://alamat-situs-kamu/admin/`.

## Hal penting
- Jangan menyimpan password, token, atau secret di file HTML/JavaScript.
- Jangan kirim password, token, atau kode undangan kepada siapa pun.
- `admin/config.yml` memakai `git-gateway`; backend ini membutuhkan layanan Git Gateway yang aktif. Jika Netlify tidak lagi menyediakan/mengizinkannya untuk site kamu, konfigurasi CMS perlu dimigrasikan ke backend lain sebelum admin panel bisa menyimpan perubahan.
- Paket ini belum diuji terhadap dashboard Netlify atau repository live milikmu.


## Perbaikan tampilan konten dinamis
Versi ini memperbaiki elemen konten yang dibuat dari `content/site.json`: elemen dengan animasi `.reveal` kini diaktifkan setelah HTML dinamis dirender, sehingga tidak tertinggal dalam keadaan transparan. Ini memperbaiki penyebab umum kartu pengurus/divisi/program/agenda/galeri tampak kosong setelah integrasi CMS.
