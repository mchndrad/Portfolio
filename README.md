# Portofolio 3D Muhamad Chandra

Web portofolio bertema tambang data. Setiap halaman adalah satu lantai, setiap proyek dan pengalaman adalah satu ruang 3D.

Dibuat dengan React 19, Vite, dan Three.js.

## Menjalankan di laptop

Butuh Node.js versi 20 ke atas.

```bash
npm install
npm run dev
```

Buka alamat yang muncul di terminal, biasanya http://localhost:5173

## Membuat versi siap online

```bash
npm run build
```

Hasilnya ada di folder `dist`.

* **Vercel**: hubungkan repo GitHub ini, pilih preset Vite, lalu klik Deploy. Pengaturan rutenya sudah ada di `vercel.json`.
* **Netlify**: build command `npm run build`, publish directory `dist`. Pengaturan rutenya sudah ada di `public/_redirects`.

## Mau ubah apa, buka berkas mana

| Yang mau diubah | Buka berkas |
| --- | --- |
| Nama, menu, email, LinkedIn, GitHub, tulisan tombol | `src/isi/umum.js` |
| Tulisan Beranda: perkenalan, perjalanan, keahlian, sertifikat | `src/isi/beranda.js` |
| Isi jendela Ringkasan cepat di landing page | `src/isi/ringkasan.js` |
| Tulisan halaman Kontak | `src/isi/beranda.js`, bagian `KONTAK_ISI` |
| Isi delapan proyek | `src/isi/proyek.js` |
| Isi lima pengalaman | `src/isi/pengalaman.js` |
| Warna nama Muhamad Chandra di landing page | `src/gaya.css`, baris `--nama` di `:root` paling atas |
| Besar nama Muhamad Chandra di landing page | `src/gaya.css`, cari tulisan `NAMA BESAR` |
| Kereta yang mengantar nama waktu web dibuka | keretanya di `src/tiga/ruang/beranda.js`, huruf yang terbang di `src/tiga/nama.js` |
| Warna judul 3D di ruang lain | `src/huruf.js`, bagian `gabarito`, lalu `tanah` |
| Jenis huruf | `src/huruf.js`, nilai `PAKAI` |
| Warna utama web, ukuran huruf, dan jarak | `src/gaya.css`, warna utamanya di `:root` paling atas |
| Foto diri | ganti `src/aset/foto.webp` |
| Gambar proyek dan logo | ganti berkas di `public/gambar`, namanya tetap sama |
| Benda 3D di tiap ruang | folder `src/tiga/ruang` |
| Judul di tab browser | `src/isi/umum.js`, bagian `HALAMAN` |
| Keterangan di hasil pencarian Google | `index.html`, baris `description` |
| Gambar saat link dikirim di WhatsApp atau LinkedIn | ganti `public/gambar/pratinjau.jpg`, ukurannya tetap 1200 x 630 |
| Judul dan kalimat di bawah gambar itu | `index.html`, bagian `PRATINJAU LINK` |

## Cara membaca komentar di kode

Semua baris kode punya penjelasan. Baris pertama tiap berkas berisi "BERKAS INI", yaitu kegunaan berkas itu.

* Penjelasan biasanya ada di kanan kodenya.
* Kalau kodenya panjang, penjelasannya ada di baris atasnya dan diawali tanda `↓`. Artinya: penjelasan untuk baris di bawah ini.
* Kurung tutup diberi "akhir dari: ...", supaya kelihatan bagian mana yang selesai.

Tanda komentarnya beda di tiap jenis berkas:

| Jenis berkas | Tanda komentar |
| --- | --- |
| `.js` dan `.jsx` | `// penjelasan` |
| Di dalam tampilan `.jsx` | `{/* penjelasan */}` |
| `.css` | `/* penjelasan */` |
| `.html` | `<!-- penjelasan -->` |
| `public/_redirects` | `# penjelasan` |

Tanda pagar `#` cuma jalan di `_redirects`. Kalau dipasang di berkas lain, webnya rusak.

Berkas `.json` tidak bisa diberi komentar sama sekali, jadi penjelasannya di sini:

| Berkas | Isinya |
| --- | --- |
| `package.json` | nama proyek, perintah `npm run ...`, dan daftar alat yang dipakai: `react` untuk tampilan, `three` untuk 3D, `lenis` untuk gulir halus, `vite` untuk membuat web |
| `package-lock.json` | catatan versi alat. Dibuat otomatis, jangan diubah |
| `vercel.json` | pengaturan untuk Vercel: `rewrites` supaya `/proyek`, `/pengalaman`, dan `/kontak` bisa dibuka langsung, `headers` supaya gambar, font, dan kode disimpan browser sehingga kunjungan berikutnya lebih cepat |
| `src/aset/logo.json` dan `indonesia.json` | data gambar logo dan peta Indonesia. Dibuat otomatis, jangan diubah |
| `src/tiga/glif/*.json` | data bentuk huruf 3D. Dibuat otomatis, jangan diubah |

