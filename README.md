# MusicToday - Halaman Download

Situs statis (HTML, CSS, JS). Tidak ada build step, tidak ada dependensi.

## Struktur

```
musictoday-site/
  index.html
  assets/
    css/style.css
    js/main.js
    img/            screenshot aplikasi (WebP)
    logo.svg
  downloads/
    MusicToday-Local.apk    versi Lokal (rekomendasi)
    MusicToday-API.apk      versi API
  vercel.json       header untuk Vercel
  .nojekyll         agar GitHub Pages menyajikan file apa adanya
  robots.txt
  set-domain.sh     mengisi domain untuk preview link
```

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub, lalu upload seluruh isi folder ini ke root repository.
2. Buka Settings > Pages.
3. Pada Source pilih "Deploy from a branch", branch `main`, folder `/ (root)`, lalu Save.
4. Tunggu satu sampai dua menit. Situs aktif di `https://USERNAME.github.io/NAMA-REPO/`.

Semua path di situs ini relatif, jadi aman dipakai di sub-path `/NAMA-REPO/`.

## Deploy ke Vercel

1. Upload isi folder ini ke repository GitHub.
2. Di Vercel pilih Add New > Project, lalu import repository tadi.
3. Framework Preset: Other. Kosongkan Build Command dan Output Directory.
4. Deploy.

Alternatif lewat CLI: jalankan `npx vercel --prod` di dalam folder ini.

## Preview link (WhatsApp, Telegram, dll.)

`index.html` sudah berisi tag Open Graph dan Twitter Card, dengan gambar `assets/img/og-image.jpg` (1200x630).
Platform butuh alamat lengkap (absolut) untuk gambar, jadi ganti placeholder `GANTI-DOMAIN-KAMU` dengan domain situsmu sebelum deploy:

```
./set-domain.sh https://domain-kamu.com
```

Untuk GitHub Pages tanpa domain sendiri: `./set-domain.sh https://username.github.io/nama-repo`
(atau ganti manual dengan Find & Replace di `index.html`).

Jika preview lama masih muncul setelah link diganti, WhatsApp dan Telegram menyimpan cache. Coba kirim link dengan tambahan `?v=2`.

## Mengganti APK

Timpa file di `downloads/` dengan nama yang sama. Jika ingin nama file lain, ubah link di `index.html`.

## Kontak dan tema

- Email kontak ada di bagian `#kontak` pada `index.html`.
- Tema default gelap. Pilihan pengunjung disimpan di browser mereka.
