// BERKAS INI: gerakan angka dan huruf pada tulisan
// Gerakan kecil pada tulisan: angka yang menghitung naik dan kata yang disusun dari huruf acak
// ↓ benar kalau pengunjung meminta gerakan dikurangi di perangkatnya
const pelan = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const simpul = (e) => [...e.childNodes].find((n) => n.nodeType === 3) // ambil bagian teks polos dari sebuah elemen

function jalankan(e, lama, gambar) { // mesin animasi teks: elemen, lama gerak (milidetik), dan cara menggambarnya
  const n = simpul(e)                // teks polos yang akan digerakkan
  if (!n) return                     // berhenti kalau tidak ada teksnya
  // ↓ ingat teks aslinya supaya bisa dikembalikan
  const asli = e.dataset.asli && e.dataset.kini === n.nodeValue ? e.dataset.asli : n.nodeValue
  e.dataset.asli = asli                                    // simpan teks asli di elemennya
  cancelAnimationFrame(e._raf)                             // hentikan animasi lama kalau masih berjalan
  const mulai = performance.now()                          // catat waktu mulai
  const f = (w) => {                                       // dipanggil terus menerus tiap bingkai gambar
    const u = Math.min(1, Math.max(0, (w - mulai) / lama)) // kemajuan animasi, dari 0 (mulai) sampai 1 (selesai)
    n.nodeValue = e.dataset.kini = u < 1 ? gambar(asli, u) : asli // tulis teks sementara, atau teks asli kalau sudah selesai
    if (u < 1) e._raf = requestAnimationFrame(f)           // lanjut ke bingkai berikutnya selama belum selesai
  }                                                        // akhir dari: dipanggil terus menerus tiap bingkai gambar
  f(mulai)                                                 // langsung jalankan bingkai pertama
}                                                          // akhir dari: mesin animasi teks

// 5.644, 0,914, 66%, 08.00: bentuk tulisannya tetap, angkanya saja yang naik
export function hitungNaik(panel) {                  // angka hasil proyek berhitung naik dari nol
  if (pelan()) return                                // lewati kalau gerakan dikurangi
  panel?.querySelectorAll('.angka dt')               // cari semua angka besar di panel ini
    .forEach((e, i) => {                             // kerjakan satu per satu
      if (/\d\d[.:]00$/.test(simpul(e)?.nodeValue || '')) return // jam seperti 07.00 tidak perlu dihitung naik
      jalankan(e, 900 + i * 160, (s, u) => {         // lama hitungan 900 milidetik, angka berikutnya 160 lebih lama
        const k = 1 - Math.pow(1 - u, 4),            // cepat di awal lalu melambat di akhir
          digit = s.replace(/\D/g, ''),              // ambil angkanya saja tanpa titik, koma, atau persen
          v = String(Math.round(Number(digit) * k)).padStart(digit.length, '0') // nilai sementara dengan jumlah digit yang sama
        let a = 0                                    // penunjuk digit yang sedang dipakai
        const hasil = s.replace(/\d/g, () => v[a++]) // masukkan digit sementara ke bentuk teks aslinya
        // ↓ buang nol di depan, kecuali untuk angka desimal
        return /[.,]\d{1,2}(\D|$)|^0[.,]/.test(s) ? hasil : hasil.replace(/^[0.,]+(?=\d)/, '')
      }) // akhir dari: lama hitungan 900 milidetik, angka berikutnya 160 lebih lama
    })   // akhir dari: kerjakan satu per satu
}        // akhir dari: angka hasil proyek berhitung naik dari nol

