// BERKAS INI: judul besar yang hurufnya campuran
// Judul campuran: *kata* memakai serif miring, sisanya huruf timbul 3D, dan | berarti pindah baris.
// Dipecah per huruf supaya bisa masuk dan keluar satu satu. Pembaca layar tetap membaca kalimat utuhnya.
export const polos = (s) => s.replace(/\*/g, '').replace(/\|/g, ' ') // membuang tanda * dan | dari judul, untuk pembaca layar

function kataKata(baris) {                        // memecah satu baris judul jadi kata, sambil mencatat mana yang miring
  const kata = [[]]                               // tempat menampung kata
  let miring = false                              // awalnya tidak miring
  for (const c of baris) {                        // baca huruf satu per satu
    if (c === '*') { miring = !miring; continue } // tanda * menyalakan atau mematikan huruf miring
    if (c === ' ') { if (kata.at(-1).length) kata.push([]); continue } // spasi memulai kata baru
    const k = kata.at(-1), r = k.at(-1)           // kata sekarang dan potongan terakhirnya
    if (r && r.miring === miring) r.teks += c     // gaya hurufnya sama, sambung ke potongan terakhir
      else k.push({ miring, teks: c })            // gaya hurufnya beda, buat potongan baru
  }                                               // akhir dari: baca huruf satu per satu
  return kata.filter((k) => k.length)             // buang kata kosong
}                                                 // akhir dari: memecah satu baris judul jadi kata, sambil mencatat mana

export default function Judul({ as: T = 'h2', teks, className }) { // judul: as = jenis judulnya (h1, h2), teks = isinya
  let n = 0 // penghitung huruf untuk urutan animasi
  return (  // yang ditampilkan
    // ↓ elemen judul, pembaca layar membaca teks polosnya
    <T aria-label={polos(teks)} className={`campur${className ? ' ' + className : ''}`}>
      {/* ↓ tanda | memulai baris baru */}
      {teks.split('|')
        .map((b, k) => ( // untuk tiap baris
          // ↓ satu baris
          <span key={k} className="baris" aria-hidden="true">
            {/* ↓ spasi antar baris */}
            {k > 0 && ' '}
            {/* ↓ untuk tiap kata */}
            {kataKata(b).map((w, i) => (
              // ↓ satu kata
              <span key={i}>
                {/* ↓ spasi antar kata */}
                {i > 0 && ' '}
                {/* ↓ pembungkus supaya kata tidak terpotong */}
                <span className="kata">
                  {/* ↓ untuk tiap potongan */}
                  {w.map((r, m) => (
                    // ↓ gaya miring atau gaya timbul
                    <span key={m} className={r.miring ? 'miring' : 'timbul'}>
                      {/* ↓ tiap huruf dipisah supaya muncul satu per satu */}
                      {[...r.teks].map((c, j) => <span key={j} className="hrf" style={{ '--i': n++ }}>{c}</span>)}
                    </span> // akhir dari: gaya miring atau gaya timbul
                  ))}{/* akhir dari: untuk tiap potongan */}
                </span>{/* akhir dari: pembungkus supaya kata tidak terpotong */}
              </span> // akhir dari: satu kata
            ))}{/* akhir dari: untuk tiap kata */}
          </span> // akhir dari: satu baris
        ))}{/* akhir dari: untuk tiap baris */}
    </T> // akhir dari: elemen judul, pembaca layar membaca teks polosnya
  )      // akhir dari: yang ditampilkan
}        // akhir dari: judul
