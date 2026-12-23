// BERKAS INI: pengatur utama: pindah halaman, bahasa, pintu lift, dan ukuran teks supaya muat di layar

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react' // alat bawaan React
import { Konteks } from './konteks.js'            // wadah data bersama
import { baca, tulis } from './rute.js'           // baca dan tulis alamat halaman
import { HALAMAN, UI } from './isi/umum.js'       // daftar halaman dan teks tombol
import { PROYEK } from './isi/proyek.js'          // isi semua proyek
import { PENGALAMAN } from './isi/pengalaman.js'  // isi semua pengalaman
import { Mesin } from './tiga/mesin.js'           // mesin dunia 3D
import Navbar from './komponen/Navbar.jsx'        // menu di bagian atas
import Pintu from './komponen/Pintu.jsx'          // pintu lift saat pindah halaman
import Penunjuk from './komponen/Penunjuk.jsx'    // tombol lift naik turun di halaman Proyek dan Pengalaman
import Cuplikan from './komponen/Cuplikan.jsx'    // jendela untuk melihat gambar proyek
import Beranda from './halaman/Beranda.jsx'       // halaman Beranda
import Proyek from './halaman/Proyek.jsx'         // halaman Proyek
import Pengalaman from './halaman/Pengalaman.jsx' // halaman Pengalaman
import Kontak from './halaman/Kontak.jsx'         // halaman Kontak
// ↓ tombol coba font, hanya ada saat web dikerjakan di komputer
import PilihHuruf, { ADA_PEMILIH, hurufTersimpan } from './komponen/PilihHuruf.jsx'
import { pasangHuruf, hurufAwal } from './huruf.js' // pemasang font
import { hitungNaik, rapikanJudul, susunKata } from './gerakTeks.js' // gerakan teks dan perapi judul

const ISI = { beranda: Beranda, proyek: Proyek, pengalaman: Pengalaman, kontak: Kontak } // pasangan nama halaman dengan isinya
const DAFTAR = { proyek: PROYEK, pengalaman: PENGALAMAN }    // halaman yang punya daftar ruang
const tunggu = (ms) => new Promise((r) => setTimeout(r, ms)) // menunggu sekian milidetik
const bingkai = () => new Promise((r) => requestAnimationFrame(() => r())) // menunggu satu bingkai gambar
const uji = /[?&]uji/.test(location.search)                  // benar kalau alamatnya berisi ?uji, dipakai untuk pengecekan
const lantai = (hal) => HALAMAN.findIndex((h) => h.id === hal) // nomor urut lantai sebuah halaman

function bahasaAwal() {                       // menentukan bahasa saat web pertama dibuka
  try {                                       // coba baca pilihan bahasa yang tersimpan
    const s = localStorage.getItem('bahasa'); // pilihan bahasa dari kunjungan sebelumnya
    if (s === 'id' || s === 'en') return s    // pakai kalau isinya id atau en
  // ↓ kalau browser melarang penyimpanan, lanjut saja
  } catch { /* tidak ada penyimpanan */ }
  return 'id' // bahasa bawaan. Ganti jadi 'en' kalau mau mulai dari bahasa Inggris
}             // akhir dari: menentukan bahasa saat web pertama dibuka

