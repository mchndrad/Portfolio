// BERKAS INI: pembuat dan pembaca alamat halaman
// Alamat halaman. Mode artefak memakai #proyek, versi yang di-hosting memakai /proyek
import { HALAMAN } from './isi/umum.js'          // daftar halaman (id dan namanya)
const PAGAR = import.meta.env.MODE === 'artefak' // benar kalau dibuat sebagai halaman tunggal, alamatnya pakai tanda #
const ID = HALAMAN.map((h) => h.id)              // ambil id semua halaman: beranda, proyek, pengalaman, kontak

export function baca() {                               // membaca alamat di browser: halaman apa dan ruang mana
  const p = decodeURIComponent(location.hash.slice(1)) // teks setelah tanda # di alamat
  if (PAGAR) {                                         // cara baca untuk alamat bertanda #
    // ↓ cari halaman yang cocok, kalau tidak ada pakai beranda
    const hal = ID.find((h) => p === h || p.startsWith(h + '-')) || 'beranda'
    return { hal, ruang: p.startsWith(hal + '-') ? p.slice(hal.length + 1) : '' } // hasilnya nama halaman dan nama ruang
  } // akhir dari: cara baca untuk alamat bertanda #
  // ↓ cara baca untuk alamat biasa: ambil kata pertama setelah nama domain
  const s = location.pathname.replace(import.meta.env.BASE_URL, '/').split('/').filter(Boolean)[0]
  return { hal: ID.includes(s) ? s : 'beranda', ruang: p } // hasilnya nama halaman dan nama ruang
}                                                          // akhir dari: membaca alamat di browser

export function alamat(hal, ruang = '') { // membuat alamat untuk halaman dan ruang tertentu
  // ↓ bentuk alamat bertanda #, contoh #proyek-mbah
  if (PAGAR) return hal === 'beranda' && !ruang ? '#beranda' : `#${hal}${ruang ? '-' + ruang : ''}`
  // ↓ bentuk alamat biasa, contoh /proyek#mbah
  return `${import.meta.env.BASE_URL}${hal === 'beranda' ? '' : hal}${ruang ? '#' + ruang : ''}`
} // akhir dari: membuat alamat untuk halaman dan ruang tertentu

export function tulis(hal, ruang, ganti = false) { // menulis alamat baru ke kolom alamat browser tanpa memuat ulang
  // ↓ ganti = menimpa alamat sekarang, kalau tidak berarti menambah riwayat baru
  try { history[ganti ? 'replaceState' : 'pushState'](null, '', alamat(hal, ruang)) } catch { /* bingkai pratinjau bisa menolak, tidak apa apa */ }
} // akhir dari: menulis alamat baru ke kolom alamat browser tanpa memuat
