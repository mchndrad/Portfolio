// BERKAS INI: pintu lift yang menutup saat pindah halaman

import { useWeb } from '../konteks.js'             // data bersama (bahasa dan lainnya)
import { HALAMAN, NAMA, UI } from '../isi/umum.js' // daftar halaman, nama, dan teks tombol

// pintu lift yang menutup dan membuka tiap pindah halaman.
// Lewat jendelanya kelihatan dinding tambang yang bergerak, naik atau turun.
// ↓ pintu lift yang menutup saat pindah halaman
export default function Pintu({ tutup, ke, muat, siap, awal, arah = 'turun', jalan = true }) {
  const { t } = useWeb()                                // penerjemah teks sesuai bahasa
  const nama = t(HALAMAN.find((h) => h.id === ke).nama) // nama halaman tujuan
  return (                                              // yang ditampilkan
    // ↓ wadah pintu, gayanya berubah saat tertutup dan bergerak
    <div className={`pintu ${arah}${tutup ? ' tutup' : ''}${jalan ? ' jalan' : ''}`} aria-hidden={!tutup}>
      {/* ↓ dua daun pintu, kiri dan kanan, masing masing berjendela */}
      {['kiri', 'kanan'].map((s) => <div key={s} className={`daun ${s}`}><div className="jendela"><i /></div></div>)}
      {/* ↓ papan lampu di tengah */}
      <div className="lampu" role="status">
        {/* ↓ tulisan kecil: memuat, turun ke, atau naik ke */}
        <span>{awal ? t(siap ? UI.selamat : UI.muat) : t(arah === 'naik' ? UI.naik : UI.menuju)}</span>
        {/* ↓ tulisan besar: nama saat pertama dibuka, lalu nama halaman tujuan */}
        <b>{awal ? NAMA.sapa : nama}</b>
        {/* ↓ garis kemajuan saat pertama dibuka, lalu titik lantai */}
        {awal ? <i className="muat" style={{ transform: `scaleX(${muat})` }} /> : <ol aria-hidden="true">
          {/* ↓ satu titik untuk tiap halaman, yang dituju menyala */}
          {HALAMAN.map((h) => <li key={h.id} className={h.id === ke ? 'nyala' : ''} />)}
        </ol>}{/* akhir dari: garis kemajuan saat pertama dibuka, lalu titik lantai */}
      </div>{/* akhir dari: papan lampu di tengah */}
    </div> // akhir dari: wadah pintu, gayanya berubah saat tertutup dan bergerak
  )        // akhir dari: yang ditampilkan
}          // akhir dari: pintu lift yang menutup saat pindah halaman
