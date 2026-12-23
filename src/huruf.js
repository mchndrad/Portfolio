// BERKAS INI: daftar pilihan huruf dan warna judul 3D. Nama Muhamad Chandra di landing page diatur di gaya.css, bagian NAMA BESAR
// Semua pilihan huruf. PAKAI menentukan campuran yang dipakai web ini.
// Tiap campuran berisi tiga huruf:
//   timbul  huruf tebal yang dibuat 3D sungguhan, untuk kata utama di judul, angka, dan papan
//   miring  serif miring, gayanya seperti tulisan di peta tambang lama
//   teks    huruf untuk bacaan
// Angka di belakang nama adalah ukuran dalam persen, supaya semua huruf kelihatan sama besar.
import { aturHuruf, cobaLagi, sabar } from './tiga/inti.js' // pemberi tahu mesin 3D font apa yang dipakai, dan pengaman unduhan

export const PAKAI = 'gabarito' // font yang dipakai web. Ganti dengan nama pendek dari daftar di bawah, misalnya 'fredoka'

// ↓ semua berkas font di folder aset/huruf
const BERKAS = import.meta.glob('./aset/huruf/*.woff2', { eager: true, query: '?url', import: 'default' })
// ↓ semua bentuk huruf 3D di folder tiga/glif
const GLIF = import.meta.glob('./tiga/glif/*.json', { import: 'default' })
// ↓ pembuat data satu font: nama pendek, nama asli, persen ukuran
const H = (jenis) => (id, nama, ukuran, extra) => ({ id, nama, berkas: `${jenis}-${id}`, ukuran, ...extra })
const J = H('timbul'), M = H('miring'), T = H('teks') // J untuk huruf besar 3D, M untuk huruf miring, T untuk teks bacaan

