// BERKAS INI: tombol lift di pojok bawah halaman Proyek dan Pengalaman

import { useEffect, useRef, useState } from 'react' // alat bawaan React
import { useWeb } from '../konteks.js'              // data bersama (bahasa dan lainnya)
import { UI } from '../isi/umum.js'                 // teks tombol

// ↓ gambar panah atas atau bawah
const Panah = ({ atas }) => <svg viewBox="0 0 24 24" aria-hidden="true">
  {/* ↓ garis panahnya */}
  <path
    d={atas ? 'M5 15l7-7 7 7' : 'M5 9l7 7 7-7'} // bentuk panah ke atas atau ke bawah
    fill="none"                                 // bagian dalam tidak diisi warna
    stroke="currentColor"                       // warna garis ikut warna teks
    strokeWidth="2.6"                           // tebal garis
    strokeLinecap="round"                       // ujung garis membulat
    // ↓ sudut garis membulat
    strokeLinejoin="round" />
</svg> // akhir dari: gambar panah atas atau bawah

// tombol lift: pindah ke ruang sebelum atau sesudahnya, atau pilih dari daftar
export default function Penunjuk({ daftar, ke }) { // tombol lift: daftar ruang dan nomor ruang sekarang
  const { t, rute, keBabak } = useWeb()            // penerjemah, halaman, dan fungsi menggulir
  const [buka, setBuka] = useState(false)          // benar kalau daftar ruangnya sedang dibuka
  const w = useRef(null)                           // penunjuk ke wadah tombol lift
  const n = daftar.length                          // jumlah ruang
  const judul = t(rute.hal === 'proyek' ? UI.daftarProyek : UI.daftarPengalaman) // judul yang tampil saat masih di pembuka
  useEffect(() => {                                // dijalankan saat daftar dibuka atau ditutup
    if (!buka) return                              // tidak perlu apa apa kalau tertutup
    // ↓ tutup kalau menekan Escape atau klik di luar daftar
    const f = (e) => { if (e.type === 'keydown' ? e.key === 'Escape' : !w.current?.contains(e.target)) setBuka(false) }
    addEventListener('pointerdown', f);                   // dengarkan klik
    addEventListener('keydown', f)                        // dengarkan papan ketik
    return () => {                                        // yang dibereskan saat daftar ditutup
      removeEventListener('pointerdown', f);              // berhenti mendengarkan klik
      removeEventListener('keydown', f)                   // berhenti mendengarkan papan ketik
    }                                                     // akhir dari: yang dibereskan saat daftar ditutup
  }, [buka])                                              // dipasang ulang saat buka berubah
  const lompat = (i) => { setBuka(false); keBabak(i, 0) } // tutup daftar lalu menuju ruang nomor i
  return (                                                // yang ditampilkan
    // ↓ wadah tombol lift
    <div className="penunjuk" ref={w}>
      {/* ↓ daftar ruang, hanya saat dibuka */}
      {buka && (
        // ↓ daftarnya, bisa digulir sendiri
        <ol id="daftar-ruang" data-lenis-prevent>
          {/* ↓ untuk tiap ruang */}
          {daftar.map((d, i) => (
            // ↓ satu baris
            <li key={d.id}>
              {/* ↓ tombol menuju ruang itu */}
              <button type="button" aria-current={ke === i + 1 || undefined} onClick={() => lompat(i + 1)}>
                {/* ↓ tahun */}
                <i>{d.tahun}</i>
                {/* ↓ nama dan keterangan singkat */}
                <span><b>{t(d.nama)}</b>{t(d.pendek)}</span>
              </button>{/* akhir dari: tombol menuju ruang itu */}
            </li> // akhir dari: satu baris
          ))}{/* akhir dari: untuk tiap ruang */}
        </ol> // akhir dari: daftarnya, bisa digulir sendiri
      )}{/* akhir dari: daftar ruang, hanya saat dibuka */}
      {/* ↓ deretan tombolnya */}
      <div className="tombol-lift">
        {/* ↓ tombol naik, mati kalau sudah di paling atas */}
        <button type="button" aria-label={t(UI.sebelum)} disabled={ke < 1} onClick={() => lompat(ke - 1)}>
          {/* ↓ panah ke atas */}
          <Panah atas />
        </button>{/* akhir dari: tombol naik, mati kalau sudah di paling atas */}
        {/* ↓ tombol tengah untuk membuka daftar */}
        <button type="button" className="tengah" aria-expanded={buka} aria-controls="daftar-ruang" onClick={() => setBuka(!buka)}>
          {/* ↓ nama ruang sekarang */}
          <b key={ke}>{ke ? t(daftar[ke - 1].nama) : judul}</b>
          {/* ↓ nomor ruang, contoh 3 dari 8 */}
          <span>{ke ? `${ke} ${t(UI.dari)} ${n}` : `${n} ${t({ id: 'ruang', en: 'rooms' })}`}</span>
        </button>{/* akhir dari: tombol tengah untuk membuka daftar */}
        {/* ↓ tombol turun, mati kalau sudah di paling bawah */}
        <button type="button" aria-label={t(UI.sesudah)} disabled={ke >= n} onClick={() => lompat(ke + 1)}>
          {/* ↓ panah ke bawah */}
          <Panah />
        </button>{/* akhir dari: tombol turun, mati kalau sudah di paling bawah */}
      </div>{/* akhir dari: deretan tombolnya */}
    </div> // akhir dari: wadah tombol lift
  )        // akhir dari: yang ditampilkan
}          // akhir dari: tombol lift
