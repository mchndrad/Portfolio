// BERKAS INI: semua tulisan lima pengalaman
// Lima pengalaman, dari yang terbaru. Makin dalam lapisan tanahnya, makin lama waktunya.
// Susunan datanya sama dengan proyek.js. Bagian "sambung" menunjuk ke cerita berikutnya.
export const PENGALAMAN_INTRO = { // tulisan pembuka halaman Pengalaman
  // ↓ judul halaman. * = huruf miring, | = pindah baris
  judul: { id: 'Pengalaman|*lapis demi lapis*', en: 'Experience|*layer by layer*' },
  isi: { // paragraf pertama
    // ↓ versi Indonesia
    id: 'Makin turun liftnya, makin jauh ke belakang waktunya. Mulai dari yang sekarang sampai pekerjaan pertama saya di tahun 2023.',
    // ↓ versi Inggris
    en: 'The deeper the lift goes, the further back in time. It starts from now and ends with my first job in 2023.',
  },        // akhir dari: paragraf pertama
  benang: { // paragraf kedua, tentang hubungan antar bagiannya
    // ↓ versi Indonesia
    id: 'Dibaca dari bawah, urutannya begini: saya mulai dari membuat website, turun ke lapangan mengumpulkan data, mengatur orang di acara kampus, lalu masuk ke data science.',
    // ↓ versi Inggris
    en: 'Read from the bottom up, it goes like this: I started with websites, went into the field to collect data, organized people at a campus event, then moved into data science.',
  }, // akhir dari: paragraf kedua, tentang hubungan antar bagiannya
}    // akhir dari: tulisan pembuka halaman Pengalaman

