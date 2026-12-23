// BERKAS INI: efek kaca (liquid glass) di menu atas

import { useLayoutEffect, useRef, useState } from 'react' // alat bawaan React

// Lapisan liquid glass untuk papan menu.
// Di Chrome, Edge, dan sejenisnya, pemandangan di belakang kaca benar benar dibiaskan di tepinya.
// Safari dan Firefox belum bisa membiaskan, jadi di sana kacanya memakai buram biasa dari gaya.css.
// ↓ benar kalau browsernya sanggup menampilkan efek ini
const BISA = !!navigator.userAgentData?.brands?.some((b) => b.brand === 'Chromium')
  && !matchMedia('(hover: none) and (pointer: coarse)').matches // di HP tidak dipakai karena berat, cukup kaca buram biasa
// ↓ 46 = kekuatan bias di tepi kaca, dalam piksel. Makin besar makin melengkung
const BIAS = 46 // sekuat apa tepinya membiaskan, dalam piksel

// peta arah biasan: merah untuk mendatar, hijau untuk tegak, abu abu berarti diam
function petaKaca(w, h) {                                   // menggambar peta arah bias seukuran navbar
  const k = document.createElement('canvas'),               // kanvas tersembunyi
    x = k.getContext('2d'),                                 // alat gambarnya
    g = x.createImageData(k.width = w, k.height = h)        // gambar kosong selebar w dan setinggi h
  const r = h / 2, tepi = r * 0.86                          // jari jari ujung navbar dan lebar tepi yang membias
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { // untuk tiap titik di gambar
    const cx = Math.min(Math.max(i + 0.5, r), w - r), dx = i + 0.5 - cx, dy = j + 0.5 - r // jarak titik itu dari garis tengah
    // ↓ jarak lurusnya, dan seberapa jauh titik ini dari tepi
    const jarak = Math.hypot(dx, dy) || 1, dalam = Math.max(0, r - jarak)
    // ↓ makin dekat tepi makin kuat, melengkung seperti tetes air
    const u = Math.max(0, 1 - dalam / tepi), f = 1 - Math.sqrt(1 - Math.min(1, u) ** 2.4) // lengkung seperti tetes air
    const n = (j * w + i) * 4                        // letak titik ini di data gambar
    g.data[n] = 127.5 - (dx / jarak) * f * 127.5     // warna merah menyimpan geseran kiri dan kanan
    g.data[n + 1] = 127.5 - (dy / jarak) * f * 127.5 // warna hijau menyimpan geseran atas dan bawah
    g.data[n + 2] = 128                              // warna biru tidak dipakai
    g.data[n + 3] = 255                              // tidak tembus pandang
  }                                                  // akhir dari: untuk tiap titik di gambar
  x.putImageData(g, 0, 0)                            // tulis semua titik ke kanvas
  return k.toDataURL()                               // jadikan alamat gambar
}                                                    // akhir dari: menggambar peta arah bias seukuran navbar

const SATU = {                                     // aturan mengambil satu warna saja dari gambar
  r: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', // hanya merah
  g: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', // hanya hijau
  b: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0'  // hanya biru
}                                                  // akhir dari: aturan mengambil satu warna saja dari gambar

export default function Kaca() {         // lapisan kaca di belakang isi navbar
  const w = useRef(null)                 // penunjuk ke lapisan kaca
  const [peta, setPeta] = useState(null) // ukuran dan gambar peta bias
  useLayoutEffect(() => {                // dijalankan setelah navbar tampil
    if (!BISA) return                    // browser lain cukup pakai kaca buram biasa
    const e = w.current                  // ambil lapisan kacanya
    const ukur = () => {                 // mengukur navbar
      const l = Math.round(e.offsetWidth), t = Math.round(e.offsetHeight) // lebar dan tingginya
      // ↓ buat peta baru hanya kalau ukurannya berubah
      if (l && t) setPeta((p) => (p?.l === l && p.t === t ? p : { l, t, url: petaKaca(l, t) }))
    }                                  // akhir dari: mengukur navbar
    ukur()                             // ukur sekarang
    const o = new ResizeObserver(ukur) // ukur lagi tiap kali ukurannya berubah
    o.observe(e)                       // mulai mengamati
    return () => o.disconnect()        // berhenti mengamati saat tidak dipakai
  }, [])                               // dipasang sekali saja
  return (                             // yang ditampilkan
    // ↓ pembungkus
    <>
      {/* ↓ lapisan kacanya */}
      <span ref={w} className={`kaca${peta ? ' bias' : ''}`} aria-hidden="true" />
      {/* ↓ kalau petanya sudah ada */}
      {peta && (
        // ↓ wadah saringan, tidak terlihat
        <svg className="kaca-saring" width="0" height="0" aria-hidden="true">
          {/* ↓ saringan yang membiaskan latar */}
          <filter id="bias-kaca" x="0" y="0" width={peta.l} height={peta.t} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            {/* ↓ masukkan peta bias */}
            <feImage href={peta.url} x="0" y="0" width={peta.l} height={peta.t} preserveAspectRatio="none" result="peta" />
            {/* ↓ haluskan sedikit latar di belakangnya */}
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="halus" />
            {/* tiap warna dibiaskan sedikit berbeda, jadi tepinya berpendar tipis seperti kaca asli */}
            {/* ↓ tiap warna dibiaskan beda sedikit supaya ada pelangi tipis di tepi */}
            {[['r', 1], ['g', 0.92], ['b', 0.84]].map(([c, s]) => [
              <feDisplacementMap     // geser latar mengikuti peta
                key={`d${c}`}        // nama unik untuk React
                in="halus"           // gambar yang digeser
                in2="peta"           // peta geserannya
                scale={BIAS * s}     // sejauh apa digeser
                xChannelSelector="R" // merah untuk kiri dan kanan
                yChannelSelector="G" // hijau untuk atas dan bawah
                result={`d${c}`} />, // nama hasilnya
              // ↓ ambil satu warna saja dari hasil geseran
              <feColorMatrix key={`w${c}`} in={`d${c}`} values={SATU[c]} result={c} />,
            ])}{/* akhir dari: tiap warna dibiaskan beda sedikit supaya ada pelangi tipis */}
            {/* ↓ gabungkan merah dan hijau */}
            <feBlend in="r" in2="g" mode="screen" result="rg" />
            {/* ↓ gabungkan dengan biru */}
            <feBlend in="rg" in2="b" mode="screen" result="rgb" />
            {/* ↓ warnanya dikuatkan 1,35 kali supaya kacanya hidup */}
            <feColorMatrix in="rgb" type="saturate" values="1.35" />
          </filter>{/* akhir dari: saringan yang membiaskan latar */}
        </svg> // akhir dari: wadah saringan, tidak terlihat
      )}{/* akhir dari: kalau petanya sudah ada */}
    </> // akhir dari: pembungkus
  )     // akhir dari: yang ditampilkan
}       // akhir dari: lapisan kaca di belakang isi navbar
