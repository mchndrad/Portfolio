// BERKAS INI: galeri gambar yang muncul saat tombol "Lihat tampilannya" ditekan

import { useEffect, useRef } from 'react' // alat bawaan React
import { useWeb } from '../konteks.js'    // data bersama (bahasa dan lainnya)
import { UI } from '../isi/umum.js'       // teks tombol

// tampilan asli proyek, digeser ke samping
export default function Cuplikan({ nama, gambar, tutup }) { // jendela gambar: nama proyek, daftar gambar, dan fungsi menutup
  const { t } = useWeb()                                    // penerjemah teks sesuai bahasa
  const d = useRef(null)                                    // penunjuk ke jendelanya
  const g = useRef(null)                                    // penunjuk ke deretan gambarnya
  useEffect(() => {                                         // dijalankan saat jendela muncul
    const e = d.current;                                    // ambil jendelanya
    e.showModal(); // buka jendelanya
    document.documentElement.classList.add('jendela'); // tahan halaman dan gambar 3D di belakangnya
    return () => { // saat jendela tidak dipakai lagi
      document.documentElement.classList.remove('jendela'); // lepaskan lagi
      e.close() // tutup jendelanya
    } // akhir dari: saat jendela tidak dipakai lagi
  }, [])                                                    // cukup sekali
  const geser = (a) => {                                    // pindah gambar: -1 ke kiri, 1 ke kanan
    const e = g.current;                                    // ambil deretan gambar
    // ↓ geser halus ke gambar sebelum atau sesudahnya
    e.scrollTo({ left: Math.round(e.scrollLeft / e.clientWidth + a) * e.clientWidth, behavior: 'smooth' })
  }                                           // akhir dari: pindah gambar
  return (                                    // yang ditampilkan
    <dialog                                   // jendela bawaan browser
      className="cuplikan"                    // nama gaya tampilannya
      data-lenis-prevent                      // supaya halaman di belakang tidak ikut tergulir
      ref={d}                                 // sambungkan ke penunjuknya
      aria-label={nama}                       // nama jendela untuk pembaca layar
      onClose={tutup}                         // dijalankan setelah jendela tertutup
      onClick={(e) => e.target === d.current && d.current.close()} // klik di luar gambar akan menutup
      onKeyDown={(e) => {                     // tombol panah di papan ketik
        if (e.key === 'ArrowRight') geser(1); // panah kanan ke gambar berikutnya
        if (e.key === 'ArrowLeft') geser(-1)  // panah kiri ke gambar sebelumnya
      }}>{/* akhir dari: tombol panah di papan ketik */}
      {/* ↓ bagian atas jendela */}
      <div className="atas">
        {/* ↓ nama proyek */}
        <b>{nama}</b>
        {/* ↓ tombol tutup */}
        <button type="button" onClick={() => d.current.close()}>{t(UI.tutup)}</button>
      </div>{/* akhir dari: bagian atas jendela */}
      {/* ↓ deretan gambar yang bisa digeser */}
      <div className="geser" ref={g} tabIndex={0}>
        {/* ↓ untuk tiap gambar: nama berkas dan keterangannya */}
        {gambar.map(([f, k]) => (
          // ↓ satu gambar
          <figure key={f}>
            {/* ↓ gambarnya, diambil dari folder public/gambar */}
            <img src={`${import.meta.env.BASE_URL}gambar/${f}.webp`} alt={t(k)} />
            {/* ↓ keterangan di bawah gambar */}
            <figcaption>{t(k)}</figcaption>
          </figure> // akhir dari: satu gambar
        ))}{/* akhir dari: untuk tiap gambar */}
      </div>{/* akhir dari: deretan gambar yang bisa digeser */}
      {/* ↓ tombol di bawah, hanya kalau gambarnya lebih dari satu */}
      {gambar.length > 1 && <div className="bawah">
        {/* ↓ tombol sebelumnya */}
        <button type="button" onClick={() => geser(-1)}>{t(UI.sebelum)}</button>
        {/* ↓ tombol berikutnya */}
        <button type="button" onClick={() => geser(1)}>{t(UI.sesudah)}</button>
      </div>}{/* akhir dari: tombol di bawah, hanya kalau gambarnya lebih dari satu */}
    </dialog> // akhir dari: jendela bawaan browser
  )           // akhir dari: yang ditampilkan
}             // akhir dari: jendela gambar
