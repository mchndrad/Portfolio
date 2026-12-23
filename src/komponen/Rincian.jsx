// BERKAS INI: susunan cerita satu proyek atau satu pengalaman: tab Cerita, Tugas saya, Hasil

import { useWeb } from '../konteks.js'            // data bersama (bahasa dan lainnya)
import { UI } from '../isi/umum.js'               // teks tombol dan judul kecil
import { PROYEK, TAUTAN } from '../isi/proyek.js' // isi proyek dan nama link
import { PENGALAMAN, UKURAN_LOGO } from '../isi/pengalaman.js' // isi pengalaman dan ukuran logo
import { Ruang, Babak } from './Ruang.jsx'        // kotak satu ruang dan isi yang bertab
import { Alat } from './Logo.jsx'                 // daftar alat dengan logonya
import Tautan from './Tautan.jsx'                 // link ke halaman atau ruang lain
import Judul from './Judul.jsx'                   // judul dua font

// angka versi Inggris: 5.644 jadi 5,644 dan 0,914 jadi 0.914
// ↓ menulis angka cara Inggris: 3.000 jadi 3,000 dan 70,40 jadi 70.40
const angkaEn = (a) => (/^\d{1,3}\.\d{3}$/.test(a) ? a.replace('.', ',') : /^\d\d\.\d\d$/.test(a) ? a.replace('.', ':') : a.replace(',', '.'))
const DAFTAR = { proyek: PROYEK, pengalaman: PENGALAMAN } // halaman yang punya daftar ruang

// baris "Nyambung ke": tujuan boleh ditulis 'mbah-ai' atau 'pengalaman/minotour'
function Sambung({ ke }) { // baris "berhubungan dengan" di bawah hasil
  const { t } = useWeb()   // penerjemah teks sesuai bahasa
  const [hal, id] = ke[0].includes('/') ? ke[0].split('/') : ['proyek', ke[0]] // baca tujuannya, contoh 'pengalaman/dibimbing'
  return (                 // yang ditampilkan
    // ↓ wadahnya
    <p className="sambung lebih3">
      {/* ↓ tulisan pembukanya */}
      <span>{t(UI.sambung)}</span>
      {/* ↓ nama ruang yang berhubungan dan alasannya */}
      <Tautan ke={hal} ruang={id}><b>{t(DAFTAR[hal].find((d) => d.id === id).nama)}</b>{t(ke[1])}</Tautan>
    </p> // akhir dari: wadahnya
  )      // akhir dari: yang ditampilkan
}        // akhir dari: baris "berhubungan dengan" di bawah hasil

