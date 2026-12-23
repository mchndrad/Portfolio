// BERKAS INI: tautan antar halaman lewat pintu lift

import { alamat } from '../rute.js'    // pembuat alamat halaman
import { useWeb } from '../konteks.js' // data bersama (bahasa dan lainnya)

// tautan antar halaman, tetap bisa dibuka di tab baru
export default function Tautan({ ke, ruang, children, ...sisa }) { // link antar halaman: ke = halaman, ruang = ruang tujuan
  const { pergi } = useWeb()   // fungsi pindah halaman
  return (                     // yang ditampilkan
    <a                         // link biasa supaya tetap bisa dibuka di tab baru
      href={alamat(ke, ruang)} // alamat tujuannya
      {...sisa}                // sisipkan pengaturan tambahan kalau ada
      onClick={(e) => {        // saat diklik
        // ↓ kalau pakai Ctrl, Cmd, atau Shift, biarkan browser yang mengurus
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
        e.preventDefault() // cegah halaman dimuat ulang
        sisa.onClick?.(e)  // jalankan tugas tambahan kalau ada
        pergi(ke, ruang)   // pindah dengan gerakan lift
      }}>{/* akhir dari: saat diklik */}
      {/* ↓ tulisan di dalam link */}
      {children}
    </a> // akhir dari: link biasa supaya tetap bisa dibuka di tab baru
  )      // akhir dari: yang ditampilkan
}        // akhir dari: link antar halaman
