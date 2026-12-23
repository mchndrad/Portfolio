// BERKAS INI: pintu masuk web. Memasang App ke halaman. Jarang perlu diubah

import { createRoot } from 'react-dom/client'              // alat React untuk memasang web ke halaman
import './gaya.css'                                        // semua aturan tampilan (warna, ukuran, letak)
import App from './App.jsx'                                // isi utama web
import { pasangHuruf, hurufAwal } from './huruf.js'        // pemasang font
import { hurufTersimpan } from './komponen/PilihHuruf.jsx' // font yang terakhir dipilih
import { aset } from './tiga/inti.js'                      // pemuat foto

hurufAwal.siap = pasangHuruf(hurufTersimpan()) // mulai memuat font secepat mungkin
aset().catch(() => {})                         // foto diunduh bersamaan dengan font. Kalau gagal, ditangani di App.jsx

let sudah = false                                    // supaya webnya hanya dipasang sekali
const pasang = () => {                               // memasang web
  if (sudah) return                                  // sudah dipasang, jangan dua kali
  sudah = true                                       // catat sudah dipasang
  createRoot(document.getElementById('akar')).render(<App />) // ganti layar pembuka di kotak "akar" dengan web aslinya
}                                                    // akhir dari: memasang web
const gaya = document.getElementById('gaya')         // berkas gaya, dipasang oleh vite.config.js. Waktu npm run dev tidak ada
// ↓ tunggu gayanya selesai diunduh, supaya webnya tidak tampil berantakan
const gayaSiap = !gaya || gaya.media === 'all' ? Promise.resolve() : new Promise((r) => gaya.addEventListener('load', r))
gayaSiap.then(() => {                                // setelah gayanya siap
  requestAnimationFrame(() => setTimeout(pasang))    // tunggu layar pembuka tampil dulu, baru kerja berat
  setTimeout(pasang, 150)                            // cadangan kalau tab dibuka di belakang tab lain
})                                                   // akhir dari: setelah gayanya siap
