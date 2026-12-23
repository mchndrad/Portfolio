// BERKAS INI: jendela "Ringkasan cepat". Tulisannya ada di src/isi/ringkasan.js

import { useEffect, useRef } from 'react' // alat bawaan React
import { useWeb } from '../konteks.js' // data bersama (bahasa dan lainnya)
import { RINGKASAN as R } from '../isi/ringkasan.js' // semua teks ringkasan. Ubah di isi/ringkasan.js
import { BERANDA } from '../isi/beranda.js' // dipakai untuk mengambil fakta kuliah
import { PROYEK } from '../isi/proyek.js' // dipakai untuk mengambil nama proyek
import { PENGALAMAN } from '../isi/pengalaman.js' // dipakai untuk mengambil pengalaman
import { KONTAK, NAMA, UI } from '../isi/umum.js' // kontak, nama, dan teks tombol
import Tautan from './Tautan.jsx' // link ke halaman atau ruang lain

export default function Ringkasan({ tutup }) { // jendela ringkasan: tutup = fungsi untuk menutupnya
  const { t } = useWeb() // penerjemah teks sesuai bahasa
  const d = useRef(null) // penunjuk ke jendelanya
  useEffect(() => { // dijalankan saat jendela muncul
    const e = d.current; // ambil jendelanya
    e.showModal(); // buka jendelanya
    document.documentElement.classList.add('jendela'); // tahan halaman dan gambar 3D di belakangnya
    return () => { // saat jendela tidak dipakai lagi
      document.documentElement.classList.remove('jendela'); // lepaskan lagi
      e.close() // tutup jendelanya
    } // akhir dari: saat jendela tidak dipakai lagi
  }, []) // cukup sekali
  return ( // yang ditampilkan
    <dialog // jendela bawaan browser
      className="singkat" // nama gaya tampilannya
      data-lenis-prevent // supaya halaman di belakang tidak ikut tergulir
      ref={d} // sambungkan ke penunjuknya
      aria-label={t(R.nama)} // nama jendela untuk pembaca layar
      onClose={tutup} // dijalankan setelah jendela tertutup
      onClick={(e) => e.target === d.current && d.current.close()}>{/* klik di luar jendela akan menutup */}
      {/* ↓ bagian atas: nama, jabatan, dan tombol tutup */}
      <div className="atas">
        {/* ↓ nama lengkap dan jabatan. Tanda * dan | dibuang karena di sini tulisannya biasa */}
        <h2>{NAMA.lengkap}<span>{BERANDA.peran.replaceAll('*', '').replace('|', ' ')}</span></h2>
        {/* ↓ tombol tutup */}
        <button type="button" onClick={() => d.current.close()}>{t(UI.tutup)}</button>
      </div>{/* akhir dari: bagian atas */}
      {/* ↓ isi ringkasan, dua kolom di laptop dan satu kolom di HP */}
      <div className="isi">
        {/* ↓ kolom kiri: siapa saya */}
        <div>
          {/* ↓ kalimat pertama */}
          <p>{t(R.siapa)}</p>
          {/* ↓ daftar fakta */}
          <dl>
            {/* ↓ satu fakta: nama lalu isinya. Tiga fakta pertama dari Tentang saya, ditambah lokasi */}
            {[...BERANDA.tentang.fakta.slice(0, 3), R.lokasi].map(([a, b]) => <div key={t(a)}><dt>{t(a)}</dt><dd>{t(b)}</dd></div>)}
          </dl>{/* akhir dari: daftar fakta */}
          {/* ↓ judul kecil alat utama */}
          <h3>{t(R.judulAlat)}</h3>
          {/* ↓ daftar alatnya */}
          <p>{R.alat}</p>
        </div>{/* akhir dari: kolom kiri */}
        {/* ↓ kolom kanan: bukti kerja */}
        <div>
          {/* ↓ judul kecil proyek */}
          <h3>{t(R.judulProyek)}</h3>
          {/* ↓ daftar proyek */}
          <ul>
            {/* ↓ satu proyek, kalau diklik jendela ditutup lalu lift menuju proyeknya */}
            {R.proyek.map(([id, isi]) => <li key={id}><Tautan ke="proyek" ruang={id} onClick={tutup}><b>{t(PROYEK.find((p) => p.id === id).nama)}</b><span>{t(isi)}</span></Tautan></li>)}
          </ul>{/* akhir dari: daftar proyek */}
          {/* ↓ judul kecil pengalaman */}
          <h3>{t(R.judulKerja)}</h3>
          {/* ↓ daftar pengalaman */}
          <ul>
            {/* ↓ cari tiap pengalaman yang dipilih, lalu tampilkan namanya, tempatnya, dan waktunya */}
            {R.kerja.map((id) => PENGALAMAN.find((p) => p.id === id)).map((p) => <li key={p.id}><Tautan ke="pengalaman" ruang={p.id} onClick={tutup}><b>{t(p.nama)}</b><span>{t(p.pendek)}. {t(p.waktu)}.</span></Tautan></li>)}
          </ul>{/* akhir dari: daftar pengalaman */}
        </div>{/* akhir dari: kolom kanan */}
      </div>{/* akhir dari: isi ringkasan */}
      {/* ↓ deretan kontak di bawah */}
      <p className="tombol">
        {/* ↓ satu kontak. Email dibuka di aplikasi email, sisanya di tab baru */}
        {KONTAK.map((k) => <a key={k.id} href={k.url} {...(k.url.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{k.id === 'gmail' ? k.teks : k.nama}</a>)}
      </p>{/* akhir dari: deretan kontak di bawah */}
    </dialog> // akhir dari: jendela bawaan browser
  ) // akhir dari: yang ditampilkan
} // akhir dari: jendela ringkasan
