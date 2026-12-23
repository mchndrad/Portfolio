// BERKAS INI: pintu masuk web. Memasang App ke halaman. Jarang perlu diubah

import { createRoot } from 'react-dom/client'              // alat React untuk memasang web ke halaman
import './gaya.css'                                        // semua aturan tampilan (warna, ukuran, letak)
import App from './App.jsx'                                // isi utama web
import { pasangHuruf, hurufAwal } from './huruf.js'        // pemasang font
import { hurufTersimpan } from './komponen/PilihHuruf.jsx' // font yang terakhir dipilih

hurufAwal.siap = pasangHuruf(hurufTersimpan()) // mulai memuat font secepat mungkin

createRoot(document.getElementById('akar')).render(<App />) // pasang web ke kotak kosong bernama "akar" di index.html
