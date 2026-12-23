// BERKAS INI: tombol Coba font. Hanya muncul saat npm run dev, tidak ikut ke web yang online

import { useEffect, useState } from 'react' // alat bawaan React
import { useWeb } from '../konteks.js'      // data bersama (bahasa dan lainnya)
import { HURUF_PILIHAN as H, PAKAI, cariHuruf, intipSemua } from '../huruf.js' // daftar font dan font yang dipakai

// Alat bantu untuk memilih huruf. Hanya muncul saat npm run dev, tidak ikut di web yang online.
export const ADA_PEMILIH = import.meta.env.DEV // tombol ini hanya muncul saat web dijalankan di komputer
export function hurufTersimpan() {             // mencari font yang terakhir dicoba
  if (!ADA_PEMILIH) return PAKAI               // di web yang sudah jadi selalu pakai font di huruf.js
  const u = new URLSearchParams(location.search).get('huruf') // baca pilihan dari alamat, contoh ?huruf=fredoka
  if (u) return cariHuruf(u).timbul.id         // pakai kalau ada
  // ↓ kalau tidak, pakai pilihan yang tersimpan
  try { return cariHuruf(localStorage.getItem('huruf')).timbul.id } catch { return PAKAI }
} // akhir dari: mencari font yang terakhir dicoba

// ↓ gambar panah kiri atau kanan
const Panah = ({ kiri }) => <svg viewBox="0 0 24 24" aria-hidden="true">
  {/* ↓ garis panahnya */}
  <path
    d={kiri ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} // bentuk panah ke kiri atau ke kanan
    fill="none"                                  // bagian dalam tidak diisi warna
    stroke="currentColor"                        // warna garis ikut warna teks
    strokeWidth="2.6"                            // tebal garis
    strokeLinecap="round"                        // ujung garis membulat
    // ↓ sudut garis membulat
    strokeLinejoin="round" />
</svg> // akhir dari: gambar panah kiri atau kanan

const KABAR = {                                    // kabar yang bisa tampil di bawah
  muat: { id: 'Sedang dipasang', en: 'Applying' }, // saat font sedang dipasang
  jadi: { id: 'Sudah terpasang di semua halaman', en: 'Applied to every page' }, // saat berhasil
  // ↓ saat gagal
  gagal: { id: 'Gagal dimuat. Muat ulang halaman ini, lalu coba lagi.', en: 'Could not load it. Reload this page and try again.' },
} // akhir dari: kabar yang bisa tampil di bawah

export default function PilihHuruf({ huruf, ganti, kabar }) { // tombol dan kotak coba font
  const { t } = useWeb()                              // penerjemah teks sesuai bahasa
  const [buka, setBuka] = useState(false)             // benar kalau kotaknya sedang dibuka
  const i = H.findIndex((h) => h.timbul.id === huruf), h = H[i] // nomor dan data font sekarang
  useEffect(() => { if (buka) intipSemua() }, [buka]) // muat contoh semua font saat kotak dibuka
  // ↓ ganti ke font nomor n, setelah yang terakhir kembali ke awal
  const ke = (n) => ganti(H[(n + H.length) % H.length].timbul.id)
  // ↓ saat tertutup hanya tampil satu tombol
  if (!buka) return <button type="button" className="huruf-buka" onClick={() => setBuka(true)}>
    {/* ↓ gambar Aa */}
    <b>Aa</b>
    {/* ↓ tulisan tombolnya */}
    <span>{t({ id: 'Coba font', en: 'Try fonts' })}</span>
  </button> // akhir dari: saat tertutup hanya tampil satu tombol
  return (  // yang ditampilkan saat dibuka
    // ↓ kotak pemilih font
    <div className="huruf-pilih" role="group" aria-label={t({ id: 'Pilih font', en: 'Pick a font' })}>
      {/* ↓ baris atas */}
      <div className="huruf-atas">
        {/* ↓ tombol font sebelumnya */}
        <button type="button" aria-label={t({ id: 'Font sebelumnya', en: 'Previous font' })} onClick={() => ke(i - 1)}>
          {/* ↓ panah kiri */}
          <Panah kiri />
        </button>{/* akhir dari: tombol font sebelumnya */}
        {/* ↓ nama font sekarang */}
        <p aria-live="polite">
          {/* ↓ dua nama font */}
          <b>
            {/* ↓ nama font besar, ditulis dengan fontnya sendiri */}
            <span style={{ fontFamily: `'${h.timbul.nama}'` }}>{h.timbul.nama}</span>
            {/* ↓ nama font miring, ditulis dengan fontnya sendiri */}
            <i style={{ fontFamily: `'${h.miring.nama}'` }}>{h.miring.nama}</i>
          </b>{/* akhir dari: dua nama font */}
          {/* ↓ kesan font itu */}
          <small>{t(h.kesan)}</small>
        </p>{/* akhir dari: nama font sekarang */}
        {/* ↓ tombol font berikutnya */}
        <button type="button" aria-label={t({ id: 'Font berikutnya', en: 'Next font' })} onClick={() => ke(i + 1)}>
          {/* ↓ panah kanan */}
          <Panah />
        </button>{/* akhir dari: tombol font berikutnya */}
      </div>{/* akhir dari: baris atas */}
      {/* ↓ deretan nomor font */}
      <ol>
        {/* ↓ untuk tiap font */}
        {H.map((q, n) => <li key={q.timbul.id}>
          {/* ↓ satu tombol nomor */}
          <button
            type="button"                                // tombol biasa
            aria-pressed={n === i}                       // tandai yang sedang dipakai
            aria-label={`${n + 1}, ${q.timbul.nama} dan ${q.miring.nama}`} // nama font untuk pembaca layar
            style={{ fontFamily: `'${q.timbul.nama}'` }} // nomornya ditulis dengan font itu
            // ↓ pilih font ini saat diklik
            onClick={() => ke(n)}>
            {/* ↓ tulisan nomornya */}
            {n + 1}
          </button>{/* akhir dari: satu tombol nomor */}
        </li>)}{/* akhir dari: untuk tiap font */}
      </ol>{/* akhir dari: deretan nomor font */}
      {/* ↓ baris kabar */}
      <p className={`huruf-kabar ${kabar}`} role="status">
        {/* ↓ isi kabar, atau nomor font */}
        {t(KABAR[kabar] || { id: `Nomor ${i + 1} dari ${H.length}`, en: `Number ${i + 1} of ${H.length}` })}
      </p>{/* akhir dari: baris kabar */}
      {/* ↓ tombol tutup */}
      <button type="button" className="huruf-tutup" onClick={() => setBuka(false)}>
        {/* ↓ tulisan tombol tutup */}
        {t({ id: 'Tutup', en: 'Close' })}
      </button>{/* akhir dari: tombol tutup */}
    </div> // akhir dari: kotak pemilih font
  )        // akhir dari: yang ditampilkan saat dibuka
}          // akhir dari: tombol dan kotak coba font