// cerita lengkap satu proyek atau satu pengalaman.
// Kelas "lebih" menandai isi tambahan yang disembunyikan kalau layarnya sempit.
export default function Rincian({ d, ke, jadinya }) { // susunan satu proyek atau satu pengalaman
  const { t, bukaGambar } = useWeb()                  // penerjemah dan pembuka gambar
  const fakta = [[UI.waktu, d.waktu], [UI.untuk, d.untuk], ...d.info] // daftar fakta: waktu, untuk siapa, lalu info tambahan
  return (                                            // yang ditampilkan
    // ↓ ruangnya, punya 3 tab
    <Ruang id={d.id} babak={3} kelas="rincian">
      {/* ↓ judul ruang */}
      <Judul teks={t(d.judul)} />
      {/* ↓ bagian kepala: logo, tempat, dan peran */}
      <div className="kepala">
        {/* ↓ papan logo, kalau ada */}
        {d.logo && <p className="plakat">
          {/* ↓ untuk tiap logo */}
          {d.logo.map(([g, alt, tinggi]) => <img
            key={g}                    // nama unik untuk React
            src={`${import.meta.env.BASE_URL}gambar/${g}.webp`} // letak berkas logonya
            alt={t(alt)}               // nama logo untuk pembaca layar
            width={UKURAN_LOGO[g][0]}  // lebar asli gambar
            height={UKURAN_LOGO[g][1]} // tinggi asli gambar
            // ↓ tinggi logo di layar
            style={{ '--t': `${tinggi}px` }} />)}
        </p>}{/* akhir dari: papan logo, kalau ada */}
        {/* ↓ tulisan di samping logo */}
        <div>
          {/* ↓ nama tempat, kalau belum ada di logo */}
          {d.tempat && !d.logoSaja && <p className="tempat">{t(d.tempat)}</p>}
          {/* ↓ peran saya */}
          <p className="peran"><span>{t(UI.peran)}</span>{t(d.peran)}</p>
        </div>{/* akhir dari: tulisan di samping logo */}
      </div>{/* akhir dari: bagian kepala */}
      {/* ↓ isi yang bertab */}
      <Babak
        ke={ke}                                // nomor ruang ini
        nama={[UI.cerita, UI.tugas, UI.hasil]} // nama tab: Cerita, Tugas saya, Hasil
        isi={[                                 // isi ketiga tab
          // ↓ tab 1: cerita
          <>
            {/* ↓ paragraf cerita dengan judul kecil */}
            {t(d.cerita).map(([h, p], i) => <div key={h} className={`bab${i > 1 ? ' lebih' : ''}`}><h3>{h}</h3><p>{p}</p></div>)}
            {/* ↓ daftar fakta */}
            <dl className="fakta lebih3">
              {/* ↓ satu fakta: nama di kiri, isi di kanan */}
              {fakta.map(([a, b], i) => <div key={t(a)} className={i > 1 ? 'lebih2' : ''}><dt>{t(a)}</dt><dd>{t(b)}</dd></div>)}
            </dl>{/* akhir dari: daftar fakta */}
          </>, // akhir dari: tab 1
          // ↓ tab 2: yang dikerjakan
          <>
            {/* ↓ daftar langkah */}
            <ul className="tugas">
              {/* ↓ satu langkah: judul tebal dan penjelasannya */}
              {t(d.langkah).map(([h, p], i) => <li key={h} className={i > 4 ? 'lebih3' : ''}><b>{h}</b>{p}</li>)}
            </ul>{/* akhir dari: daftar langkah */}
            {/* ↓ alat yang dipakai */}
            {d.alat.length > 0 && <div className="pakai lebih2"><h3>{t(UI.alat)}</h3><Alat daftar={d.alat} /></div>}
          </>, // akhir dari: tab 2
          // ↓ tab 3: hasil
          <>
            {/* ↓ angka angka besar */}
            <dl className="angka">
              {/* ↓ satu angka dan keterangannya */}
              {d.angka.map(([a, k]) => <div key={a + t(k)}><dt>{t({ id: a, en: angkaEn(a) })}</dt><dd>{t(k)}</dd></div>)}
            </dl>{/* akhir dari: angka angka besar */}
            {/* ↓ kotak temuan */}
            <div className="bab temuan lebih2">
              {/* ↓ judulnya: temuan untuk proyek, jadinya untuk pengalaman */}
              <h3>{t(jadinya ? UI.jadinya : UI.temuan)}</h3>
              {/* ↓ daftar temuan */}
              <ul>{t(d.temuan).map((p) => <li key={p}>{p}</li>)}</ul>
            </div>{/* akhir dari: kotak temuan */}
            {/* ↓ kotak pelajaran yang didapat */}
            <div className="bab"><h3>{t(UI.catatan)}</h3><p>{t(d.catatan)}</p></div>
            {/* ↓ proyek atau pengalaman yang berhubungan */}
            {d.sambung && <Sambung ke={d.sambung} />}
            {/* ↓ wadah tombol */}
            <p className="tombol">
              {/* ↓ tombol lihat gambar, hanya kalau ada gambarnya */}
              {d.gambar.length > 0 && <button type="button" onClick={() => bukaGambar({ nama: t(d.nama), gambar: d.gambar })}>
                {/* ↓ tulisan tombolnya */}
                {t(UI.lihat)}
              </button>}{/* akhir dari: tombol lihat gambar, hanya kalau ada gambarnya */}
              {/* ↓ tombol link: kode, demo, atau lainnya */}
              {d.tautan.map(([k, u]) => <a key={u} href={u} target="_blank" rel="noopener">{t(TAUTAN[k])}</a>)}
            </p>{/* akhir dari: wadah tombol */}
          </>, // akhir dari: tab 3
        ]} />{/* akhir dari: isi ketiga tab */}
    </Ruang> // akhir dari: ruangnya, punya 3 tab
  )          // akhir dari: yang ditampilkan
}            // akhir dari: susunan satu proyek atau satu pengalaman
