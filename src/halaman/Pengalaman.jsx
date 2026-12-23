// BERKAS INI: susunan halaman Pengalaman. Tulisannya ada di src/isi/pengalaman.js

import { useWeb } from '../konteks.js' // data bersama (bahasa dan lainnya)
// ↓ isi pengalaman. Untuk mengubah teksnya buka isi/pengalaman.js
import { PENGALAMAN, PENGALAMAN_INTRO, UKURAN_LOGO } from '../isi/pengalaman.js'
import { Ruang } from '../komponen/Ruang.jsx' // kotak satu ruang
import Judul from '../komponen/Judul.jsx'     // judul dua font
import Rincian from '../komponen/Rincian.jsx' // susunan rincian satu pengalaman
import Tautan from '../komponen/Tautan.jsx'   // link ke halaman atau ruang lain
import Kaki from '../komponen/Kaki.jsx'       // bagian paling bawah halaman

export default function Pengalaman() { // halaman Pengalaman
  const { t } = useWeb()               // penerjemah teks sesuai bahasa
  return (                             // yang ditampilkan
    // ↓ pembungkus
    <>
      {/* ↓ ruang pembuka */}
      <Ruang id="mulai" kelas="intro">
        {/* ↓ judul halaman */}
        <Judul as="h1" teks={t(PENGALAMAN_INTRO.judul)} />
        {/* ↓ kalimat pembuka */}
        <p className="lebih3">{t(PENGALAMAN_INTRO.isi)}</p>
        {/* ↓ daftar isi semua pengalaman */}
        <ol className="indeks satu">
          {/* ↓ satu baris untuk tiap pengalaman */}
          {PENGALAMAN.map((d) => <li key={d.id}>
            {/* ↓ klik untuk menuju ruangnya */}
            <Tautan ke="pengalaman" ruang={d.id}>
              {/* ↓ tahun */}
              <i>{d.tahun}</i>
              {/* ↓ nama dan keterangan singkat */}
              <span>{t(d.nama)}<small>{t(d.pendek)}</small></span>
              {/* ↓ logo kecil di samping, kalau ada */}
              {d.cap && <img
                className="cap"               // nama gaya tampilannya
                src={`${import.meta.env.BASE_URL}gambar/${d.cap}.webp`} // letak berkas logonya
                alt=""                        // kosong karena namanya sudah tertulis di samping
                width={UKURAN_LOGO[d.cap][0]} // lebar asli gambar
                // ↓ tinggi asli gambar
                height={UKURAN_LOGO[d.cap][1]} />}
            </Tautan>{/* akhir dari: klik untuk menuju ruangnya */}
          </li>)}{/* akhir dari: satu baris untuk tiap pengalaman */}
        </ol>{/* akhir dari: daftar isi semua pengalaman */}
        {/* ↓ kalimat penghubung di bawah daftar */}
        <p className="benang lebih">{t(PENGALAMAN_INTRO.benang)}</p>
      </Ruang>{/* akhir dari: ruang pembuka */}
      {/* ↓ satu ruang rincian untuk tiap pengalaman */}
      {PENGALAMAN.map((d, i) => <Rincian key={d.id} d={d} ke={i + 1} jadinya />)}
      {/* ↓ bagian bawah, lanjut ke halaman Kontak */}
      <Kaki lanjut="kontak" />
    </> // akhir dari: pembungkus
  )     // akhir dari: yang ditampilkan
}       // akhir dari: halaman Pengalaman