// gaya mengatur bentuk 3D dan warnanya, supaya tiap pilihan benar benar beda:
//   lebar dan tinggi  ukuran lengkungan di tepi huruf
//   tebal             panjang huruf ke belakang
//   datar             true berarti sisinya bersudut seperti batu pahatan
//   kilap             0 paling mengilap, 1 paling kusam
//   tanah             warna atas dan bawah judul 3D di ruang bawah tanah
export const HURUF_PILIHAN = [                     // daftar 10 pasangan font
  {                                                // pasangan font nomor 1
    timbul: J('paytone', 'Paytone One', 98),       // font judul besar 3D: nama pendek, nama asli, ukuran dalam persen
    miring: M('fellpica', 'IM Fell DW Pica', 104), // font judul miring: nama pendek, nama asli, ukuran dalam persen
    teks: T('nationalpark', 'National Park', 103), // font teks bacaan: nama pendek, nama asli, ukuran dalam persen
    kesan: { id: 'Tanah liat dan peta tua', en: 'Clay and old maps' }, // kesan font ini, hanya tampil di tombol coba font
    gaya: {}                                       // pakai gaya dan warna bawaan dari judul.js
  },                                               // akhir dari: pasangan font nomor 1
  {                                                // pasangan font nomor 2
    timbul: J('fredoka', 'Fredoka', 106),          // font judul besar 3D: nama pendek, nama asli, ukuran dalam persen
    miring: M('garamond', 'EB Garamond', 106),     // font judul miring: nama pendek, nama asli, ukuran dalam persen
    teks: T('figtree', 'Figtree', 100),            // font teks bacaan: nama pendek, nama asli, ukuran dalam persen
    kesan: { id: 'Balon empuk mengilap', en: 'Soft shiny balloon' }, // kesan font ini, hanya tampil di tombol coba font
    // ↓ gaya huruf 3D: lengkung tepi, ketebalan, kilap, warna di bawah tanah
    gaya: { lebar: 0.075, tinggi: 0.13, tebal: 0.06, kilap: 0.16, tanah: ['#ffd9c9', '#d98067'] }
  },                                                   // akhir dari: pasangan font nomor 2
  {                                                    // pasangan font nomor 3
    timbul: J('gabarito', 'Gabarito', 104),            // font judul besar 3D: nama pendek, nama asli, ukuran dalam persen
    miring: M('cormorant', 'Cormorant Garamond', 116), // font judul miring: nama pendek, nama asli, ukuran dalam persen
    teks: T('onest', 'Onest', 99),                     // font teks bacaan: nama pendek, nama asli, ukuran dalam persen
    kesan: { id: 'Paling mirip contoh', en: 'Closest to the sample' }, // kesan font ini, hanya tampil di tombol coba font
    gaya: {                           // gaya huruf 3D yang sekarang dipakai
      lebar: 0.045,                   // lebar lengkungan di tepi huruf
      tinggi: 0.07,                   // tinggi lengkungan di tepi huruf
      tebal: 0.16,                    // panjang huruf ke belakang
      kilap: 0.3,                     // 0 paling mengilap, 1 paling kusam
      tanah: ['#ffffff', '#cfdad6']   // warna judul 3D di bawah tanah: atas lalu bawah
    }                                 // akhir dari: gaya huruf 3D yang sekarang dipakai
  },                                           // akhir dari: pasangan font nomor 3
  {                                            // pasangan font nomor 4
    timbul: J('alfa', 'Alfa Slab One', 86),    // font judul besar 3D: nama pendek, nama asli, ukuran dalam persen
    miring: M('fell', 'IM Fell English', 106), // font judul miring: nama pendek, nama asli, ukuran dalam persen
    teks: T('karla', 'Karla', 104),            // font teks bacaan: nama pendek, nama asli, ukuran dalam persen
    kesan: { id: 'Papan nama tambang lama', en: 'Old mining town sign' }, // kesan font ini, hanya tampil di tombol coba font
    // ↓ gaya huruf 3D: lengkung tepi, ketebalan, kilap, warna di bawah tanah
    gaya: { lebar: 0.02, tinggi: 0.03, tebal: 0.24, sudut: 2, kilap: 0.75, tanah: ['#f0c98a', '#a86c3a'] }
  },                                                // akhir dari: pasangan font nomor 4
  {                                                 // pasangan font nomor 5
    timbul: J('stensil', 'Saira Stencil One', 104), // font judul besar 3D: nama pendek, nama asli, ukuran dalam persen
    miring: M('playfair', 'Playfair Display', 92),  // font judul miring: nama pendek, nama asli, ukuran dalam persen
    teks: T('nunito', 'Nunito', 101),               // font teks bacaan: nama pendek, nama asli, ukuran dalam persen
    kesan: { id: 'Cap di peti tambang', en: 'Stamped on a mine crate' }, // kesan font ini, hanya tampil di tombol coba font
    // ↓ gaya huruf 3D: lengkung tepi, ketebalan, kilap, warna di bawah tanah
    gaya: { lebar: 0.012, tinggi: 0.016, tebal: 0.13, sudut: 1, kilap: 0.6, tanah: ['#f3d27f', '#d3a043'] }
  },                                            // akhir dari: pasangan font nomor 5
  {                                             // pasangan font nomor 6
    timbul: J('anton', 'Anton', 112),           // font judul besar 3D: nama pendek, nama asli, ukuran dalam persen
    miring: M('newsreader', 'Newsreader', 102), // font judul miring: nama pendek, nama asli, ukuran dalam persen
    teks: T('cabin', 'Cabin', 104),             // font teks bacaan: nama pendek, nama asli, ukuran dalam persen
    // ↓ kesan font ini, hanya tampil di tombol coba font
    kesan: { id: 'Poster tinggi dan ramping', en: 'Tall and narrow poster' },
    // ↓ gaya huruf 3D: lengkung tepi, ketebalan, kilap, warna di bawah tanah
    gaya: { lebar: 0.018, tinggi: 0.03, tebal: 0.2, sudut: 2, kilap: 0.5, tanah: ['#cfe9df', '#7fb8ab'] }
  },                                               // akhir dari: pasangan font nomor 6
  {                                                // pasangan font nomor 7
    timbul: J('rowdies', 'Rowdies', 96),           // font judul besar 3D: nama pendek, nama asli, ukuran dalam persen
    miring: M('ibarra', 'Ibarra Real Nova', 108),  // font judul miring: nama pendek, nama asli, ukuran dalam persen
    teks: T('nationalpark', 'National Park', 103), // font teks bacaan: nama pendek, nama asli, ukuran dalam persen
    kesan: { id: 'Batu yang dipahat', en: 'Chiseled stone' }, // kesan font ini, hanya tampil di tombol coba font
    gaya: {                                        // gaya huruf 3D
      lebar: 0.07,                                 // lebar lengkung di tepi huruf
      tinggi: 0.1,                                 // tinggi lengkung di tepi huruf
      tebal: 0.08,                                 // ketebalan huruf
      sudut: 1,                                    // jumlah sudut lengkung, makin besar makin halus
      datar: true,                                 // permukaannya bersudut seperti batu
      kilap: 0.95,                                 // kekasaran permukaan, makin kecil makin mengilap
      tanah: ['#dcd8cc', '#968f80']                // warna di bawah tanah: atas lalu bawah
    }                                              // akhir dari: gaya huruf 3D
  },                                               // akhir dari: pasangan font nomor 7
  {                                                // pasangan font nomor 8
    timbul: J('unbounded', 'Unbounded', 80),       // font judul besar 3D: nama pendek, nama asli, ukuran dalam persen
    miring: M('fraunces', 'Fraunces', 94),         // font judul miring: nama pendek, nama asli, ukuran dalam persen
    teks: T('onest', 'Onest', 99),                 // font teks bacaan: nama pendek, nama asli, ukuran dalam persen
    kesan: { id: 'Digital dan modern', en: 'Digital and modern' }, // kesan font ini, hanya tampil di tombol coba font
    // ↓ gaya huruf 3D: lengkung tepi, ketebalan, kilap, warna di bawah tanah
    gaya: { lebar: 0.012, tinggi: 0.02, tebal: 0.1, sudut: 3, kilap: 0.25, tanah: ['#d6e9f5', '#86b2cf'] }
  },                                                         // akhir dari: pasangan font nomor 8
  {                                                          // pasangan font nomor 9
    timbul: J('abril', 'Abril Fatface', 104),                // font judul besar 3D: nama pendek, nama asli, ukuran dalam persen
    miring: M('bodoni', 'Bodoni Moda', 94),                  // font judul miring: nama pendek, nama asli, ukuran dalam persen
    teks: T('hanken', 'Hanken Grotesk', 102),                // font teks bacaan: nama pendek, nama asli, ukuran dalam persen
    kesan: { id: 'Judul majalah', en: 'Magazine headline' }, // kesan font ini, hanya tampil di tombol coba font
    // ↓ gaya huruf 3D: lengkung tepi, ketebalan, kilap, warna di bawah tanah
    gaya: { lebar: 0.01, tinggi: 0.02, tebal: 0.14, sudut: 2, kilap: 0.35, tanah: ['#ffe9ec', '#dba4a8'] }
  },                                                     // akhir dari: pasangan font nomor 9
  {                                                      // pasangan font nomor 10
    timbul: J('chango', 'Chango', 82),                   // font judul besar 3D: nama pendek, nama asli, ukuran dalam persen
    miring: M('petrona', 'Petrona', 104),                // font judul miring: nama pendek, nama asli, ukuran dalam persen
    teks: T('overpass', 'Overpass', 100),                // font teks bacaan: nama pendek, nama asli, ukuran dalam persen
    kesan: { id: 'Bongkahan emas', en: 'Gold nuggets' }, // kesan font ini, hanya tampil di tombol coba font
    // ↓ gaya huruf 3D: lengkung tepi, ketebalan, kilap, warna di bawah tanah
    gaya: { lebar: 0.06, tinggi: 0.11, tebal: 0.12, kilap: 0.2, logam: 0.35, tanah: ['#ffe9a8', '#cf9430'] }
  }, // akhir dari: pasangan font nomor 10
]    // akhir dari: daftar 10 pasangan font
// ↓ mencari pasangan font dari nama pendeknya, kalau tidak ada pakai yang di PAKAI
export const cariHuruf = (id) => HURUF_PILIHAN.find((h) => h.timbul.id === id) || HURUF_PILIHAN.find((h) => h.timbul.id === PAKAI)

