// BERKAS INI: bagian paling bawah halaman

import { useWeb } from '../konteks.js'         // data bersama (bahasa dan lainnya)
import { HALAMAN, NAMA } from '../isi/umum.js' // daftar halaman dan nama lengkap
import Tautan from './Tautan.jsx'              // link ke halaman lain

export default function Kaki({ lanjut }) {       // bagian bawah halaman, lanjut = halaman berikutnya
  const { t, rute } = useWeb()                   // penerjemah teks dan halaman yang sedang dibuka
  const l = HALAMAN.find((h) => h.id === lanjut) // cari data halaman berikutnya
  return (                                       // yang ditampilkan
    // ↓ wadah bagian bawah
    <footer className="kaki">
      {/* ↓ kotak ajakan ke halaman berikutnya, kalau ada */}
      {l && <Tautan ke={l.id} className="lanjut">
        {/* ↓ tulisan ajakannya */}
        <span>{t({ id: 'Lanjut ke lantai berikutnya', en: 'On to the next floor' })}</span>
        {/* ↓ nama halaman berikutnya */}
        <b>{t(l.nama)}</b>
      </Tautan>}{/* akhir dari: kotak ajakan ke halaman berikutnya, kalau ada */}
      {/* ↓ baris paling bawah */}
      <div>
        {/* ↓ nama lengkap dan tahun. Ganti 2026 kalau tahunnya berubah */}
        <p>{NAMA.lengkap}, 2026</p>
        {/* ↓ daftar halaman lain */}
        <ul>
          {/* ↓ semua halaman selain yang sedang dibuka */}
          {HALAMAN.filter((h) => h.id !== rute.hal)
            // ↓ satu link untuk tiap halaman
            .map((h) => <li key={h.id}><Tautan ke={h.id}>{t(h.nama)}</Tautan></li>)}
        </ul>{/* akhir dari: daftar halaman lain */}
      </div>{/* akhir dari: baris paling bawah */}
    </footer> // akhir dari: wadah bagian bawah
  )           // akhir dari: yang ditampilkan
}             // akhir dari: bagian bawah halaman, lanjut = halaman berikutnya
