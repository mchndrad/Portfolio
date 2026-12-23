// BERKAS INI: kerangka satu ruang dan tab di dalamnya

import { useLayoutEffect, useRef } from 'react' // alat bawaan React
import { useWeb } from '../konteks.js'          // data bersama (bahasa dan lainnya)

// tulisan yang masuk dan keluar bertahap, urut dari atas ke bawah
// ↓ semua jenis baris yang muncul bergantian
const BARIS = '.ringkas,.plakat,.tempat,.peran,.tab,.tombol,.kecil,.bab,.pakai,.sambung,dl:not(.angka)>div,.angka>div,.kelompok>div,.arah>li,.riwayat>li,.indeks>li,.jalur>li,.tugas>li,.contoh>li,.bantu>li,.alat,.anak,p:not(.campur)'

// satu bagian = satu ruang di tambang. Isinya diam di layar selama babaknya berganti.
export function Ruang({ id, babak = 1, kelas = '', children }) { // satu ruang: id, jumlah tab, nama gaya, dan isinya
  const w = useRef(null)                         // penunjuk ke kotak teksnya
  useLayoutEffect(() => {                        // dijalankan setelah ruangnya tampil
    const beri = (l) => l.forEach((e, i) => {    // memberi nomor urut supaya barisnya muncul bergantian
      e.classList.add('brs');                    // tandai sebagai baris
      e.style.setProperty('--u', Math.min(i, 9)) // nomor urutnya, paling besar 9
    })                                           // akhir dari: memberi nomor urut supaya barisnya muncul bergantian
    // ↓ cari semua baris di ruang ini
    const semua = [...w.current.querySelectorAll(BARIS)].filter((e) => !e.parentElement.closest('.brs'))
    beri(semua.filter((e) => !e.closest('.panel'))) // beri nomor pada yang di luar tab
    // ↓ beri nomor sendiri pada isi tiap tab
    w.current.querySelectorAll('.panel').forEach((p) => beri(semua.filter((e) => p.contains(e))))
  })       // akhir dari: dijalankan setelah ruangnya tampil
  return ( // yang ditampilkan
    // ↓ ruangnya. Tingginya mengikuti jumlah tab supaya bisa digulir
    <section id={id} className={`ruang ${kelas}`} data-ruang data-babak-total={babak} data-babak="0" style={{ '--b': babak }}>
      {/* ↓ kotak teks yang menempel di layar selama ruangnya digulir */}
      <div className="layar"><div ref={w} className={`blok ${kelas}`}>{children}</div></div>
    </section> // akhir dari: ruangnya
  )            // akhir dari: yang ditampilkan
}              // akhir dari: satu ruang

// panel bertumpuk yang berganti sesuai gulir, bisa juga dipencet
export function Babak({ ke, nama, isi, urut }) { // isi bertab: nomor ruang, nama tab, isi tab, dan bernomor atau tidak
  const { t, keBabak } = useWeb()                // penerjemah dan fungsi menggulir
  return (                                       // yang ditampilkan
    // ↓ pembungkus
    <>
      {/* ↓ deretan tombol tab */}
      <div className={`tab${urut ? ' urut' : ''}`} role="group">
        {/* ↓ satu tombol tab, klik untuk membuka isinya */}
        {nama.map((n, i) => <button key={i} type="button" data-tab={i} aria-pressed={i === 0} onClick={() => keBabak(ke, i)}>
          {/* ↓ nomor urut, kalau diminta */}
          {urut && <i>{i + 1}</i>}
          {/* ↓ tulisan tabnya */}
          {t(n)}
        </button>)}{/* akhir dari: satu tombol tab, klik untuk membuka isinya */}
      </div>{/* akhir dari: deretan tombol tab */}
      {/* ↓ tumpukan isi tab */}
      <div className="tumpuk">
        {/* ↓ satu isi tab, yang pertama langsung terbuka */}
        {isi.map((p, i) => <div key={i} data-panel={i} className={`panel${i === 0 ? ' aktif' : ''}`}>{p}</div>)}
      </div>{/* akhir dari: tumpukan isi tab */}
    </> // akhir dari: pembungkus
  )     // akhir dari: yang ditampilkan
}       // akhir dari: isi bertab
