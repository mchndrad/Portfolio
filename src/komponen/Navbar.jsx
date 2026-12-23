// BERKAS INI: menu atas dan tombol ganti bahasa

import { useLayoutEffect, useRef } from 'react'    // alat bawaan React
import { useWeb } from '../konteks.js'             // data bersama (bahasa dan lainnya)
import { HALAMAN, NAMA, UI } from '../isi/umum.js' // daftar halaman, nama, dan teks tombol
import Tautan from './Tautan.jsx'                  // link ke halaman lain
import Kaca from './Kaca.jsx'                      // efek kaca cair

export default function Navbar() {                  // menu di bagian atas
  const { t, bahasa, gantiBahasa, rute } = useWeb() // penerjemah, bahasa, pengganti bahasa, dan halaman yang dibuka
  // ↓ penunjuk ke daftar menu, ke tetes penanda, dan halaman sebelumnya
  const daftar = useRef(null), penanda = useRef(null), dulu = useRef(rute.hal)
  // penanda halaman bergeser ke menu yang sedang dibuka
  useLayoutEffect(() => {                       // dijalankan tiap kali halaman atau bahasa berubah
    const taruh = () => {                       // menaruh tetes kaca di belakang menu yang aktif
      const a = daftar.current?.querySelector('[aria-current]'), p = penanda.current // menu yang aktif dan tetesnya
      if (!p) return                            // berhenti kalau tetesnya belum ada
      const ada = a && a.offsetWidth > 0        // benar kalau menu yang aktif terlihat
      p.style.opacity = ada ? 1 : 0             // sembunyikan tetes kalau tidak ada menu yang aktif
      if (ada) {                                // kalau ada
        p.style.width = `${a.offsetWidth}px`;   // lebar tetes mengikuti menunya
        p.style.height = `${a.offsetHeight}px`; // tinggi tetes mengikuti menunya
        p.style.transform = `translate(${a.offsetLeft}px,${a.offsetTop}px)` // geser tetes ke letak menunya
      }                                         // akhir dari: kalau ada
    }                                           // akhir dari: menaruh tetes kaca di belakang menu yang aktif
    taruh()                                     // taruh sekarang
    // tetes kacanya melar sebentar waktu berpindah
    // ↓ kalau pindah halaman dan gerakan tidak dikurangi
    if (dulu.current !== rute.hal && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // ↓ tetesnya melar lalu kembali, lamanya 640 milidetik
      penanda.current?.animate({ scale: ['1 1', '1.16 .84', '.96 1.05', '1 1'] }, { duration: 640, easing: 'ease-out' })
    }                                   // akhir dari: kalau pindah halaman dan gerakan tidak dikurangi
    dulu.current = rute.hal             // ingat halaman ini
    const o = new ResizeObserver(taruh) // taruh ulang kalau ukuran menunya berubah
    o.observe(daftar.current)           // mulai mengamati
    return () => o.disconnect()         // berhenti mengamati saat tidak dipakai
  }, [rute.hal, bahasa])                // dijalankan ulang kalau salah satu ini berubah
  // pantulan cahaya di kaca mengikuti penunjuk
  const sinar = (e) => {                              // kilau yang mengikuti kursor
    const q = e.currentTarget.getBoundingClientRect() // letak navbar di layar
    e.currentTarget.style.setProperty('--sx', `${e.clientX - q.left}px`) // posisi kursor dari kiri
    e.currentTarget.style.setProperty('--sy', `${e.clientY - q.top}px`) // posisi kursor dari atas
  }                                                   // akhir dari: kilau yang mengikuti kursor
  return (                                            // yang ditampilkan
    // ↓ wadah navbar
    <header className="papan">
      {/* ↓ badan navbar */}
      <nav aria-label={t(UI.utama)} onPointerMove={sinar}>
        {/* ↓ lapisan kaca di belakang */}
        <Kaca />
        {/* ↓ nama di kiri, klik untuk kembali ke Beranda */}
        <Tautan ke="beranda" className="merek" aria-current={rute.hal === 'beranda' ? 'page' : undefined}>
          {/* ↓ gambar rumah untuk layar kecil */}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {/* ↓ bentuk rumahnya */}
            <path d="M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z" fill="currentColor" />
          </svg>{/* akhir dari: gambar rumah untuk layar kecil */}
          {/* ↓ nama panggilan. Ubah di isi/umum.js */}
          <span>{NAMA.panggil}</span>
        </Tautan>{/* akhir dari: nama di kiri, klik untuk kembali ke Beranda */}
        {/* ↓ daftar menu */}
        <ul ref={daftar}>
          {/* ↓ tetes penanda menu yang aktif */}
          <li className="penanda" ref={penanda} aria-hidden="true" />
          {/* ↓ untuk tiap halaman */}
          {HALAMAN.map((h) => (
            // ↓ satu menu
            <li key={h.id} className={h.id}>
              {/* ↓ link menu, ditandai kalau sedang dibuka */}
              <Tautan ke={h.id} aria-current={rute.hal === h.id ? 'page' : undefined}>{t(h.nama)}</Tautan>
            </li> // akhir dari: satu menu
          ))}{/* akhir dari: untuk tiap halaman */}
        </ul>{/* akhir dari: daftar menu */}
        {/* ↓ pemilih bahasa */}
        <div className="bahasa" role="group" aria-label={t(UI.bahasa)} data-kini={bahasa}>
          {/* ↓ dua pilihan: id dan en */}
          {['id', 'en'].map((b) => (
            <button                       // satu tombol bahasa
              key={b}                     // nama unik untuk React
              type="button"               // tombol biasa
              lang={b}                    // bahasa tulisan tombol ini
              aria-pressed={bahasa === b} // tandai bahasa yang sedang dipakai
              aria-label={b === 'id' ? 'Bahasa Indonesia' : 'English'} // nama lengkap bahasa untuk pembaca layar
              // ↓ ganti bahasa saat diklik
              onClick={() => gantiBahasa(b)}>
              {/* ↓ tulisannya ID atau EN */}
              {b.toUpperCase()}
            </button> // akhir dari: satu tombol bahasa
          ))}{/* akhir dari: dua pilihan */}
        </div>{/* akhir dari: pemilih bahasa */}
      </nav>{/* akhir dari: badan navbar */}
    </header> // akhir dari: wadah navbar
  )           // akhir dari: yang ditampilkan
}             // akhir dari: menu di bagian atas
