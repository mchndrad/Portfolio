// BERKAS INI: pengaturan alat pembuat web (Vite). Jarang perlu diubah

import { defineConfig } from 'vite'      // alat pembangun web (Vite)
import react from '@vitejs/plugin-react' // supaya Vite mengerti kode React

// Alamat web untuk gambar pratinjau link (yang muncul saat link dikirim di WhatsApp atau LinkedIn)
// Kosong artinya diambil otomatis dari Vercel. Isi hanya kalau hosting di tempat lain, contoh: 'https://chandra.com'
const ALAMAT_SENDIRI = '' // tanpa garis miring di belakangnya

const dariVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL                          // alamat web yang diberikan Vercel saat membangun
const ALAMAT_WEB = ALAMAT_SENDIRI || (dariVercel ? `https://${dariVercel}` : '')      // pakai alamat sendiri dulu, kalau kosong pakai dari Vercel

const isiAlamat = {                                                                   // alat kecil yang mengisi alamat web di index.html
  name: 'isi-alamat-web',                                                             // nama alatnya
  // ↓ dijalankan paling awal: ganti tulisan %ALAMAT_WEB% di index.html dengan alamat yang sebenarnya
  transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('%ALAMAT_WEB%/', `${ALAMAT_WEB}/`) },
}                                                                                     // akhir dari: alat pengisi alamat web

const gayaBelakangan = {                                                              // alat kecil supaya layar pembuka tidak menunggu berkas gaya
  name: 'gaya-belakangan',                                                            // nama alatnya
  transformIndexHtml: { order: 'post', handler: (html) => {                           // dijalankan paling akhir, setelah index.html jadi
    const gaya = html.match(/[ \t]*<link rel="stylesheet"[^>]*>\n?/)                  // cari baris berkas gaya
    if (!gaya) return html                                                            // waktu npm run dev tidak ada, biarkan saja
    const alamat = gaya[0].match(/href="([^"]+)"/)[1]                                 // alamat berkas gayanya
    // ↓ di atas: minta browser mengunduhnya dari awal, tanpa menahan layar pembuka
    const awal = `  <link rel="preload" as="style" crossorigin href="${alamat}">\n`
    // ↓ di bawah: media print membuat Safari tidak menunggu, lalu dipakai begitu selesai diunduh. main.jsx menunggu ini dulu
    const pakai = `<link id="gaya" rel="stylesheet" crossorigin href="${alamat}" media="print" onload="this.media='all'">`
    return html.replace(gaya[0], () => awal).replace(/<!-- tempat-gaya[^>]*-->/, () => pakai) // pasang keduanya
  } },                                                                                // akhir dari: dijalankan paling akhir
}                                                                                     // akhir dari: alat pemindah berkas gaya

// npm run build           alamat biasa (/proyek), buat Vercel, Netlify, dan sejenisnya
// npm run build:artefak   alamat pakai tanda pagar (#proyek), buat dibuka sebagai halaman tunggal
export default defineConfig(({ mode }) => ({              // pengaturan utama, mode menentukan web dibuat untuk apa
  base: mode === 'artefak' ? './' : '/',                  // alamat dasar: './' untuk halaman tunggal, '/' untuk hosting sendiri
  plugins: [react(), isiAlamat, gayaBelakangan],          // pasang dukungan React, pengisi alamat web, dan pemindah berkas gaya
  build: {                                                // pengaturan saat web dijadikan
    outDir: mode === 'artefak' ? 'dist-artefak' : 'dist', // nama folder hasilnya
    chunkSizeWarningLimit: 1600,                          // batas ukuran berkas sebelum muncul peringatan (kilobyte)
    assetsInlineLimit: 0,                                 // gambar dan font tetap jadi berkas sendiri, tidak ditanam di kode
    rollupOptions: { output: {                            // aturan nama berkas hasil
      // nama berkas huruf dibuat tetap, jadi halaman yang sudah kebuka tetap bisa mengambilnya setelah web diperbarui
      // ↓ nama font tetap, berkas lain diberi kode unik supaya browser tahu ada yang baru
      assetFileNames: (a) => (/\.woff2$/.test(a.names?.[0] || a.name || '') ? 'assets/huruf/[name][extname]' : 'assets/[name]-[hash][extname]'),
      // ↓ nama berkas bentuk huruf 3D dan potongan kode lainnya
      chunkFileNames: (c) => (/tiga\/glif\//.test(c.facadeModuleId || '') ? 'assets/bentuk/[name].js' : 'assets/[name]-[hash].js'),
      // ↓ alat 3D dipisah supaya cukup diunduh sekali
      manualChunks: (id) => (id.includes('node_modules/three') ? 'three' : undefined),
    } }, // akhir dari: aturan nama berkas hasil
  },     // akhir dari: pengaturan saat web dijadikan
}))      // akhir dari: pengaturan utama, mode menentukan web dibuat untuk apa