export const PENGALAMAN = [             // daftar pengalaman. Kalau urutannya diubah, samakan juga di tiga/ruang/index.js
  {                                     // mulai pengalaman ke 1: Data Science Specialist
    id: 'asah',                         // kode pengalaman ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: 'Data Science Specialist',    // nama pengalaman di menu dan daftar
    judul: 'Data Science|*Specialist*', // judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    cap: 'lg-asah-saja',                // logo kecil di daftar, nama berkasnya di public/gambar
    // ↓ logo di bawah judul: nama berkas, keterangan, tinggi logo
    logo: [['lg-asah', { id: 'Asah, dipimpin Dicoding dan didukung GoTo', en: 'Asah, led by Dicoding and supported by GoTo' }, 66]],
    logoSaja: true, // true = nama tempat tidak ditulis lagi karena sudah ada di logo
    // ↓ nama tempatnya, id = Indonesia, en = Inggris
    tempat: { id: 'Asah 2026 oleh Dicoding, didukung GoTo', en: 'Asah 2026 by Dicoding, supported by GoTo' },
    tahun: '2026', // tahun yang tampil di daftar
    // ↓ keterangan pendek di daftar, id = Indonesia, en = Inggris
    pendek: { id: 'Asah 2026, Dicoding', en: 'Asah 2026, Dicoding' },
    // ↓ peran saya, id = Indonesia, en = Inggris
    peran: { id: 'Peserta jalur Data Science Specialist', en: 'Data Science Specialist path participant' },
    waktu: { id: 'Agustus sampai Desember 2026', en: 'August to December 2026' }, // waktunya, id = Indonesia, en = Inggris
    // ↓ dibuat untuk siapa, id = Indonesia, en = Inggris
    untuk: { id: 'Studi Independen Bersertifikat', en: 'Certified Independent Study program' },
    info: [                                          // fakta singkat di tab Cerita: nama fakta lalu isinya
      [                                              // fakta 1: nama lalu isinya
        { id: 'Tim capstone', en: 'Capstone team' }, // nama faktanya
        // ↓ isi faktanya
        { id: 'Enam orang: dua AI, dua full-stack, dua data', en: 'Six people: two AI, two full-stack, two data' }
      ],      // akhir dari: fakta 1
      [{ id: 'Klien', en: 'Client' }, { id: 'Batik Tjah Ayoe', en: 'Batik Tjah Ayoe' }], // fakta 2: nama lalu isinya
    ],        // akhir dari: fakta singkat di tab Cerita
    cerita: { // isi tab Cerita: judul kecil lalu paragrafnya
      id: [   // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Programnya', 'Asah adalah program belajar satu semester. Isinya kelas teknis, latihan soft skill, konsultasi mingguan, dan ditutup dengan proyek capstone untuk klien sungguhan.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Peran saya', 'Di capstone saya memegang bagian data. Saya yang menerjemahkan kebutuhan toko menjadi pertanyaan, lalu menyiapkan data yang dipakai tim AI dan full-stack.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Yang dipelajari di kelas', 'Python, SQL, analisis data, machine learning, dan matematika untuk data science.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['The program', 'Asah is a one semester learning program with technical classes, soft skill training, weekly consultations, and a capstone project for a real client.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['My role', 'In the capstone I am on the data side. I turn what the shop needs into questions, then prepare the data that the AI and full-stack members use.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['What the classes covered', 'Python, SQL, data analysis, machine learning, and mathematics for data science.'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        ['Menyelesaikan kelas', 'Tujuh tugas utama data science, semuanya selesai.'], // tugas 1, versi Indonesia
        // ↓ tugas 2, versi Indonesia
        ['Memahami klien', 'Menerjemahkan masalah toko menjadi 16 pertanyaan bisnis yang bisa dijawab data.'],
        // ↓ tugas 3, versi Indonesia
        ['Menjaga kualitas data', 'Membersihkan dan memeriksa katalog, lalu menyerahkannya ke tim AI dan full-stack.'],
        ['Menulis temuan', 'Merangkum hasil analisis menjadi rekomendasi untuk pemilik usaha.'], // tugas 4, versi Indonesia
        ['Membangun tampilan', 'Membuat dashboard dan ikut mengerjakan frontend.'], // tugas 5, versi Indonesia
        // ↓ tugas 6, versi Indonesia
        ['Bekerja bareng', 'Memakai branch dan pull request di GitHub, ditambah konsultasi tiap minggu.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        ['Finishing the classes', 'Seven main data science quests, all completed.'], // tugas 1, versi Inggris
        // ↓ tugas 2, versi Inggris
        ['Understanding the client', 'Turned the shop problem into 16 business questions that data can answer.'],
        // ↓ tugas 3, versi Inggris
        ['Guarding data quality', 'Cleaned and checked the catalog, then handed it over to the AI and full-stack members.'],
        // ↓ tugas 4, versi Inggris
        ['Writing the findings', 'Summed up the analysis into recommendations for the business owner.'],
        ['Building the interface', 'Made the dashboard and helped with the frontend.'], // tugas 5, versi Inggris
        // ↓ tugas 6, versi Inggris
        ['Working together', 'Used branches and pull requests on GitHub, plus a consultation every week.'],
      ],     // akhir dari: versi Inggris
    },       // akhir dari: isi tab Tugas saya
    angka: [ // angka besar di tab Hasil: angkanya lalu keterangannya
      // ↓ angka 1 dan keterangannya
      ['7', { id: 'tugas utama data science, semuanya selesai', en: 'main data science quests, all finished' }],
      ['6', { id: 'orang dalam satu tim', en: 'people in the team' }], // angka 2 dan keterangannya
      ['16', { id: 'pertanyaan bisnis dari klien', en: 'business questions from the client' }], // angka 3 dan keterangannya
    ],        // akhir dari: angka besar di tab Hasil
    temuan: { // bagian "Yang dihasilkan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Katalog 33 produk dan 35 tanya jawab yang siap dipakai chatbot.', 'Dashboard admin dan model perkiraan harga untuk pemilik toko.'],
      // ↓ daftarnya, versi Inggris
      en: ['A catalog of 33 products and 35 FAQs, ready for the chatbot.', 'An admin dashboard and a price estimation model for the shop owner.'],
    },         // akhir dari: bagian "Yang dihasilkan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'Ini kerja tim pertama saya yang penuh lewat GitHub. Saya jadi terbiasa memakai branch dan pull request.',
      // ↓ isinya, versi Inggris
      en: 'This was my first project run fully through GitHub as a team. I got used to working with branches and pull requests.',
    }, // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    // ↓ bagian "Nyambung ke": kode tujuan lalu kalimatnya
    sambung: ['proyek/batik-tjah-ayoe', { id: 'Lihat proyek capstone', en: 'See the capstone project' }],
    // ↓ alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    alat: ['Python', 'pandas', 'scikit-learn', 'Streamlit', 'React', 'GitHub'],
    tautan: [],                // tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    gambar: [],                // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },                           // akhir dari: mulai pengalaman ke 1
  {                            // mulai pengalaman ke 2: Data Scientist
    id: 'idx-partners',        // kode pengalaman ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: 'Data Scientist',    // nama pengalaman di menu dan daftar
    judul: 'Data *Scientist*', // judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    cap: 'lg-idx',             // logo kecil di daftar, nama berkasnya di public/gambar
    // ↓ logo di bawah judul: nama berkas, keterangan, tinggi logo
    logo: [['lg-idx', 'ID/X Partners', 30], ['lg-rakamin', 'Rakamin', 22]],
    // ↓ nama tempatnya, id = Indonesia, en = Inggris
    tempat: { id: 'ID/X Partners lewat Rakamin Academy', en: 'ID/X Partners through Rakamin Academy' },
    tahun: '2025', // tahun yang tampil di daftar
    // ↓ keterangan pendek di daftar, id = Indonesia, en = Inggris
    pendek: { id: 'Magang ID/X Partners', en: 'ID/X Partners internship' },
    peran: { id: 'Magang berbasis proyek', en: 'Project based intern' }, // peran saya, id = Indonesia, en = Inggris
    waktu: { id: 'Oktober sampai November 2025', en: 'October to November 2025' }, // waktunya, id = Indonesia, en = Inggris
    untuk: { id: 'Magang virtual', en: 'Virtual internship' }, // dibuat untuk siapa, id = Indonesia, en = Inggris
    info: [ // fakta singkat di tab Cerita: nama fakta lalu isinya
      // ↓ fakta 1: nama lalu isinya
      [{ id: 'Topiknya', en: 'Topic' }, { id: 'Risiko gagal bayar kredit', en: 'Credit default risk' }],
      [                                           // fakta 2: nama lalu isinya
        { id: 'Hasil akhir', en: 'Deliverable' }, // nama faktanya
        { id: 'Model, rekomendasi, dan presentasi', en: 'Model, recommendations, and presentation' } // isi faktanya
      ],                                          // akhir dari: fakta 2
    ],                                            // akhir dari: fakta singkat di tab Cerita
    cerita: {                                     // isi tab Cerita: judul kecil lalu paragrafnya
      id: [                                       // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Tugasnya', 'Saya diberi satu masalah bisnis: perusahaan pembiayaan ingin tahu peminjam mana yang berisiko gagal bayar sebelum pinjamannya disetujui.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Cara saya mengerjakan', 'Saya memperlakukannya seperti proyek sungguhan. Mulai dari data mentah yang berantakan, membangun dan mengadu model, sampai presentasi yang bisa dimengerti orang bisnis.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Yang dicari', 'Pola risiko dari jumlah pinjaman, suku bunga, rasio utang terhadap penghasilan, dan pendapatan tahunan.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['The task', 'I got one business problem: a lending company wants to know which borrowers are likely to default before the loan is approved.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['How I worked on it', 'I treated it like a real project, from messy raw data, to building and comparing models, to a presentation that business people can follow.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['What I looked for', 'Risk patterns in loan amount, interest rate, debt to income ratio, and annual income.'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        // ↓ tugas 1, versi Indonesia
        ['Menjelajahi data', 'Mencari pola risiko dari jumlah pinjaman, bunga, rasio utang, dan penghasilan.'],
        // ↓ tugas 2, versi Indonesia
        ['Membereskan data', 'Membuang kolom yang terlalu kosong, lalu mengisi sisanya dengan median dan modus.'],
        // ↓ tugas 3, versi Indonesia
        ['Melatih tiga model', 'Logistic Regression, Random Forest, dan Decision Tree, dinilai dengan ukuran yang sama.'],
        ['Memilih pemenang', 'Logistic Regression terpilih berdasarkan F1-score.'], // tugas 4, versi Indonesia
        // ↓ tugas 5, versi Indonesia
        ['Menjelaskan risikonya', 'Menunjukkan faktor apa saja yang membuat satu pinjaman berisiko.'],
        ['Mempresentasikan hasil', 'Menyusun rekomendasi bisnis dan materi presentasinya.'], // tugas 6, versi Indonesia
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ tugas 1, versi Inggris
        ['Exploring the data', 'Looked for risk patterns in loan amount, interest rate, debt ratio, and income.'],
        // ↓ tugas 2, versi Inggris
        ['Fixing the data', 'Dropped columns that were mostly empty and filled the rest with median and mode.'],
        // ↓ tugas 3, versi Inggris
        ['Training three models', 'Logistic Regression, Random Forest, and Decision Tree, judged by the same metrics.'],
        ['Picking the winner', 'Logistic Regression was chosen based on the F1-score.'], // tugas 4, versi Inggris
        ['Explaining the risk', 'Showed which factors make a loan risky.'], // tugas 5, versi Inggris
        ['Presenting the result', 'Prepared the business recommendations and the presentation.'], // tugas 6, versi Inggris
      ],      // akhir dari: versi Inggris
    },        // akhir dari: isi tab Tugas saya
    angka: [  // angka besar di tab Hasil: angkanya lalu keterangannya
      ['70,40%', { id: 'ROC AUC model terpilih', en: 'ROC AUC of the chosen model' }], // angka 1 dan keterangannya
      ['3', { id: 'model dibandingkan', en: 'models compared' }], // angka 2 dan keterangannya
      ['66%', { id: 'pinjaman macet berhasil ditandai', en: 'of bad loans were flagged' }], // angka 3 dan keterangannya
    ],        // akhir dari: angka besar di tab Hasil
    temuan: { // bagian "Yang dihasilkan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Pinjaman yang meragukan sebaiknya diperiksa manual, bukan langsung ditolak.', 'Modelnya perlu disetel ulang tiap tiga bulan, karena perilaku peminjam ikut berubah.'],
      // ↓ daftarnya, versi Inggris
      en: ['Borderline loans should go to a manual check, not straight to rejection.', 'The model should be recalibrated every quarter, because borrower behavior changes.'],
    },         // akhir dari: bagian "Yang dihasilkan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'Model yang paling sederhana ternyata paling stabil. Logistic Regression juga paling gampang dijelaskan ke tim bisnis.',
      // ↓ isinya, versi Inggris
      en: 'The simplest model turned out to be the most stable. Logistic Regression is also the easiest one to explain to a business team.',
    }, // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    // ↓ bagian "Nyambung ke": kode tujuan lalu kalimatnya
    sambung: ['proyek/prediksi-gagal-bayar', { id: 'Lihat detail modelnya', en: 'See the model in detail' }],
    // ↓ alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    alat: ['Python', 'pandas', 'scikit-learn', 'Jupyter'],
    tautan: [],      // tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    gambar: [],      // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },                 // akhir dari: mulai pengalaman ke 2
  {                  // mulai pengalaman ke 3: [object Object]
    id: 'himti-cup', // kode pengalaman ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: { id: 'Koordinator lapangan', en: 'Field Coordinator' }, // nama pengalaman di menu dan daftar
    // ↓ judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    judul: { id: 'Koordinator|*lapangan*', en: 'Field|*Coordinator*' },
    cap: 'lg-ug',                                   // logo kecil di daftar, nama berkasnya di public/gambar
    logo: [['lg-ug', 'Universitas Gunadarma', 34]], // logo di bawah judul: nama berkas, keterangan, tinggi logo
    // ↓ nama tempatnya, id = Indonesia, en = Inggris
    tempat: { id: 'HIMTI CUP 2025, Universitas Gunadarma', en: 'HIMTI CUP 2025, Universitas Gunadarma' },
    tahun: '2025',                                          // tahun yang tampil di daftar
    pendek: { id: 'HIMTI CUP 2025', en: 'HIMTI CUP 2025' }, // keterangan pendek di daftar, id = Indonesia, en = Inggris
    // ↓ peran saya, id = Indonesia, en = Inggris
    peran: { id: 'Anggota Divisi Olahraga HIMTI', en: 'Member of the HIMTI Sports Division' },
    waktu: { id: 'Mei sampai Juni 2025', en: 'May to June 2025' }, // waktunya, id = Indonesia, en = Inggris
    // ↓ dibuat untuk siapa, id = Indonesia, en = Inggris
    untuk: { id: 'Himpunan Mahasiswa Teknik Informatika (HIMTI)', en: 'Himpunan Mahasiswa Teknik Informatika (HIMTI)' },
    info: [ // fakta singkat di tab Cerita: nama fakta lalu isinya
      // ↓ fakta 1: nama lalu isinya
      [{ id: 'Acaranya', en: 'Event' }, { id: 'Kompetisi olahraga tahunan', en: 'Annual sports competition' }],
      [                                            // fakta 2: nama lalu isinya
        { id: 'Yang diatur', en: 'In charge of' }, // nama faktanya
        { id: 'Lapangan, jadwal, alat, dan panitia', en: 'Field, schedule, equipment, and crew' } // isi faktanya
      ],                                           // akhir dari: fakta 2
    ],                                             // akhir dari: fakta singkat di tab Cerita
    cerita: {                                      // isi tab Cerita: judul kecil lalu paragrafnya
      id: [                                        // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Acaranya', 'HIMTI adalah singkatan dari Himpunan Mahasiswa Teknik Informatika. Tiap tahun Divisi Olahraganya mengadakan HIMTI CUP, kompetisi olahraga untuk mahasiswa di kampus saya.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Peran saya', 'Sebagai koordinator lapangan, saya memastikan kebutuhan teknis siap dan semua yang terjadi di lapangan berjalan sesuai jadwal.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Tantangannya', 'Lebih dari 100 peserta dan 25 panitia bergerak di hari yang sama. Satu jadwal yang mundur bisa menggeser semuanya.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['The event', 'HIMTI stands for Himpunan Mahasiswa Teknik Informatika, the informatics student association. Every year its Sports Division runs HIMTI CUP, a sports competition for students at my campus.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['My role', 'As field coordinator, I made sure the technical needs were ready and everything on the field ran on schedule.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['The challenge', 'More than 100 participants and 25 committee members move on the same day. One delay can push everything back.'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        ['Mengatur alur', 'Menjalankan kegiatan di lapangan untuk lebih dari 100 peserta.'], // tugas 1, versi Indonesia
        ['Membagi tugas', 'Mengarahkan 25 panitia, dari masa persiapan sampai hari acara.'], // tugas 2, versi Indonesia
        ['Menyiapkan alat', 'Mengurus kebutuhan teknis dan perlengkapan pertandingan.'], // tugas 3, versi Indonesia
        // ↓ tugas 4, versi Indonesia
        ['Menjaga komunikasi', 'Memastikan panitia dan peserta mendapat kabar yang sama dan jelas.'],
        // ↓ tugas 5, versi Indonesia
        ['Membereskan masalah', 'Menyelesaikan jadwal yang mundur atau alat yang kurang langsung di tempat.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        ['Running the flow', 'Managed the field activities for more than 100 participants.'], // tugas 1, versi Inggris
        ['Assigning tasks', 'Directed 25 committee members, from preparation to event day.'], // tugas 2, versi Inggris
        ['Preparing equipment', 'Took care of the technical needs and match equipment.'], // tugas 3, versi Inggris
        // ↓ tugas 4, versi Inggris
        ['Keeping people informed', 'Made sure the crew and participants got the same clear message.'],
        ['Fixing problems', 'Solved delayed schedules or missing equipment right on the spot.'], // tugas 5, versi Inggris
      ],                                               // akhir dari: versi Inggris
    },                                                 // akhir dari: isi tab Tugas saya
    angka: [                                           // angka besar di tab Hasil: angkanya lalu keterangannya
      ['100+', { id: 'peserta', en: 'participants' }], // angka 1 dan keterangannya
      ['25', { id: 'panitia yang saya koordinasikan', en: 'committee members I coordinated' }], // angka 2 dan keterangannya
      ['2', { id: 'bulan persiapan dan pelaksanaan', en: 'months of preparation and running' }], // angka 3 dan keterangannya
    ],                                                 // akhir dari: angka besar di tab Hasil
    temuan: {                                          // bagian "Yang dihasilkan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Acara berjalan sesuai jadwal, dari persiapan sampai hari pelaksanaan.', 'Panitia lapangan punya pembagian tugas yang jelas sejak awal.'],
      // ↓ daftarnya, versi Inggris
      en: ['The event ran on schedule, from preparation to the day itself.', 'The field crew had clear assignments from the start.'],
    },         // akhir dari: bagian "Yang dihasilkan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'Di edisi 2025, urusan lapangan ada di tangan saya. Yang paling banyak dipakai di sini adalah komunikasi yang jelas dan keputusan yang cepat.',
      // ↓ isinya, versi Inggris
      en: 'In the 2025 edition, the field was my responsibility. What I used the most was clear communication and quick decisions.',
    },                           // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    sambung: [                   // bagian "Nyambung ke": kode tujuan lalu kalimatnya
      'pengalaman/idx-partners', // kode tujuannya
      { id: 'Beberapa bulan kemudian, magang data science', en: 'A few months later, a data science internship' } // kalimatnya
    ],                           // akhir dari: bagian "Nyambung ke"
    alat: [],                    // alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    tautan: [],                  // tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    gambar: [],                  // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },                             // akhir dari: mulai pengalaman ke 3
  {                              // mulai pengalaman ke 4: [object Object]
    id: 'quick-count',           // kode pengalaman ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: { id: 'Enumerator hitung cepat', en: 'Quick count enumerator' }, // nama pengalaman di menu dan daftar
    // ↓ judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    judul: { id: 'Enumerator|*hitung cepat*', en: 'Quick count|*enumerator*' },
    // ↓ nama tempatnya, id = Indonesia, en = Inggris
    tempat: { id: 'Algoritma Research & Consulting', en: 'Algoritma Research & Consulting' },
    tahun: '2024', // tahun yang tampil di daftar
    // ↓ keterangan pendek di daftar, id = Indonesia, en = Inggris
    pendek: { id: 'Hitung cepat pemilu 2024', en: '2024 election quick count' },
    // ↓ peran saya, id = Indonesia, en = Inggris
    peran: { id: 'Petugas pengumpul data di TPS', en: 'Data collector at a polling station' },
    waktu: { id: 'Februari 2024', en: 'February 2024' }, // waktunya, id = Indonesia, en = Inggris
    // ↓ dibuat untuk siapa, id = Indonesia, en = Inggris
    untuk: { id: 'Hitung cepat pemilu 2024', en: '2024 election quick count' },
    info: [ // fakta singkat di tab Cerita: nama fakta lalu isinya
      // ↓ fakta 1: nama lalu isinya
      [{ id: 'Lokasi', en: 'Location' }, { id: 'Satu TPS di Bekasi', en: 'One polling station in Bekasi' }],
      // ↓ fakta 2: nama lalu isinya
      [{ id: 'Hasil akhir', en: 'Deliverable' }, { id: 'Laporan suara sesuai format', en: 'Vote report in the required format' }],
    ],        // akhir dari: fakta singkat di tab Cerita
    cerita: { // isi tab Cerita: judul kecil lalu paragrafnya
      id: [   // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Kenapa penting', 'Hitung cepat bergantung pada orang yang berdiri di TPS. Kalau datanya telat atau salah catat, hasil akhirnya ikut meleset.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Tugas saya', 'Saya mengawal satu TPS, dari penghitungan suara dimulai sampai datanya terkirim. Angkanya dicatat, dicocokkan, baru dilaporkan.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Hubungannya dengan data', 'Di sini saya berada di titik paling awal, waktu data masih berupa suara yang dibacakan satu per satu.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['Why it matters', 'A quick count depends on the person standing at the polling station. If the data is late or written down wrong, the final result is off too.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['My task', 'I covered one station, from the start of the vote count until the data was sent. The numbers were recorded, checked, and only then reported.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['The link with data', 'Here I stood at the very first point, when data was still votes being read out one by one.'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        // ↓ tugas 1, versi Indonesia
        ['Mencatat di tempat', 'Mengikuti penghitungan suara dan mencatat hasilnya langsung di TPS.'],
        // ↓ tugas 2, versi Indonesia
        ['Memeriksa kelengkapan', 'Memastikan tidak ada kolom yang kosong sebelum laporan dikirim.'],
        // ↓ tugas 3, versi Indonesia
        ['Mencocokkan angka', 'Mengecek jumlah suara supaya konsisten dan kesalahannya sekecil mungkin.'],
        ['Mengirim laporan', 'Menyerahkan data sesuai format dan batas waktu yang diminta.'], // tugas 4, versi Indonesia
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        ['Recording on site', 'Followed the vote count and wrote down the result at the station.'], // tugas 1, versi Inggris
        ['Checking completeness', 'Made sure no field was empty before the report went out.'], // tugas 2, versi Inggris
        // ↓ tugas 3, versi Inggris
        ['Matching the numbers', 'Checked the totals so they were consistent, with as few errors as possible.'],
        ['Sending the report', 'Submitted the data in the required format and on time.'], // tugas 4, versi Inggris
      ],      // akhir dari: versi Inggris
    },        // akhir dari: isi tab Tugas saya
    angka: [  // angka besar di tab Hasil: angkanya lalu keterangannya
      ['1', { id: 'TPS yang saya kawal sampai selesai', en: 'station covered until the end' }], // angka 1 dan keterangannya
      ['80%', { id: 'akurasi data yang dilaporkan', en: 'accuracy of the reported data' }], // angka 2 dan keterangannya
      ['1', { id: 'hari penuh di lapangan', en: 'full day in the field' }], // angka 3 dan keterangannya
    ],        // akhir dari: angka besar di tab Hasil
    temuan: { // bagian "Yang dihasilkan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Data dari satu TPS yang sudah diperiksa sebelum dikirim.', 'Laporan yang mengikuti format lembaga survei.'],
      // ↓ daftarnya, versi Inggris
      en: ['Data from one station, checked before it was sent.', 'A report that follows the research agency format.'],
    },         // akhir dari: bagian "Yang dihasilkan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'Data dari TPS langsung dipakai untuk hitung cepat, jadi kelengkapan dan ketepatan waktunya sama pentingnya.',
      // ↓ isinya, versi Inggris
      en: 'Station data goes straight into the quick count, so being complete and being on time matter equally.',
    }, // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    // ↓ bagian "Nyambung ke": kode tujuan lalu kalimatnya
    sambung: ['proyek/transportpredict', { id: 'Survei saya sendiri, dua tahun kemudian', en: 'My own survey, two years later' }],
    alat: [],                                             // alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    tautan: [], // tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    gambar: [],                                           // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },                                                      // akhir dari: mulai pengalaman ke 4
  {                                                       // mulai pengalaman ke 5: Web Developer
    id: 'minotour',                                       // kode pengalaman ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: 'Web Developer',                                // nama pengalaman di menu dan daftar
    judul: 'Web *Developer*',                             // judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    cap: 'lg-minotour',                                   // logo kecil di daftar, nama berkasnya di public/gambar
    logo: [['lg-minotour', 'Minotour', 34]],              // logo di bawah judul: nama berkas, keterangan, tinggi logo
    tempat: { id: 'CV. Minotour', en: 'CV. Minotour' },   // nama tempatnya, id = Indonesia, en = Inggris
    tahun: '2023',                                        // tahun yang tampil di daftar
    pendek: { id: 'CV. Minotour', en: 'CV. Minotour' },   // keterangan pendek di daftar, id = Indonesia, en = Inggris
    peran: { id: 'Pengembang web', en: 'Web developer' }, // peran saya, id = Indonesia, en = Inggris
    // ↓ waktunya, id = Indonesia, en = Inggris
    waktu: { id: 'September 2023 sampai Januari 2024', en: 'September 2023 to January 2024' },
    untuk: { id: 'Biro perjalanan wisata', en: 'Travel agency' }, // dibuat untuk siapa, id = Indonesia, en = Inggris
    info: [                                      // fakta singkat di tab Cerita: nama fakta lalu isinya
      [                                          // fakta 1: nama lalu isinya
        { id: 'Pelanggannya', en: 'Customers' }, // nama faktanya
        // ↓ isi faktanya
        { id: 'Sekolah, perusahaan, keluarga, dan komunitas', en: 'Schools, companies, families, and communities' }
      ], // akhir dari: fakta 1
      // ↓ fakta 2: nama lalu isinya
      [{ id: 'Yang dirawat', en: 'Maintained' }, { id: 'Website dan data pemesanan', en: 'The website and booking data' }],
    ],        // akhir dari: fakta singkat di tab Cerita
    cerita: { // isi tab Cerita: judul kecil lalu paragrafnya
      id: [   // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Kebutuhannya', 'CV. Minotour adalah biro perjalanan. Mereka butuh website yang memudahkan calon pelanggan melihat paket dan langsung bertanya, sekaligus membantu operasional hariannya.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Pekerjaan pertama', 'Ini pekerjaan pertama saya di bidang web, dan saya mulai waktu masih semester satu. Saya membangun dan merawat websitenya selama lima bulan.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Versi di GitHub', 'Kodenya saya bangun ulang sebagai portofolio dengan Django dan PostgreSQL, lengkap dengan katalog, pencarian, dan panel admin.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['The need', 'CV. Minotour is a travel agency. They needed a website where people can browse packages and ask questions right away, and that also helps the daily work.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['A first job', 'It was my first web job, and I started it in my first semester. I built and maintained the website for five months.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['The GitHub version', 'I rebuilt the code as a portfolio piece with Django and PostgreSQL, complete with a catalog, search, and admin panel.'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        ['Membangun website', 'Memakai Django, HTML, CSS, JavaScript, dan MySQL.'], // tugas 1, versi Indonesia
        ['Menyusun katalog', 'Membuat daftar paket wisata lengkap dengan halaman detailnya.'], // tugas 2, versi Indonesia
        // ↓ tugas 3, versi Indonesia
        ['Mempercepat obrolan', 'Memasang tombol WhatsApp supaya calon pelanggan bisa langsung bertanya.'],
        // ↓ tugas 4, versi Indonesia
        ['Mengamankan isian', 'Membuat login dan validasi input supaya data pemesanan yang masuk rapi.'],
        ['Menguji fitur', 'Mencari bug dan mencoba tiap fitur sebelum dipakai pelanggan.'], // tugas 5, versi Indonesia
      ],     // akhir dari: versi Indonesia
      en: [  // versi Inggris
        ['Building the website', 'Worked with Django, HTML, CSS, JavaScript, and MySQL.'], // tugas 1, versi Inggris
        ['Setting up the catalog', 'Made the list of tour packages with full detail pages.'], // tugas 2, versi Inggris
        ['Speeding up the chat', 'Added a WhatsApp button so visitors can ask questions right away.'], // tugas 3, versi Inggris
        ['Securing the forms', 'Built login and input validation to keep the booking data clean.'], // tugas 4, versi Inggris
        ['Testing features', 'Hunted bugs and tried every feature before customers used it.'], // tugas 5, versi Inggris
      ],     // akhir dari: versi Inggris
    },       // akhir dari: isi tab Tugas saya
    angka: [ // angka besar di tab Hasil: angkanya lalu keterangannya
      ['5', { id: 'bulan bekerja', en: 'months on the job' }], // angka 1 dan keterangannya
      ['4', { id: 'jenis pelanggan', en: 'customer types' }], // angka 2 dan keterangannya
      // ↓ angka 3 dan keterangannya
      ['6+', { id: 'paket wisata di katalog versi GitHub', en: 'tour packages in the GitHub version' }],
    ],        // akhir dari: angka besar di tab Hasil
    temuan: { // bagian "Yang dihasilkan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Pelanggan cukup menekan satu tombol untuk bertanya, tanpa mengisi formulir panjang.', 'Alur masuk pengguna lebih rapi dan data pemesanannya lebih terjaga.'],
      // ↓ daftarnya, versi Inggris
      en: ['Customers only press one button to ask, with no long form to fill in.', 'User access became tidier and the booking data more reliable.'],
    },         // akhir dari: bagian "Yang dihasilkan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'Kode di GitHub adalah versi portofolio dari pekerjaan ini. Saya membangunnya ulang dengan Django dan PostgreSQL.',
      en: 'The code on GitHub is a portfolio version of this job, rebuilt with Django and PostgreSQL.', // isinya, versi Inggris
    }, // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    // ↓ bagian "Nyambung ke": kode tujuan lalu kalimatnya
    sambung: ['proyek/chand-co-florist', { id: 'Alur pesan berikutnya, kali ini di HP', en: 'The next booking flow, this time on mobile' }],
    // ↓ alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    alat: ['Django', 'Python', 'JavaScript', 'MySQL', 'HTML', 'WhatsApp'],
    // ↓ tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    tautan: [['kode', 'https://github.com/mchndrad/minotour-travel-web']],
    gambar: [ // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
      ['mt-landing', { id: 'Halaman depan Minotour', en: 'Minotour home page' }], // gambar 1: nama berkas lalu keterangannya
      ['mt-katalog', { id: 'Katalog paket wisata', en: 'Tour package catalog' }], // gambar 2: nama berkas lalu keterangannya
      ['mt-detail', { id: 'Detail paket', en: 'Package detail' }], // gambar 3: nama berkas lalu keterangannya
    ],        // akhir dari: gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },          // akhir dari: mulai pengalaman ke 5
]             // akhir dari: daftar pengalaman

// ukuran asli berkas logo, supaya tempatnya sudah pas sebelum gambarnya selesai dimuat
export const UKURAN_LOGO = {  // lebar dan tinggi asli tiap logo, dalam piksel
  'lg-asah': [1238, 420],     // nama berkas logo: [lebar, tinggi]
  'lg-asah-saja': [725, 260], // nama berkas logo: [lebar, tinggi]
  'lg-idx': [381, 90],        // nama berkas logo: [lebar, tinggi]
  'lg-rakamin': [1040, 150],  // nama berkas logo: [lebar, tinggi]
  'lg-ug': [913, 200],        // nama berkas logo: [lebar, tinggi]
  'lg-minotour': [118, 77]    // nama berkas logo: [lebar, tinggi]
}                             // akhir dari: lebar dan tinggi asli tiap logo, dalam piksel
