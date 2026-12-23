// BERKAS INI: nama, menu, kontak, dan tulisan tombol
// Tulisan umum. Tiap teks punya dua versi: id (Indonesia) dan en (Inggris).
// ↓ nama yang dipakai di menu dan bagian bawah halaman: panggil, sapa, lengkap
export const NAMA = { panggil: 'Chandra', sapa: 'Muhamad Chandra', lengkap: 'Muhamad Chandra Darmawan' }

export const HALAMAN = [                 // daftar halaman di menu atas
  {                                      // halaman 1
    id: 'beranda',                       // kode halaman, dipakai di alamat web. Jangan diubah
    nama: { id: 'Beranda', en: 'Home' }, // nama di menu, id = Indonesia, en = Inggris
    // ↓ judul di tab browser
    judul: { id: 'Muhamad Chandra, Data Scientist & AI Engineer', en: 'Muhamad Chandra, Data Scientist & AI Engineer' }
  },                                              // akhir dari: halaman 1
  {                                               // halaman 2
    id: 'proyek',                                 // kode halaman, dipakai di alamat web. Jangan diubah
    nama: { id: 'Proyek', en: 'Projects' },       // nama di menu, id = Indonesia, en = Inggris
    judul: { id: 'Proyek, Muhamad Chandra', en: 'Projects, Muhamad Chandra' } // judul di tab browser
  },                                              // akhir dari: halaman 2
  {                                               // halaman 3
    id: 'pengalaman',                             // kode halaman, dipakai di alamat web. Jangan diubah
    nama: { id: 'Pengalaman', en: 'Experience' }, // nama di menu, id = Indonesia, en = Inggris
    judul: { id: 'Pengalaman, Muhamad Chandra', en: 'Experience, Muhamad Chandra' } // judul di tab browser
  },                                              // akhir dari: halaman 3
  // ↓ halaman 4
  { id: 'kontak', nama: { id: 'Kontak', en: 'Contact' }, judul: { id: 'Kontak, Muhamad Chandra', en: 'Contact, Muhamad Chandra' } },
] // akhir dari: daftar halaman di menu atas

export const KONTAK = [ // daftar kontak. Email, LinkedIn, dan GitHub diganti di sini
  // ↓ kontak 1: teks = yang tampil, url = alamat yang dibuka
  { id: 'gmail', nama: 'Gmail', teks: 'muhamadchandra.d19@gmail.com', url: 'mailto:muhamadchandra.d19@gmail.com' },
  // ↓ kontak 2: teks = yang tampil, url = alamat yang dibuka
  { id: 'linkedin', nama: 'LinkedIn', teks: 'muhamadchandra9', url: 'https://www.linkedin.com/in/muhamadchandra9' },
  // ↓ kontak 3: teks = yang tampil, url = alamat yang dibuka
  { id: 'github', nama: 'GitHub', teks: 'mchndrad', url: 'https://github.com/mchndrad' },
] // akhir dari: daftar kontak

export const UI = {                                          // tulisan tombol dan label di semua halaman
  gulir: { id: 'Gulir, liftnya turun', en: 'Scroll, the lift goes down' }, // ajakan menggulir di pojok bawah Beranda
  peran: { id: 'Peran', en: 'Role' },                        // label "Peran"
  waktu: { id: 'Waktu', en: 'When' },                        // label "Waktu"
  untuk: { id: 'Untuk', en: 'For' },                         // label "Untuk"
  cerita: { id: 'Cerita', en: 'Story' },                     // nama tab pertama
  tugas: { id: 'Tugas saya', en: 'What I did' },             // nama tab kedua
  hasil: { id: 'Hasil', en: 'Results' },                     // nama tab ketiga
  temuan: { id: 'Yang saya temukan', en: 'What I found' },   // judul bagian temuan di halaman Proyek
  jadinya: { id: 'Yang dihasilkan', en: 'What came out of it' }, // judul bagian temuan di halaman Pengalaman
  catatan: { id: 'Yang saya pelajari', en: 'What I learned' }, // judul bagian pelajaran
  sambung: { id: 'Nyambung ke', en: 'Connects to' },         // label "Nyambung ke"
  alat: { id: 'Dibuat dengan', en: 'Built with' },           // judul daftar alat
  pakai: { id: 'Alat yang dipakai', en: 'Tools used' },      // judul daftar alat versi kedua
  lihat: { id: 'Lihat tampilannya', en: 'See the screens' }, // tombol galeri gambar
  tutup: { id: 'Tutup', en: 'Close' },                       // tombol tutup
  sebelum: { id: 'Sebelumnya', en: 'Previous' },             // tombol sebelumnya
  sesudah: { id: 'Berikutnya', en: 'Next' },                 // tombol berikutnya
  dari: { id: 'dari', en: 'of' },                            // kata "dari", misalnya 1 dari 8
  daftarProyek: { id: 'Daftar proyek', en: 'Project list' }, // judul daftar proyek di tombol lift
  daftarPengalaman: { id: 'Daftar pengalaman', en: 'Experience list' }, // judul daftar pengalaman di tombol lift
  muat: { id: 'Lift sedang disiapkan', en: 'Getting the lift ready' }, // tulisan saat web dimuat
  selamat: { id: 'Selamat datang di tambang data', en: 'Welcome to the data mine' }, // sambutan saat web dibuka
  menuju: { id: 'Turun ke', en: 'Going to' },                // tulisan pintu lift saat turun
  naik: { id: 'Naik ke', en: 'Going up to' },                // tulisan pintu lift saat naik
  salin: { id: 'Salin email', en: 'Copy email' },            // tombol salin email
  tersalin: { id: 'Email tersalin', en: 'Email copied' },    // tulisan setelah email disalin
  bahasa: { id: 'Ganti bahasa', en: 'Change language' },     // nama tombol ganti bahasa, untuk pembaca layar
  utama: { id: 'Menu utama', en: 'Main menu' },              // nama menu, untuk pembaca layar
  lewati: { id: 'Langsung ke isi', en: 'Skip to content' },  // tautan lewati menu, untuk pembaca layar
}                                                            // akhir dari: tulisan tombol dan label di semua halaman