const terpasang = new Set()                 // catatan font yang sudah didaftarkan
function daftarkan(h, berat = '100 900') {  // mendaftarkan satu font ke browser
  if (terpasang.has(h.nama)) return         // lewati kalau sudah pernah
  terpasang.add(h.nama)                     // catat supaya tidak dobel
  const s = document.createElement('style') // buat tempat aturan tampilan baru
  // ↓ isi aturannya: nama font, letak berkas, ketebalan, dan ukuran
  s.textContent = `@font-face{font-family:'${h.nama}';src:url('${BERKAS[`./aset/huruf/${h.berkas}.woff2`]}') format('woff2');font-weight:${berat};font-display:swap;size-adjust:${h.ukuran}%}`
  document.head.append(s) // pasang ke halaman
}                         // akhir dari: mendaftarkan satu font ke browser

// pasang huruf ke seluruh web, termasuk huruf timbul dan papan tulisan di ruang 3D
export const hurufAwal = { siap: null }                      // penanda kapan font pertama selesai dimuat
export async function pasangHuruf(id) {                      // memasang satu pasangan font ke seluruh web
  const h = cariHuruf(id), r = document.documentElement      // pasangan font yang dipilih dan elemen paling luar halaman
  for (const q of [h.timbul, h.miring, h.teks]) daftarkan(q) // daftarkan ketiga fontnya
  const pakai = () => {                                      // memakai font itu di semua teks
    r.style.setProperty('--ft', `'${h.timbul.nama}',system-ui,sans-serif`) // font judul besar
    r.style.setProperty('--fm', `'${h.miring.nama}',Georgia,serif`) // font judul miring
    r.style.setProperty('--f', `'${h.teks.nama}',system-ui,sans-serif`) // font teks bacaan
    r.dataset.huruf = h.timbul.id                            // catat nama font yang sedang dipakai
  }                                                          // akhir dari: memakai font itu di semua teks
  // waktu pertama buka langsung dipasang. Waktu ganti pilihan, tunggu semua berkasnya siap dulu
  if (!r.dataset.huruf) pakai() // saat web pertama dibuka langsung dipakai
  // ↓ unduh semua ketebalan yang dibutuhkan (400 biasa, 600 dan 800 tebal)
  const muat = [[400, h.timbul], [400, h.miring], [400, h.teks], [600, h.teks], [800, h.teks]].map(([b, q]) => sabar(document.fonts.load(`${b} 40px '${q.nama}'`)))
  // ↓ tunggu semuanya selesai, termasuk bentuk huruf 3D
  const [glif] = await Promise.all([cobaLagi(GLIF[`./tiga/glif/${h.timbul.id}.json`]), ...muat])
  aturHuruf({                                // beri tahu mesin 3D
    timbul: `'${h.timbul.nama}',sans-serif`, // font besar
    miring: `'${h.miring.nama}',serif`,      // font miring
    teks: `'${h.teks.nama}',sans-serif`,     // font bacaan
    id: h.timbul.id,                         // nama pendeknya
    glif,                                    // bentuk huruf 3D
    ukuran: h.timbul.ukuran / 100,           // ukuran huruf dibanding ukuran normal
    gaya: h.gaya                             // warna dan ketebalan huruf 3D
  })                                         // akhir dari: beri tahu mesin 3D
  pakai()                                    // pakai di semua teks
  // warna cadangan untuk judul kalau 3D tidak jalan
  r.style.setProperty('--timbul', (h.gaya.tanah || ['#f3e3c1'])[0]) // warna judul biasa, dipakai kalau 3D tidak menyala
} // akhir dari: memasang satu pasangan font ke seluruh web
// dipakai pemilih, supaya nama tiap huruf tampil dengan bentuknya sendiri
// ↓ memuat contoh semua font untuk tombol coba font
export const intipSemua = () => HURUF_PILIHAN.forEach((h) => { daftarkan(h.timbul); daftarkan(h.miring) })
