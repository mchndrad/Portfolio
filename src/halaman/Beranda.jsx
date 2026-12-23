// BERKAS INI: susunan halaman Beranda. Tulisannya ada di src/isi/beranda.js

import { useState } from 'react'                     // alat bawaan React untuk mengingat sesuatu
import { useWeb } from '../konteks.js'               // data bersama (bahasa dan lainnya)
import { BERANDA as B } from '../isi/beranda.js'     // semua teks Beranda. Ubah di isi/beranda.js
import { HALAMAN, UI } from '../isi/umum.js'         // daftar halaman dan teks tombol
import { PROYEK } from '../isi/proyek.js'            // isi proyek, dipakai untuk mengambil namanya
import { Ruang, Babak } from '../komponen/Ruang.jsx' // kotak satu ruang dan isi yang bertab
import { Alat } from '../komponen/Logo.jsx'          // daftar alat dengan logonya
import Tautan from '../komponen/Tautan.jsx'          // link ke halaman atau ruang lain
import Kaki from '../komponen/Kaki.jsx'              // bagian paling bawah halaman
import Judul from '../komponen/Judul.jsx'            // judul dua font
import Ringkasan from '../komponen/Ringkasan.jsx'    // jendela ringkasan cepat
import { RINGKASAN } from '../isi/ringkasan.js'      // teks ringkasan. Ubah di isi/ringkasan.js

