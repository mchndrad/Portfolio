// BERKAS INI: susunan halaman Proyek. Tulisannya ada di src/isi/proyek.js

import { useWeb } from '../konteks.js'                  // data bersama (bahasa dan lainnya)
import { PROYEK, PROYEK_INTRO } from '../isi/proyek.js' // isi proyek. Untuk mengubah teksnya buka isi/proyek.js
import { Ruang } from '../komponen/Ruang.jsx'           // kotak satu ruang
import Judul from '../komponen/Judul.jsx'               // judul dua font
import Rincian from '../komponen/Rincian.jsx'           // susunan rincian satu proyek
import Tautan from '../komponen/Tautan.jsx'             // link ke halaman atau ruang lain
import Kaki from '../komponen/Kaki.jsx'                 // bagian paling bawah halaman

export default function Proyek() { // halaman Proyek
  const { t } = useWeb()           // penerjemah teks sesuai bahasa
  return (                         // yang ditampilkan
    // ↓ pembungkus
    <>
      {/* ↓ ruang pembuka */}
      <Ruang id="mulai" kelas="intro">
        {/* ↓ judul halaman */}
        <Judul as="h1" teks={t(PROYEK_INTRO.judul)} />
        {/* ↓ kalimat pembuka */}
        <p className="lebih3">{t(PROYEK_INTRO.isi)}</p>
        {/* ↓ daftar isi semua proyek */}
        <ol className="indeks">
          {/* ↓ satu baris untuk tiap proyek */}
          {PROYEK.map((d) => <li key={d.id}>
            {/* ↓ klik untuk menuju ruangnya */}
            <Tautan ke="proyek" ruang={d.id}>
              {/* ↓ tahun */}
              <i>{d.tahun}</i>
              {/* ↓ nama dan keterangan singkat */}
              <span>{t(d.nama)}<small className="lebih2">{t(d.pendek)}</small></span>
            </Tautan>{/* akhir dari: klik untuk menuju ruangnya */}
          </li>)}{/* akhir dari: satu baris untuk tiap proyek */}
        </ol>{/* akhir dari: daftar isi semua proyek */}
        {/* ↓ kalimat penghubung di bawah daftar */}
        <p className="benang lebih">{t(PROYEK_INTRO.benang)}</p>
      </Ruang>{/* akhir dari: ruang pembuka */}
      {/* ↓ satu ruang rincian untuk tiap proyek */}
      {PROYEK.map((d, i) => <Rincian key={d.id} d={d} ke={i + 1} />)}
      {/* ↓ bagian bawah, lanjut ke halaman Pengalaman */}
      <Kaki lanjut="pengalaman" />
    </> // akhir dari: pembungkus
  )     // akhir dari: yang ditampilkan
}       // akhir dari: halaman Proyek