## Mengganti isi

Semua tulisan ada di `src/isi`, masing masing punya versi `id` dan `en`.

| Berkas | Isi |
| --- | --- |
| `umum.js` | nama, menu, kontak, dan tulisan tombol |
| `beranda.js` | tulisan di landing page |
| `proyek.js` | delapan proyek |
| `pengalaman.js` | lima pengalaman |

Gambar proyek ada di `public/gambar`. Foto diri ada di `src/aset/foto.webp`.

Tiap proyek dan pengalaman punya bagian yang sama:

| Bagian | Isi |
| --- | --- |
| `cerita` | masalahnya, yang dibuat, dan bagian sulitnya |
| `info` | waktu, untuk siapa, dan fakta singkat lain |
| `langkah` | tugas yang dikerjakan, berurutan |
| `angka` | angka hasil |
| `temuan` | hal yang ditemukan |
| `catatan` | yang dipelajari |
| `sambung` | proyek atau pengalaman lain yang berhubungan |

Kalau layarnya kecil, web menyimpan sebagian isi tambahan supaya hurufnya tetap terbaca. Aturannya ada di `aturPadat` di `src/App.jsx`.

## Mengganti huruf

Tiap pilihan memakai tiga huruf sekaligus:

| Peran | Dipakai di |
| --- | --- |
| `timbul` | kata utama di judul, dibuat jadi benda 3D |
| `miring` | kata pendamping di judul, nama tempat, dan label kecil |
| `teks` | bacaan, menu, dan tombol |

Ada sepuluh pilihan di `src/huruf.js`. Yang dipakai sekarang nomor 3, yaitu `gabarito` (Gabarito dan Cormorant Garamond). Ganti nilai `PAKAI` kalau mau memakai yang lain.

Tiap pilihan juga punya `gaya`, yaitu bentuk 3D dan warna judulnya. Penjelasan tiap angkanya ada di atas daftar itu.

Waktu menjalankan `npm run dev`, ada tombol **Coba font** untuk melihat semuanya langsung di web. Tombol itu tidak ikut di web yang online.

Berkas hurufnya ada di `src/aset/huruf`, lengkap dengan lisensinya. Semuanya gratis dan boleh dipakai.

## Menulis judul

Di `src/isi`, kata yang diapit bintang memakai huruf miring, sisanya jadi huruf 3D, dan garis tegak berarti pindah baris. Contohnya `'Proyek|*yang saya gali*'`.

Bentuk huruf 3D disimpan di `src/tiga/glif`. Isinya huruf A sampai Z, angka, dan tanda baca yang umum, jadi judulnya bebas diganti.

## Mengganti logo

Logo program dan perusahaan ada di `public/gambar`, namanya diawali `lg-`. Logo mana yang dipakai diatur di `src/isi/pengalaman.js`, bagian `logo` dan `cap`. Ukuran asli berkasnya dicatat di `UKURAN_LOGO` di berkas yang sama.

## Mengatur gerakan

* Judul 3D diatur di `src/tiga/judul.js`.
* Tulisan lain yang masuk dan keluar diatur di `src/gaya.css`, bagian "tulisan masuk dan keluar".
* Gulir halus dan pindah ruang diatur di `src/tiga/mesin.js`.
* Pintu lift ada di `src/komponen/Pintu.jsx`.
* Kaca di papan menu ada di `src/komponen/Kaca.jsx`, warnanya di `src/gaya.css` bagian "papan menu". Biasan di tepinya cuma jalan di Chrome, Edge, dan sejenisnya. Browser lain memakai kaca buram.

## Menambah proyek baru

1. Tambahkan datanya di `src/isi/proyek.js`.
2. Buat ruang 3D barunya di `src/tiga/ruang/proyek.js`.
3. Daftarkan ruangnya di `src/tiga/ruang/index.js` dengan urutan yang sama seperti di `src/isi/proyek.js`.

## Susunan folder

```
src/
  App.jsx        rute, bahasa, pintu lift
  isi/           semua tulisan
  halaman/       Beranda, Proyek, Pengalaman, Kontak
  komponen/      menu, tombol lift, galeri gambar, kaki halaman
  tiga/          mesin 3D
    ruang/       adegan 3D tiap ruang
```