const HURUF = 'abcdefghikmnoprstuvwxyz', BESAR = 'ABCDEFGHKLMNOPRSTUVXYZ' // huruf acak yang dipakai saat nama tempat disusun
export function susunKata(e) {                       // nama tempat tersusun dari huruf acak jadi nama yang benar
  if (!e || pelan()) return                          // lewati kalau tidak ada elemennya atau gerakan dikurangi
  jalankan(e, 1000, (s, u) => [...s].map((c, i) => { // lama gerak 1000 milidetik, dikerjakan per huruf
    // ↓ huruf yang gilirannya sudah lewat tampil benar, tanda baca dibiarkan
    if (!/[a-z]/i.test(c) || u * 1.25 > i / s.length + .25) return c
    const l = c === c.toUpperCase() ? BESAR : HURUF // huruf besar diganti huruf besar, huruf kecil diganti huruf kecil
    return l[Math.floor(Math.random() * l.length)]  // pilih satu huruf secara acak
  })                                                // akhir dari: lama gerak 1000 milidetik, dikerjakan per huruf
    .join(''))                                      // gabungkan lagi jadi satu teks
}                                                   // akhir dari: nama tempat tersusun dari huruf acak jadi nama yang

// Dua hal kecil yang bikin judul rapi di semua font dan layar:
// 1. baris yang kepanjangan dikecilkan, supaya tidak patah jadi tiga baris
// 2. ekor huruf miring yang keluar ke kiri digeser, supaya tepi kirinya tetap lurus
export function rapikanJudul(dalam = document) {       // merapikan judul besar supaya tidak terpotong dan sejajar di kiri
  const x = document.createElement('canvas').getContext('2d') // kanvas tersembunyi untuk mengukur lebar huruf
  dalam.querySelectorAll('.campur')                    // cari semua judul dua font
    .forEach((h) => {                                  // kerjakan satu per satu
      h.style.fontSize = ''                            // kembalikan ukuran huruf ke aslinya dulu
      const baris = [...h.querySelectorAll('.baris')], // semua baris di judul ini
        satu = getComputedStyle(baris[0]).display === 'inline' // benar kalau di layar ini judulnya jadi satu baris menyambung
      const geser = () => baris.forEach((b) => {       // geser baris yang diawali huruf miring supaya ekornya tidak keluar batas
        b.style.marginLeft = ''                        // hapus geseran lama
        const m = b.firstElementChild?.querySelector('.kata')?.firstElementChild // huruf pertama di baris ini
        if (!m?.classList.contains('miring')) return   // lewati kalau bukan huruf miring
        const g = getComputedStyle(m)                  // ambil ukuran dan jenis huruf yang sedang dipakai
        x.font = `${g.fontStyle} ${g.fontWeight} ${g.fontSize} ${g.fontFamily}` // pakai huruf yang sama untuk mengukur
        // ↓ seberapa jauh ekor hurufnya keluar ke kiri
        const lebih = x.measureText(m.textContent[0]).actualBoundingBoxLeft - parseFloat(g.fontSize) * 0.03
        if (lebih > 1) b.style.marginLeft = `${lebih.toFixed(1)}px` // geser ke kanan sebanyak ekor itu
      })                                                // akhir dari: geser baris yang diawali huruf miring supaya ekornya tidak
      geser()                                           // jalankan geseran
      if (satu) return                                  // judul satu baris tidak perlu dikecilkan
      const patah = () => baris.some((b) => {           // cek apakah ada baris yang patah jadi dua
        const k = [...b.querySelectorAll('.kata')].map((e) => e.getBoundingClientRect().left); // posisi kiri tiap kata
        return k.some((v, i) => i > 0 && v <= k[i - 1]) // patah kalau kata berikutnya mulai lebih kiri dari kata sebelumnya
      })                                                // akhir dari: cek apakah ada baris yang patah jadi dua
      let u = parseFloat(getComputedStyle(h).fontSize)  // ukuran huruf sekarang
      for (let i = 0; i < 7 && patah(); i++) {          // coba kecilkan paling banyak 7 kali
        u *= 0.95;                                      // kecilkan 5 persen tiap kali
        h.style.fontSize = `${u.toFixed(1)}px`;         // pasang ukuran barunya
        geser()                                         // geser lagi karena ukurannya berubah
      }                                                 // akhir dari: coba kecilkan paling banyak 7 kali
    })                                                  // akhir dari: kerjakan satu per satu
}                                                       // akhir dari: merapikan judul besar supaya tidak terpotong dan sejajar di