export default function App() {                    // bagian paling luar dari seluruh web
  const [rute, setRute] = useState(baca)           // halaman dan ruang yang sedang dibuka
  const [bahasa, setBahasa] = useState(bahasaAwal) // bahasa yang sedang dipakai
  // ↓ keadaan pintu lift: tertutup atau tidak, tujuan, dan kemajuan memuat
  const [pintu, setPintu] = useState({ tutup: true, ke: rute.hal, muat: 0.05, awal: true, jalan: false })
  const [huruf, setHuruf] = useState(hurufTersimpan) // font yang sedang dipakai
  const [ruangKe, setRuangKe] = useState(0)          // nomor ruang yang sedang dilihat
  const [cuplikan, setCuplikan] = useState(null)     // gambar proyek yang sedang dibuka, null berarti tidak ada
  const kanvas = useRef(null)                        // penunjuk ke bidang gambar 3D
  const mesin = useRef(null)                         // penunjuk ke mesin 3D
  const antre = useRef(0)                            // nomor antrean supaya perpindahan lama yang telat diabaikan
  const ukuran = useRef('')                          // tanda ukuran terakhir kali teks diatur
  const lalu = useRef({ hal: null, bahasa: null })   // halaman dan bahasa terakhir yang selesai dimuat
  const sibuk = useRef(false)                        // benar selama pergantian bahasa masih berjalan
  const memasang = useRef(false)                     // benar selama font sedang dipasang
  const ingin = useRef(huruf)                        // font yang diinginkan pengunjung
  const terpasang = useRef(huruf)                    // font yang benar benar sudah terpasang
  const [kabar, setKabar] = useState('')             // kabar pemasangan font: muat, jadi, atau gagal

  const t = useCallback((q) => (typeof q === 'string' ? q : q?.[bahasa]), [bahasa]) // mengambil teks sesuai bahasa yang dipilih

  // nomor bagian dari nama ruang
  const nomor = useCallback((hal, ruang) => { // mencari nomor ruang dari namanya
    const i = DAFTAR[hal]?.findIndex((d) => d.id === ruang) ?? -1 // cari letaknya di daftar proyek atau pengalaman
    return i < 0 ? 0 : i + 1                  // 0 berarti bagian pembuka, 1 berarti ruang pertama
  }, [])                                      // dibuat sekali saja

  // mesin 3D dibuat sekali
  useEffect(() => {                                        // menyalakan mesin 3D saat web pertama dibuka
    let batal = false                                      // jadi benar kalau halaman ditutup sebelum selesai
    try {                                                  // coba nyalakan 3D
      const m = new Mesin(kanvas.current)                  // buat mesin 3D di bidang gambar
      mesin.current = m                                    // simpan supaya bisa dipakai bagian lain
      m.gagal = () => {                                    // yang dilakukan kalau 3D tiba tiba mati
        document.documentElement.classList.add('tanpa3d'); // tampilkan versi tanpa 3D
        document.documentElement.classList.remove('timbul3d') // pakai judul biasa, bukan judul 3D
      }                                                    // akhir dari: yang dilakukan kalau 3D tiba tiba mati
      m.ubah = (n) => setRuangKe(n)                        // catat nomor ruang setiap kali pengunjung pindah ruang
      if (!uji) {                                          // gerakan teks dimatikan saat pengecekan
        m.saatMasuk = (el) => {                            // yang dilakukan saat sebuah ruang muncul
          susunKata(el.querySelector('.tempat'));          // nama tempat disusun dari huruf acak
          hitungNaik(el.querySelector('.panel.aktif'))     // angka berhitung naik
        }                                                  // akhir dari: yang dilakukan saat sebuah ruang muncul
        m.saatPanel = hitungNaik                           // angka berhitung naik juga saat ganti tab
      }                                                    // akhir dari: gerakan teks dimatikan saat pengecekan
      m.saatKena = (url) => {                              // yang dilakukan saat benda 3D yang punya link diklik
        const a = document.createElement('a');             // buat link sementara
        a.href = url;                                      // alamat tujuannya
        a.target = '_blank';                               // buka di tab baru
        a.rel = 'noopener';                                // supaya tab baru tidak bisa mengendalikan web ini
        a.click()                                          // klik link itu
      }                                                    // akhir dari: yang dilakukan saat benda 3D yang punya link diklik
      const siap = Promise.resolve(hurufAwal.siap)         // tunggu font selesai dimuat
        .then(() => m.siap((v) => setPintu((p) => ({ ...p, muat: v })))) // siapkan 3D sambil mengisi garis kemajuan
      // ↓ paling lama 25 detik, supaya pintunya tidak tertutup terus kalau internetnya macet
      const batas = tunggu(25000).then(() => { throw new Error('Berkas 3D terlalu lama diunduh') })
      Promise.race([siap, batas])                          // mana yang lebih dulu
        .then(() => { if (!batal) setPintu((p) => ({ ...p, siap: true, muat: 1 })) }) // tandai semuanya sudah siap
        .catch((e) => {                                    // kalau tetap gagal diunduh
          if (batal) return                                // web sudah ditutup, tidak perlu apa apa
          console.error(e)                                 // catat kesalahannya di alat pengembang browser
          m.gagal()                                        // tampilkan versi tanpa 3D
          m.lepas()                                        // lepaskan mesin 3D dari memori
          mesin.current = null                             // tandai tidak ada mesin 3D
          setPintu((p) => ({ ...p, tutup: false }))        // buka pintunya supaya isi tetap bisa dibaca
        })                                                 // akhir dari: kalau tetap gagal diunduh
    } catch (e) {                                          // kalau 3D gagal menyala
        console.error(e)                                   // catat kesalahannya di alat pengembang browser
        document.documentElement.classList.add('tanpa3d')  // tampilkan versi tanpa 3D
        setPintu((p) => ({ ...p, tutup: false }))          // buka pintunya supaya isi tetap bisa dibaca
    }                                                      // akhir dari: kalau 3D gagal menyala
    return () => {                                         // yang dibereskan saat web ditutup
      batal = true;                                        // tandai sudah batal
      mesin.current?.lepas();                              // lepaskan semua benda 3D dari memori
      mesin.current = null                                 // kosongkan penunjuknya
    }                                                      // akhir dari: yang dibereskan saat web ditutup
  }, [])                                                   // dijalankan sekali saja

  const sidik = useCallback(() => [                // tanda ukuran layar dan semua kotak teks, untuk tahu ada yang berubah atau tidak
    innerWidth, mesin.current?.k.clientHeight,     // lebar layar dan tinggi gambar 3D
    // ↓ ukuran judul, tombol tab, dan kotak tanpa tab. Kotak yang punya tab dilewati karena tingginya ikut tab yang sedang terbuka
    ...[...document.querySelectorAll('.layar,.blok,.blok h1,.blok h2,.blok [data-tab]')]
      .filter((e) => !(e.classList.contains('blok') && e.querySelector('[data-panel]'))) // lewati kotak yang punya tab
      .map((e) => `${e.offsetWidth}/${e.offsetHeight}`) // lebar dan tingginya
  ].join(), [])                                    // dibuat sekali saja

  const aturPadat = useCallback(() => {            // mengatur ukuran teks supaya selalu muat di layar
    const m = mesin.current                        // mesin 3D
    if (!m) { rapikanJudul(); return }             // tanpa 3D cukup rapikan judulnya
    const tegak = document.documentElement.classList.contains('tegak') // benar kalau layarnya tegak seperti HP
    document.documentElement.classList.add('ukur') // matikan gerakan sebentar selama mengukur
    const ruangTeks = (l) => {                     // menghitung tinggi ruang yang boleh diisi teks
      const g = getComputedStyle(l);               // ambil aturan tampilannya
      // ↓ tinggi layar dikurangi jarak atas dan bawah
      return l.offsetHeight - parseFloat(g.paddingTop) - parseFloat(g.paddingBottom) - 4
    }                                                      // akhir dari: menghitung tinggi ruang yang boleh diisi teks
    document.querySelectorAll('.blok')                     // cari semua kotak teks
      .forEach((b) => {                                    // kerjakan satu per satu
        const s = b.closest('section'),                    // ruang tempat kotak ini berada
          panel = [...b.querySelectorAll('[data-panel]')], // semua isi tab di kotak ini
          bagian = panel.length ? panel : [b]              // kalau tidak ada tab, ukur kotaknya langsung
        b.classList.remove('padat', 'padat2', 'padat3')    // hapus tingkat kepadatan yang lama
        bagian.forEach((e) => {                            // untuk setiap isi tab
          e.classList.remove('pangkas', 'pangkas2', 'pangkas3'); // hapus tanda pangkas yang lama
          e.style.fontSize = ''                            // kembalikan ukuran huruf
        })                                                 // akhir dari: untuk setiap isi tab
        // ↓ batas tinggi teks: di HP teks berhenti sebelum gambar 3D, di layar lebar setinggi layar
        const batas = tegak ? m.batasTeks(b.classList.contains('pembuka')) - b.getBoundingClientRect().top + b.closest('.layar').getBoundingClientRect().top : ruangTeks(b.closest('.layar'))
        // tinggi yang sebenarnya, dihitung untuk tiap babak
        const lama = s.dataset.babak                        // ingat tab yang sedang terbuka
        const tinggi = (e) => {                             // mengukur tinggi satu isi tab
          if (e === b) return b.scrollHeight                // kotak tanpa tab diukur langsung
          s.dataset.babak = e.dataset.panel                 // buka tab itu sebentar supaya bisa diukur
          return e.offsetTop - b.offsetTop + e.offsetHeight // tinggi dari atas kotak sampai bawah tab
        }                                                   // akhir dari: mengukur tinggi satu isi tab
        const lebih = () => bagian.filter((e) => tinggi(e) > batas) // daftar isi yang masih kelebihan tinggi
        // Isi yang tidak muat dirapatkan bertahap. Hurufnya dikecilkan sedikit dulu, lalu isi tambahan disimpan
        // hanya di babak yang kepanjangan, dan baru setelah itu hurufnya dirapatkan lagi.
        rapikanJudul(b)                                     // rapikan judul dulu
        if (lebih().length) { b.classList.add('padat'); rapikanJudul(b) } // kalau kelebihan, rapatkan jaraknya
        lebih().forEach((e) => e.classList.add('pangkas'))  // masih kelebihan: sembunyikan bagian bertanda "lebih"
        lebih().forEach((e) => e.classList.add('pangkas2')) // masih kelebihan: sembunyikan bagian bertanda "lebih2"
        // ↓ masih kelebihan: rapatkan dan kecilkan lagi dua tingkat
        for (const k of ['padat2', 'padat3']) if (lebih().length) { b.classList.add(k); rapikanJudul(b) }
        // jalan terakhir untuk layar yang benar benar kecil
        lebih().forEach((e) => e.classList.add('pangkas3'))  // masih kelebihan: sembunyikan bagian bertanda "lebih3"
        lebih().forEach((e) => {                             // cara terakhir: kecilkan hurufnya sedikit demi sedikit
          const asli = parseFloat(getComputedStyle(e).fontSize) // ukuran huruf sekarang
          for (const k of [0.97, 0.94, 0.91, 0.88]) {        // coba kecilkan 3, 6, 9, lalu 12 persen
            e.style.fontSize = `${(asli * k).toFixed(1)}px`; // pasang ukurannya
            if (tinggi(e) <= batas) return                   // berhenti begitu sudah muat
          }                                                  // akhir dari: coba kecilkan 3, 6, 9, lalu 12 persen
        })                                                   // akhir dari: cara terakhir
        // yang ternyata masih muat dikembalikan
        // ↓ kalau ternyata masih ada tempat, munculkan lagi yang tadi disembunyikan
        if (!b.classList.contains('padat2')) for (const k of ['pangkas2', 'pangkas']) bagian.filter((e) => e.classList.contains(k))
          .forEach((e) => {                           // kerjakan satu per satu
            e.classList.remove(k);                    // coba munculkan
            if (tinggi(e) > batas) e.classList.add(k) // sembunyikan lagi kalau ternyata tidak muat
          })                                          // akhir dari: kerjakan satu per satu
        // kalau masih ada sisa tempat, huruf di babak itu dibesarkan sedikit supaya tidak kosong
        // ↓ kalau tempatnya masih longgar, besarkan hurufnya (kecuali di pembuka)
        if (!b.classList.contains('pembuka')) bagian.forEach((e) => {
          if (e.style.fontSize) return                      // lewati yang tadi sudah dikecilkan
          const asli = parseFloat(getComputedStyle(e).fontSize) // ukuran huruf sekarang
          for (const k of [1.18, 1.14, 1.1, 1.06, 1.03]) {  // coba besarkan mulai dari 18 persen
            e.style.fontSize = `${(asli * k).toFixed(1)}px` // pasang ukurannya
            if (tinggi(e) <= batas * 0.97) return           // berhenti di ukuran terbesar yang masih muat
          }                                                 // akhir dari: coba besarkan mulai dari 18 persen
          e.style.fontSize = ''                             // tidak ada yang muat, kembali ke ukuran semula
        })                                                  // akhir dari: kalau tempatnya masih longgar, besarkan hurufnya 
        s.dataset.babak = lama                              // buka lagi tab yang tadi terbuka
      })                                                    // akhir dari: kerjakan satu per satu
    m.susunJudul()                                          // susun ulang judul 3D mengikuti ukuran baru
    document.documentElement.classList.add('diam')          // huruf kembali ke keadaan semula tanpa gerakan
    document.documentElement.classList.remove('ukur')       // selesai mengukur
    void document.documentElement.offsetHeight              // minta browser menerapkannya sekarang juga
    document.documentElement.classList.remove('diam')       // nyalakan lagi gerakannya
    ukuran.current = sidik()                                // catat ukuran hasilnya
  }, [sidik])                                               // dibuat sekali saja

  // siapkan dunia tiap ganti halaman atau bahasa
  useLayoutEffect(() => {                              // dijalankan tiap kali halaman atau bahasa berubah
    const m = mesin.current                            // mesin 3D
    document.documentElement.lang = bahasa             // beri tahu browser bahasa yang dipakai
    document.title = HALAMAN.find((h) => h.id === rute.hal).judul[bahasa] // ganti judul di tab browser
    document.documentElement.dataset.hal = rute.hal    // tandai halaman yang sedang dibuka
    if (!m || !pintu.siap) return                      // tunggu dulu kalau 3D belum siap
    const sama = lalu.current.hal === rute.hal         // benar kalau halamannya sama (hanya ganti bahasa)
    if (sama && lalu.current.bahasa === bahasa) return // tidak ada yang berubah, tidak perlu apa apa
    const i = sama ? Math.round(m.S.P) : nomor(rute.hal, rute.ruang) // ruang yang harus dituju
    lalu.current = { hal: rute.hal, bahasa }           // catat keadaan terbaru
    const no = ++antre.current                         // ambil nomor antrean baru
      ;                                                // penutup bagian di atas
    (async () => {                                     // kerjakan berurutan
      m.jeda = true                                    // tahan gambar 3D sebentar
      clearTimeout(m.q)                                // batalkan pekerjaan yang masih menunggu
      m.ukur()                                         // ukur ukuran layar
      await m.muat(rute.hal, bahasa, i)                // muat ruang 3D halaman ini
      if (no !== antre.current) return                 // berhenti kalau pengunjung sudah pindah lagi
      m.ukurSeksi()                                    // ukur letak tiap ruang
      if (!sama) {                                     // kalau pindah halaman
        m.S.masuk = 0;                                 // mulai dari keadaan belum masuk
        m.S.datang = 0;                                // keretanya datang lagi dari awal
        // ↓ langsung ke ruang yang dituju atau ke paling atas
        i ? m.gulirKe(i, 0, false) : scrollTo({ top: 0, behavior: 'instant' })
      }                                                   // akhir dari: kalau pindah halaman
      aturPadat()                                         // atur ukuran teks
      setRuangKe(i)                                       // catat nomor ruang
      m.pergi = false                                     // perpindahan sudah selesai
      if (!uji) {                                         // lewati waktu tunggu saat pengecekan
        if (!sama) {                                      // kalau pindah halaman
          await m.hangat();                               // gambar dulu di belakang layar supaya tidak tersendat
          await tunggu(m.tenang.matches ? 0 : 60)         // tunggu 60 milidetik sebelum pintu dibuka
        }                                                 // akhir dari: kalau pindah halaman
        if (no !== antre.current) return                  // berhenti kalau pengunjung sudah pindah lagi
      }                                                   // akhir dari: lewati waktu tunggu saat pengecekan
      m.ukurSeksi()                                       // ukur lagi letak tiap ruang
      if (sidik() !== ukuran.current) aturPadat()         // atur lagi ukuran teks, hanya kalau ada yang berubah
      m.jeda = false                                      // jalankan lagi gambar 3D
      setPintu((p) => ({ ...p, tutup: false }))           // buka pintu lift
      document.documentElement.classList.add('mulai')     // tandai web sudah mulai
      if (!uji) {                                         // bagian ini dilewati saat pengecekan
        await tunggu(sama || m.tenang.matches ? 30 : 160) // tunggu pintu mulai terbuka
        if (no !== antre.current) return                  // berhenti kalau pengunjung sudah pindah lagi
        m.terbuka = true                                  // munculkan judul dan teks
        // ↓ ukur sekali lagi setelah semua gerakan selesai. Di landing page lebih lama karena menunggu nama diantar kereta
        const lagi = () => {                       // tugas mengukur sekali lagi
          if (no !== antre.current) return         // berhenti kalau pengunjung sudah pindah lagi
          if (m.sibuk()) { setTimeout(lagi, 250); return } // sedang digulir, tunggu dulu supaya tidak tersendat
          m.ukurSeksi()                            // ukur letak tiap ruang
          if (sidik() !== ukuran.current) aturPadat() // atur ukuran teks, hanya kalau memang ada yang berubah
        }                                          // akhir dari: tugas mengukur sekali lagi
        setTimeout(lagi, rute.hal === 'beranda' && !i ? 2700 : 1100) // jalankan setelah gerakannya selesai
        setTimeout(() => { if (no === antre.current) m.antre() }, 900) // siapkan ruang yang belum sempat disiapkan
        // ↓ matikan gerakan pintu setelah terbuka penuh
        setTimeout(() => { if (no === antre.current) setPintu((p) => ({ ...p, jalan: false })) }, 700)
      }                                            // akhir dari: bagian ini dilewati saat pengecekan
      window.__siap = `${rute.hal}-${bahasa}`      // tanda untuk pengecekan bahwa halaman sudah siap
    })()                                           // langsung dijalankan
  }, [rute, bahasa, pintu.siap, nomor, aturPadat, sidik]) // dijalankan lagi hanya kalau salah satu ini berubah

  useEffect(() => {      // mengukur ulang saat ukuran layar berubah
    const f = () => {    // tugas pengukurannya
      clearTimeout(f.t); // batalkan yang masih menunggu
      // ↓ tunggu 160 milidetik supaya tidak mengukur terus menerus
      f.t = setTimeout(() => {                       // jadwalkan
        const m = mesin.current                      // mesin 3D
        if (m && sidik() === ukuran.current) return  // tidak ada yang berubah, misalnya cuma bilah alamat HP yang hilang
        if (m?.sibuk()) { f(); return }              // sedang digulir, tunggu dulu supaya tidak tersendat
        m?.ukurSeksi()                               // ukur letak tiap ruang
        aturPadat()                                  // atur ukuran teks
      }, 160)                                        // akhir dari: jadwalkan
    }                                             // akhir dari: tugas pengukurannya
    addEventListener('resize', f)                 // jalankan saat jendela diubah ukurannya
    document.fonts?.ready.then(f)                 // jalankan juga setelah semua font selesai dimuat
    return () => removeEventListener('resize', f) // lepaskan saat tidak dipakai lagi
  }, [aturPadat, sidik])                          // dipasang ulang hanya kalau pengatur teksnya berubah

  const pergi = useCallback(async (hal, ruang = '', catat = true) => { // pindah ke halaman atau ruang lain
    const m = mesin.current               // mesin 3D
    if (hal === rute.hal) {               // kalau tujuannya masih di halaman yang sama
      if (catat) tulis(hal, ruang)        // tulis alamat barunya
      if (m) m.gulirKe(nomor(hal, ruang)) // gulir ke ruang yang dituju
        else document.getElementById(ruang)?.scrollIntoView() // tanpa 3D pakai gulir bawaan browser
      return                              // selesai
    }                                     // akhir dari: kalau tujuannya masih di halaman yang sama
    if (m && !uji) {                      // kalau pindah halaman dan 3D menyala
      // tulisan keluar dulu, lalu pintunya menutup sambil liftnya mulai jalan
      m.arah = lantai(hal) > lantai(rute.hal) ? 1 : -1 // 1 berarti lift turun, -1 berarti lift naik
      m.terbuka = false                                // sembunyikan judul dan teks
      m.pergi = true                                   // mulai gerakan pergi
      // ↓ tutup pintu lift
      setPintu({ tutup: true, ke: hal, awal: false, siap: true, muat: 1, jalan: true, arah: m.arah > 0 ? 'turun' : 'naik' })
      await tunggu(m.tenang.matches ? 120 : 540) // tunggu pintunya tertutup, 540 milidetik
    }                                            // akhir dari: kalau pindah halaman dan 3D menyala
    if (catat) tulis(hal, ruang)                 // tulis alamat barunya
    setRuangKe(nomor(hal, ruang))                // catat ruang yang dituju
    setRute({ hal, ruang })                      // ganti isi halamannya
    if (!m) scrollTo(0, 0)                       // tanpa 3D langsung kembali ke atas
  }, [rute, nomor])                              // dibuat ulang hanya kalau halamannya berubah

  useEffect(() => {                        // mengurus tombol kembali dan maju di browser
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual' // posisi gulir diatur sendiri, bukan oleh browser
    const f = () => { const r = baca(); pergi(r.hal, r.ruang, false) } // baca alamatnya lalu pindah ke sana
    addEventListener('popstate', f)        // jalankan saat tombol kembali atau maju ditekan
    addEventListener('hashchange', f)      // jalankan saat bagian # di alamat berubah
    return () => {                         // yang dibereskan saat tidak dipakai lagi
      removeEventListener('popstate', f);  // lepaskan pendengar tombol kembali
      removeEventListener('hashchange', f) // lepaskan pendengar tanda #
    }                                      // akhir dari: yang dibereskan saat tidak dipakai lagi
  }, [pergi])                              // dipasang ulang hanya kalau fungsi pindahnya berubah

  // tulisan turun sebentar, isinya diganti, lalu muncul lagi
  const kedip = useCallback(async (ganti) => {   // sembunyikan teks sebentar, lakukan pergantian, lalu tampilkan lagi
    const m = mesin.current                      // mesin 3D
    if (sibuk.current) return                    // abaikan kalau pergantian sebelumnya belum selesai
    sibuk.current = true                         // tandai sedang sibuk
    try {                                        // mulai pergantian
      if (m && !uji) {                           // kalau 3D menyala
        m.arah = 1;                              // arah gerak ke bawah
        m.terbuka = false;                       // sembunyikan judul dan teks
        await tunggu(m.tenang.matches ? 0 : 330) // tunggu 330 milidetik sampai teksnya hilang
      }                                          // akhir dari: kalau 3D menyala
      await ganti(m)                             // lakukan pergantiannya
    } finally { sibuk.current = false }          // tandai sudah tidak sibuk
  }, [])                                         // dibuat sekali saja

  const gantiBahasa = useCallback((b) => { // mengganti bahasa
    if (b === bahasa) return               // abaikan kalau bahasanya sama
    kedip(() => setBahasa(b))              // ganti bahasa sambil teksnya berkedip halus
    // ↓ simpan pilihan bahasa untuk kunjungan berikutnya
    try { localStorage.setItem('bahasa', b) } catch { /* tidak apa apa */ }
  }, [bahasa, kedip]) // dibuat ulang hanya kalau bahasanya berubah

  // pencetan terakhir selalu menang, dan kalau berkasnya gagal dimuat, webnya kembali ke pilihan sebelumnya
  const gantiHuruf = useCallback(async (id) => { // mengganti font, hanya dipakai saat web dikerjakan di komputer
    ingin.current = id                           // catat font yang diinginkan
    setHuruf(id)                                 // tandai pilihannya di tombol
    // ↓ simpan pilihannya
    try { localStorage.setItem('huruf', id) } catch { /* tidak apa apa */ }
    if (memasang.current) return                    // kalau masih memasang, tunggu giliran
    memasang.current = true                         // tandai sedang memasang
    setKabar('muat')                                // tampilkan kabar sedang dipasang
    const m = mesin.current                         // mesin 3D
    let kabar = 'jadi'                              // kabar akhirnya, anggap berhasil dulu
    try {                                           // mulai memasang
      if (m && !uji) {                              // kalau 3D menyala
        m.arah = 1;                                 // arah gerak ke bawah
        m.terbuka = false;                          // sembunyikan judul dan teks
        await tunggu(m.tenang.matches ? 0 : 330)    // tunggu teksnya hilang
      }                                             // akhir dari: kalau 3D menyala
      while (ingin.current !== terpasang.current) { // ulangi sampai font terpasang sama dengan yang diinginkan
        const q = ingin.current                     // font yang sedang dikerjakan
        try {                                       // coba pasang
          await pasangHuruf(q);                     // muat dan pasang fontnya
          terpasang.current = q;                    // catat sudah terpasang
          kabar = 'jadi'                            // kabar berhasil
        } catch (e) {                               // kalau gagal
            console.error(e)                        // catat kesalahannya
            kabar = 'gagal'                         // kabar gagal
            if (ingin.current === q) {              // kalau pengunjung belum memilih font lain
              ingin.current = terpasang.current;    // kembali ke font sebelumnya
              setHuruf(terpasang.current)           // kembalikan tanda di tombol
            }                                       // akhir dari: kalau pengunjung belum memilih font lain
        }                                           // akhir dari: kalau gagal
      }                                             // akhir dari: ulangi sampai font terpasang sama dengan yang diinginkan
      if (m) { m.bangunUlang(); m.ukurSeksi() }     // bangun ulang semua ruang dengan font baru
      aturPadat()                                   // atur ulang ukuran teks
    } finally {                                     // dijalankan berhasil ataupun gagal
        if (m) { m.terbuka = true; m.antre() }      // tampilkan lagi judul dan teks
        memasang.current = false                    // tandai sudah selesai memasang
        setKabar(kabar)                             // tampilkan kabar akhirnya
    }                                               // akhir dari: dijalankan berhasil ataupun gagal
  }, [aturPadat])                                   // dibuat ulang hanya kalau pengatur teksnya berubah

  const nilai = useMemo(() => ({                     // data bersama yang bisa dipakai semua bagian web
    t, bahasa, gantiBahasa, pergi, rute, bukaGambar: setCuplikan, // penerjemah teks, bahasa, pindah halaman, dan pembuka gambar
    keBabak: (i, b) => mesin.current?.gulirKe(i, b), // gulir ke ruang dan tab tertentu
  }), [t, bahasa, gantiBahasa, pergi, rute])         // dibuat ulang hanya kalau isinya berubah

  const Isi = ISI[rute.hal] // isi halaman yang sedang dibuka
  return (                  // susunan tampilan web dari belakang ke depan
    // ↓ bagikan data ke semua bagian di dalamnya
    <Konteks.Provider value={nilai}>
      {/* ↓ link tersembunyi untuk pengguna papan ketik, langsung ke isi */}
      <a className="lewati" href="#isi" onClick={(e) => {
        e.preventDefault();                     // cegah browser melompat sendiri
        document.getElementById('isi')?.focus() // pindahkan fokus ke isi halaman
      }}>{/* akhir dari: link tersembunyi untuk pengguna papan ketik, langsung ke isi */}
        {/* ↓ tulisan link itu */}
        {t(UI.lewati)}
      </a>{/* akhir dari: link tersembunyi untuk pengguna papan ketik, langsung ke isi */}
      {/* ↓ bidang gambar 3D di paling belakang */}
      <canvas ref={kanvas} className="kanvas" aria-hidden="true" />
      {/* ↓ menu di atas */}
      <Navbar />
      {/* ↓ isi halaman */}
      <main id="isi" tabIndex={-1} key={rute.hal}><Isi /></main>
      {/* ↓ tombol lift, hanya di Proyek dan Pengalaman */}
      {DAFTAR[rute.hal] && <Penunjuk key={`lift-${rute.hal}`} daftar={DAFTAR[rute.hal]} ke={Math.min(ruangKe, DAFTAR[rute.hal].length)} />}
      {/* ↓ jendela gambar, hanya kalau sedang dibuka */}
      {cuplikan && <Cuplikan {...cuplikan} tutup={() => setCuplikan(null)} />}
      {/* ↓ tombol coba font, tidak ikut di web yang sudah jadi */}
      {ADA_PEMILIH && <PilihHuruf huruf={huruf} ganti={gantiHuruf} kabar={kabar} />}
      {/* ↓ pintu lift */}
      <Pintu {...pintu} />
    </Konteks.Provider> // akhir dari: bagikan data ke semua bagian di dalamnya
  )                     // akhir dari: susunan tampilan web dari belakang ke depan
}                       // akhir dari: bagian paling luar dari seluruh web