export default function Beranda() { // halaman Beranda
  const { t } = useWeb()            // penerjemah teks sesuai bahasa
  const [ringkas, setRingkas] = useState(false) // jendela ringkasan sedang terbuka atau tidak, awalnya tertutup
  return (                          // yang ditampilkan
    // ↓ pembungkus
    <>
      {/* ↓ ruang 1: pembuka dengan nama besar */}
      <Ruang id="halo" kelas="pembuka">
        {/* ↓ nama besar */}
        <Judul as="h1" teks={t(B.sapa)} />
        {/* ↓ jabatan di bawah nama */}
        <Judul as="p" className="jabatan" teks={B.peran} />
        {/* ↓ kalimat singkat di bawah jabatan */}
        <p className="ringkas">{t(B.ringkas)}</p>
        {/* ↓ tombol tombolnya */}
        <p className="tombol">
          {/* ↓ tombol pertama, membuka jendela ringkasan */}
          <button type="button" onClick={() => setRingkas(true)}>{t(RINGKASAN.nama)}</button>
          {/* ↓ tombol lainnya, menuju halaman lain */}
          {B.tombol.map((b) => <Tautan key={b.ke} ke={b.ke}>{t(b.teks)}</Tautan>)}
        </p>{/* akhir dari: tombol tombolnya */}
      </Ruang>{/* akhir dari: ruang 1 */}

      {/* ↓ ruang 2: tentang saya */}
      <Ruang id="tentang">
        {/* ↓ judul ruang */}
        <Judul teks={t(B.tentang.judul)} />
        {/* ↓ paragraf cerita, mulai paragraf ketiga disembunyikan di layar pendek */}
        {t(B.tentang.isi).map((p, i) => <p key={p} className={i > 1 ? 'lebih' : ''}>{p}</p>)}
        {/* ↓ daftar fakta */}
        <dl>
          {/* ↓ satu fakta: nama di kiri, isi di kanan */}
          {B.tentang.fakta.map(([a, b], i) => <div key={t(a)} className={i > 2 ? 'lebih2' : ''}><dt>{t(a)}</dt><dd>{t(b)}</dd></div>)}
        </dl>{/* akhir dari: daftar fakta */}
      </Ruang>{/* akhir dari: ruang 2 */}

      {/* ↓ ruang 3: perjalanan dari web ke data, punya 4 tab */}
      <Ruang id="perjalanan" babak={4}>
        {/* ↓ judul ruang */}
        <Judul teks={t(B.perjalanan.judul)} />
        {/* ↓ isi yang bertab */}
        <Babak
          ke={2}                                       // nomor ruang ini, dihitung dari 0
          nama={B.perjalanan.babak.map((l) => l.nama)} // nama nama tab
          isi={B.perjalanan.babak.map((l) => (         // isi tiap tab
            // ↓ satu isi tab
            <div key={t(l.nama)}>
              {/* ↓ kalimat besar di atas */}
              <p className="besar">{t(l.isi)}</p>
              {/* ↓ daftar tanggal dan kegiatannya */}
              <ol className="riwayat tanggal">
                {/* ↓ satu baris: tanggal di kiri, kegiatan di kanan */}
                {l.daftar.map(([a, b]) => <li key={t(b)}><i>{t(a)}</i><span><b>{t(b)}</b></span></li>)}
              </ol>{/* akhir dari: daftar tanggal dan kegiatannya */}
            </div> // akhir dari: satu isi tab
          ))} />{/* akhir dari: isi tiap tab */}
      </Ruang>{/* akhir dari: ruang 3 */}

      {/* ↓ ruang 4: cara saya bekerja, punya 4 langkah */}
      <Ruang id="cara" babak={4}>
        {/* ↓ judul ruang */}
        <Judul teks={t(B.cara.judul)} />
        {/* ↓ isi yang bertab */}
        <Babak
          ke={3}                                   // nomor ruang ini, dihitung dari 0
          urut                                     // tabnya diberi nomor urut
          nama={B.cara.langkah.map((l) => l.nama)} // nama nama langkah
          isi={B.cara.langkah.map((l) => (         // isi tiap langkah
            // ↓ satu langkah
            <div key={t(l.nama)}>
              {/* ↓ penjelasan langkahnya */}
              <p className="besar">{t(l.isi)}</p>
              {/* ↓ judul kecil "contohnya" */}
              <h3 className="anak">{t(B.cara.contoh)}</h3>
              {/* ↓ daftar contoh dari proyek */}
              <ul className="arah contoh">
                {/* ↓ satu contoh, mulai yang ketiga disembunyikan di layar pendek */}
                {l.contoh.map(([id, isi], i) => <li key={id} className={i > 1 ? 'lebih3' : ''}>
                  {/* ↓ klik untuk menuju proyeknya */}
                  <Tautan ke="proyek" ruang={id}>
                    {/* ↓ nama proyek */}
                    <b>{t(PROYEK.find((p) => p.id === id).nama)}</b>
                    {/* ↓ penjelasan contohnya */}
                    <span>{t(isi)}</span>
                  </Tautan>{/* akhir dari: klik untuk menuju proyeknya */}
                </li>)}{/* akhir dari: satu contoh, mulai yang ketiga disembunyikan di layar pendek */}
              </ul>{/* akhir dari: daftar contoh dari proyek */}
            </div> // akhir dari: satu langkah
          ))} />{/* akhir dari: isi tiap langkah */}
      </Ruang>{/* akhir dari: ruang 4 */}

      {/* ↓ ruang 5: keahlian */}
      <Ruang id="keahlian">
        {/* ↓ judul ruang */}
        <Judul teks={t(B.keahlian.judul)} />
        {/* ↓ semua kelompok keahlian */}
        <div className="kelompok">
          {/* ↓ satu kelompok */}
          {B.keahlian.kelompok.map((k) => <div key={t(k.nama)} className={k.separuh ? 'separuh' : k.isi ? '' : 'lebih3'}>
            {/* ↓ nama kelompok */}
            <h3>{t(k.nama)}</h3>
            {/* ↓ penjelasan kelompok, kalau ada */}
            {k.isi && <p className="lebih">{t(k.isi)}</p>}
            {/* ↓ daftar alat dengan logonya */}
            <Alat daftar={k.alat} />
          </div>)}{/* akhir dari: satu kelompok */}
        </div>{/* akhir dari: semua kelompok keahlian */}
      </Ruang>{/* akhir dari: ruang 5 */}

      {/* ↓ ruang 6: proyek pilihan */}
      <Ruang id="pilihan">
        {/* ↓ judul ruang */}
        <Judul teks={t(B.pilihan.judul)} />
        {/* ↓ kalimat pembuka */}
        <p className="lebih3">{t(B.pilihan.isi)}</p>
        {/* ↓ daftar proyek pilihan */}
        <ul className="arah">
          {/* ↓ satu proyek: nama dan penjelasan singkat */}
          {B.pilihan.daftar.map((d) => <li key={d.ke}><Tautan ke="proyek" ruang={d.ke}><b>{d.nama}</b><span>{t(d.isi)}</span></Tautan></li>)}
        </ul>{/* akhir dari: daftar proyek pilihan */}
        {/* ↓ tombol lihat semua proyek */}
        <p className="tombol"><Tautan ke="proyek">{t(B.pilihan.tombol)}</Tautan></p>
      </Ruang>{/* akhir dari: ruang 6 */}

      {/* ↓ ruang 7: pendidikan, punya 2 tab */}
      <Ruang id="pendidikan" babak={2}>
        {/* ↓ judul ruang */}
        <Judul teks={t(B.belajar.judul)} />
        {/* ↓ isi yang bertab */}
        <Babak
          ke={6}                // nomor ruang ini, dihitung dari 0
          nama={B.belajar.nama} // nama kedua tab
          isi={[                // isi kedua tab
            // ↓ tab pertama: kuliah
            <div key="a">
              {/* ↓ daftar sekolah */}
              <ol className="riwayat">
                {/* ↓ satu sekolah: tahun, nama, keterangan */}
                {B.belajar.sekolah.map(([a, b, c]) => <li key={t(b)}><i>{a}</i><span><b>{t(b)}</b>{t(c)}</span></li>)}
              </ol>{/* akhir dari: daftar sekolah */}
              {/* ↓ cerita selama kuliah */}
              {B.belajar.kuliah.map(([a, b], i) => <div key={t(a)} className={`bab ${i > 1 ? 'lebih2' : i ? 'lebih3' : ''}`}>
                {/* ↓ judul kecil */}
                <h3>{t(a)}</h3>
                {/* ↓ isinya */}
                <p>{t(b)}</p>
              </div>)}{/* akhir dari: cerita selama kuliah */}
            </div>, // akhir dari: tab pertama
            // ↓ tab kedua: sertifikat dan pelatihan
            <ol key="b" className="riwayat">
              {/* ↓ satu pelatihan: tahun, nama, keterangan */}
              {B.belajar.daftar.map(([a, b, c], i) => <li key={t(b)} className={i === 4 ? 'lebih3' : ''}><i>{a}</i><span><b>{t(b)}</b>{t(c)}</span></li>)}
            </ol>, // akhir dari: tab kedua
          ]} />{/* akhir dari: isi kedua tab */}
      </Ruang>{/* akhir dari: ruang 7 */}

      {/* ↓ ruang 8: pilihan halaman berikutnya */}
      <Ruang id="lantai">
        {/* ↓ judul ruang */}
        <Judul teks={t(B.lantai.judul)} />
        {/* ↓ kalimat ajakan */}
        <p>{t(B.lantai.isi)}</p>
        {/* ↓ daftar halaman */}
        <ul className="arah besar">
          {/* ↓ satu halaman */}
          {B.lantai.daftar.map((d) => <li key={d.ke}>
            {/* ↓ klik untuk pindah */}
            <Tautan ke={d.ke}>
              {/* ↓ nama halaman */}
              <b>{t(HALAMAN.find((h) => h.id === d.ke).nama)}</b>
              {/* ↓ penjelasan singkat */}
              <span>{t(d.isi)}</span>
            </Tautan>{/* akhir dari: klik untuk pindah */}
          </li>)}{/* akhir dari: satu halaman */}
        </ul>{/* akhir dari: daftar halaman */}
      </Ruang>{/* akhir dari: ruang 8 */}
      {/* ↓ bagian paling bawah */}
      <Kaki />
      {/* ↓ jendela ringkasan, hanya kalau sedang dibuka */}
      {ringkas && <Ringkasan tutup={() => setRingkas(false)} />}
      {/* ↓ tulisan ajakan menggulir */}
      <p className="gulir" aria-hidden="true">{t(UI.gulir)}</p>
    </> // akhir dari: pembungkus
  )     // akhir dari: yang ditampilkan
}       // akhir dari: halaman Beranda
