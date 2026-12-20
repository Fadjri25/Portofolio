# Portofolio Pribadi — Fadjri

Website portofolio pribadi bertema **hitam modern yang dinamis (tidak kaku)** untuk Illustrator & Graphic Designer, dengan fitur **Edit Konten langsung di browser** serta penyimpanan data terpusat di satu file JSON.

## Fitur Utama
- **Hero Split Wordmark** — Tipografi besar `PORT [Avatar 3D] FOLIO` dengan efek ambient spotlight & subtle parallax.
- **Introduction Bento** — Foto profil, bio singkat, kontak, pendidikan, software skills, dan timeline pengalaman.
- **Daftar Konten Interaktif (`01`–`05`)** — Navigasi cepat ke setiap kategori karya.
- **Showcase Lengkap** — Ilustrasi, Poster Tipografi ekspresif, Book Cover 3D interaktif, Digital Imaging, Archive Projek Lainnya, dan Mockup Instagram Feed.
- **Lightbox Modal** — Klik karya untuk melihat pratinjau layar penuh.
- **Live Editor (`Edit Konten`)** — Klik tombol **Edit** di pojok kanan bawah atau navbar untuk mengubah teks, pengalaman, tipografi, projek, bahkan upload gambar baru secara langsung!

## Cara Edit Isi Website

### Cara 1: Edit Langsung di Browser (Paling Mudah)
1. Buka website (lokal atau GitHub Pages).
2. Klik tombol **Edit Konten**.
3. Ubah data pada tab **Profil**, **Pengalaman**, **Tipografi**, atau **Projek**.
4. Perubahan langsung tampil dan tersimpan otomatis di browser (`localStorage`).
5. Untuk menyimpan secara permanen ke GitHub bagi semua pengunjung:
   - Buka tab **Simpan JSON** → klik **Export JSON**.
   - Ganti file `data/portfolio-data.json` di repository dengan file yang baru diunduh.
   - Commit & push ke GitHub.

### Cara 2: Edit File JSON Langsung
Edit file [`data/portfolio-data.json`](data/portfolio-data.json) langsung di VS Code atau editor GitHub, lalu simpan.

## Preview Lokal
Buka `index.html` langsung di browser, atau jalankan server lokal ringan (misalnya ekstensi Live Server di VS Code) agar `fetch('data/portfolio-data.json')` berjalan optimal.

## Deploy ke GitHub Pages
1. Buka repository di GitHub → **Settings** → **Pages**.
2. Pada bagian **Source**, pilih branch **`main`** dan folder **`/ (root)`**.
3. Klik **Save** — website portofolio otomatis online!
