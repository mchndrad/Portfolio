// BERKAS INI: susunan halaman Kontak. Tulisannya ada di src/isi/beranda.js bagian KONTAK_ISI

import { useState } from 'react'               // pengingat keadaan dari React
import { useWeb } from '../konteks.js'         // data bersama (bahasa dan lainnya)
import { KONTAK, UI } from '../isi/umum.js'    // alamat kontak dan teks tombol. Ubah di isi/umum.js
import { KONTAK_ISI } from '../isi/beranda.js' // teks halaman ini. Ubah di isi/beranda.js bagian KONTAK_ISI
import { Ruang } from '../komponen/Ruang.jsx'  // kotak satu ruang
import Judul from '../komponen/Judul.jsx'      // judul dua font
import { Logo } from '../komponen/Logo.jsx'    // logo merek

export default function Kontak() {                         // halaman Kontak
  const { t } = useWeb()                                   // penerjemah teks sesuai bahasa
  const [ok, setOk] = useState(false)                      // benar sesaat setelah email berhasil disalin
  const salin = async () => {                              // tugas tombol salin email
    const e = KONTAK[0].teks                               // kontak pertama di daftar, yaitu email
    try { await navigator.clipboard.writeText(e) } catch { // salin dengan cara baru, kalau ditolak browser pakai cara lama
      const a = document.createElement('textarea');        // cara lama: buat kotak teks sementara
      a.value = e;                                         // isi dengan email
      document.body.append(a);                             // taruh di halaman
      a.select();                                          // pilih semua teksnya
      document.execCommand?.('copy');                      // salin
      a.remove()                                           // buang lagi kotaknya
    }                                                      // akhir dari: salin dengan cara baru, kalau ditolak browser pakai cara
    setOk(true);                                           // tampilkan tulisan sudah tersalin
    setTimeout(() => setOk(false), 2400)                   // kembalikan tulisannya setelah 2,4 detik
  }                                                        // akhir dari: tugas tombol salin email
  return (                                                 // yang ditampilkan
    // ↓ ruang kontak
    <Ruang id="ngobrol" kelas="kontak">
      {/* ↓ judul halaman */}
      <Judul as="h1" teks={t(KONTAK_ISI.judul)} />
      {/* ↓ kalimat ajakan */}
      <p>{t(KONTAK_ISI.isi)}</p>
      {/* ↓ daftar jalur kontak */}
      <ul className="jalur">
        {/* ↓ satu baris untuk tiap kontak */}
        {KONTAK.map((k) => <li key={k.id}>
          {/* ↓ link yang dibuka di tab baru */}
          <a href={k.url} target="_blank" rel="noopener">
            {/* ↓ logo */}
            <Logo nama={k.id} />
            {/* ↓ nama dan alamatnya */}
            <span><b>{k.nama}</b>{k.teks}</span>
          </a>{/* akhir dari: link yang dibuka di tab baru */}
        </li>)}{/* akhir dari: satu baris untuk tiap kontak */}
      </ul>{/* akhir dari: daftar jalur kontak */}
      {/* ↓ bagian "bisa bantu apa" */}
      <div className="bab lebih2">
        {/* ↓ judul kecilnya */}
        <h3 className="anak">{t(KONTAK_ISI.bantuJudul)}</h3>
        {/* ↓ daftar bantuan */}
        <ul className="bantu">
          {/* ↓ satu baris: judul tebal dan penjelasannya */}
          {KONTAK_ISI.bantu.map(([a, b]) => <li key={t(a)}><b>{t(a)}</b>{t(b)}</li>)}
        </ul>{/* akhir dari: daftar bantuan */}
      </div>{/* akhir dari: bagian "bisa bantu apa" */}
      {/* ↓ bagian paling bawah */}
      <div className="kaki-kontak">
        {/* ↓ wadah tombol */}
        <p className="tombol">
          {/* ↓ tombol salin email */}
          <button type="button" onClick={salin} aria-live="polite">{t(ok ? UI.tersalin : UI.salin)}</button>
        </p>{/* akhir dari: wadah tombol */}
        {/* ↓ tulisan lokasi */}
        <p className="kecil">{t(KONTAK_ISI.tempat)}</p>
      </div>{/* akhir dari: bagian paling bawah */}
    </Ruang> // akhir dari: ruang kontak
  )          // akhir dari: yang ditampilkan
}            // akhir dari: halaman Kontak
