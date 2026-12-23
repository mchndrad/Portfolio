// BERKAS INI: semua tulisan di halaman Beranda dan Kontak

export const BERANDA = { // semua tulisan di halaman Beranda
  // *kata* ditulis dengan serif miring, sisanya huruf timbul, dan | berarti pindah baris
  // ↓ nama besar di landing page. * = huruf miring, | = pindah baris
  sapa: { id: '*Halo, saya*|Muhamad|Chandra', en: "*Hi, I'm*|Muhamad|Chandra" },
  peran: '*Data Scientist*|*& AI Engineer*', // jabatan di bawah nama
  ringkas: {                                 // kalimat perkenalan di bawah jabatan
    // ↓ versi Indonesia
    id: 'Saya gali data mentah sampai ketemu isinya, lalu saya jadikan dashboard, chatbot, atau aplikasi yang bisa dipakai orang.',
    // ↓ versi Inggris
    en: 'I dig through raw data until I find what matters, then turn it into dashboards, chatbots, or apps people can use.',
  },        // akhir dari: kalimat perkenalan di bawah jabatan
  // ↓ tombol di landing page. Tombol paling depan, Ringkasan cepat, tulisannya ada di ringkasan.js
  tombol: [
    { ke: 'proyek', teks: { id: 'Lihat proyek', en: 'See projects' } }, // tombol 2: ke = halaman tujuan, teks = tulisannya
    { ke: 'kontak', teks: { id: 'Hubungi saya', en: 'Contact me' } }, // tombol 3: ke = halaman tujuan, teks = tulisannya
  ],        // akhir dari: tombol di landing page

  tentang: {                                           // ruang "Tentang saya"
    judul: { id: '*Tentang* saya', en: '*About* me' }, // judul ruangnya, id = Indonesia, en = Inggris
    isi: {                                             // paragraf perkenalan
      id: [                                            // versi Indonesia
        // ↓ paragraf 1, versi Indonesia
        'Saya mahasiswa semester 7 Informatika di Universitas Gunadarma dan tinggal di Bekasi. Fokus saya Data Science dan AI Engineer, tapi saya juga biasa membangun web dan aplikasi mobile.',
        // ↓ paragraf 2, versi Indonesia
        'Saya paling suka mengerjakan proyek dari ujung ke ujung. Saya kumpulkan datanya, latih modelnya, lalu bangun tampilannya sampai orang lain bisa mencobanya sendiri.',
        // ↓ paragraf 3, versi Indonesia
        'Kode tujuh dari delapan proyek di web ini bisa dibaca di GitHub, termasuk bagian yang hasilnya belum memuaskan.',
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1, versi Inggris
        'I am a seventh semester Informatics student at Universitas Gunadarma, based in Bekasi, Indonesia. My focus is Data Science and AI Engineering, but I also build web and mobile apps.',
        // ↓ paragraf 2, versi Inggris
        'I like taking a project from one end to the other. I collect the data, train the model, then build the interface so other people can try it themselves.',
        // ↓ paragraf 3, versi Inggris
        'The code for seven of the eight projects on this site is on GitHub, including the parts that did not turn out great.',
      ],     // akhir dari: versi Inggris
    },       // akhir dari: paragraf perkenalan
    fakta: [ // daftar fakta singkat: nama lalu isinya
      // ↓ fakta 1: nama lalu isinya
      [{ id: 'Kuliah', en: 'Degree' }, { id: 'S1 Informatika, IPK 3,69 dari 4,00', en: 'Bachelor of Informatics, GPA 3.69 of 4.00' }],
      // ↓ fakta 2: nama lalu isinya
      [{ id: 'Sekarang', en: 'Now' }, { id: 'Data Science Specialist di Asah 2026', en: 'Data Science Specialist at Asah 2026' }],
      [                                         // fakta 3: nama lalu isinya
        { id: 'Mencari', en: 'Looking for' },   // nama faktanya
        { id: 'Magang dan proyek di bidang data atau AI', en: 'Internships and projects in data or AI' } // isi faktanya
      ],                                        // akhir dari: fakta 3
      [                                         // fakta 4: nama lalu isinya
        { id: 'Cara kerja', en: 'Work style' }, // nama faktanya
        // ↓ isi faktanya
        { id: 'Mandiri, enak diajak kerja tim, dan rapi soal waktu', en: 'Independent, good in a team, and careful with time' }
      ], // akhir dari: fakta 4
    ],   // akhir dari: daftar fakta singkat
  },     // akhir dari: ruang "Tentang saya"

  // cerita berurutan dari sekolah sampai sekarang, empat babak
  perjalanan: { // ruang "Perjalanan dari web ke data"
    // ↓ judul ruangnya, id = Indonesia, en = Inggris
    judul: { id: 'Perjalanan|*dari web ke data*', en: 'The road|*from web to data*' },
    babak: [                                   // empat tab, urut dari yang paling lama
      {                                        // tab Sekolah
        nama: { id: 'Sekolah', en: 'School' }, // nama tab, id = Indonesia, en = Inggris
        isi: {                                 // cerita di tab Sekolah
          // ↓ versi Indonesia
          id: 'Saya masuk jurusan IPA di SMA Negeri 1 Cibitung, lulus tahun 2023, lalu langsung lanjut ke Informatika di Universitas Gunadarma.',
          // ↓ versi Inggris
          en: 'I took the science track at SMA Negeri 1 Cibitung, graduated in 2023, and went straight into Informatics at Universitas Gunadarma.'
        },        // akhir dari: cerita di tab Sekolah
        daftar: [ // daftar kejadian di tab Sekolah: waktu lalu kejadiannya
          // ↓ kejadian 1: waktu lalu kejadiannya
          [{ id: 'Jul 2020', en: 'Jul 2020' }, { id: 'Masuk SMA Negeri 1 Cibitung', en: 'Started at SMA Negeri 1 Cibitung' }],
          // ↓ kejadian 2: waktu lalu kejadiannya
          [{ id: 'Mei 2023', en: 'May 2023' }, { id: 'Lulus dari jurusan IPA', en: 'Graduated from the science track' }],
          // ↓ kejadian 3: waktu lalu kejadiannya
          [{ id: 'Sep 2023', en: 'Sep 2023' }, { id: 'Mulai kuliah S1 Informatika', en: 'Started a Bachelor of Informatics' }],
        ],                              // akhir dari: daftar kejadian di tab Sekolah
      },                                // akhir dari: tab Sekolah
      {                                 // tab Web
        nama: { id: 'Web', en: 'Web' }, // nama tab, id = Indonesia, en = Inggris
        isi: {                          // cerita di tab Web
          // ↓ versi Indonesia
          id: 'Baru semester satu, saya sudah membangun website travel untuk CV. Minotour. Setelah itu saya turun ke TPS sebagai enumerator dan melihat dari dekat bagaimana data dikumpulkan.',
          // ↓ versi Inggris
          en: 'In my first semester I was already building a travel website for CV. Minotour. After that I went to a polling station as an enumerator and saw up close how data gets collected.'
        },        // akhir dari: cerita di tab Web
        daftar: [ // daftar kejadian di tab Web: waktu lalu kejadiannya
          // ↓ kejadian 1: waktu lalu kejadiannya
          [{ id: 'Sep 2023', en: 'Sep 2023' }, { id: 'Web Developer di CV. Minotour', en: 'Web Developer at CV. Minotour' }],
          // ↓ kejadian 2: waktu lalu kejadiannya
          [{ id: 'Jan 2024', en: 'Jan 2024' }, { id: 'Website travel selesai saya pegang', en: 'Wrapped up my work on the travel website' }],
          // ↓ kejadian 3: waktu lalu kejadiannya
          [{ id: 'Feb 2024', en: 'Feb 2024' }, { id: 'Enumerator hitung cepat pemilu', en: 'Election quick count enumerator' }],
        ],                                // akhir dari: daftar kejadian di tab Web
      },                                  // akhir dari: tab Web
      {                                   // tab Data
        nama: { id: 'Data', en: 'Data' }, // nama tab, id = Indonesia, en = Inggris
        isi: {                            // cerita di tab Data
          // ↓ versi Indonesia
          id: 'Tahun 2025 saya pindah haluan ke data. Saya magang sebagai Data Scientist, menutup tahun dengan membaca 3.000 ulasan e-wallet memakai NLP, lalu ikut bootcamp mulai Februari 2026.',
          // ↓ versi Inggris
          en: 'In 2025 I turned to data. I did an internship as a Data Scientist, closed the year by reading 3,000 e-wallet reviews with NLP, then joined a bootcamp in February 2026.'
        },        // akhir dari: cerita di tab Data
        daftar: [ // daftar kejadian di tab Data: waktu lalu kejadiannya
          [                                     // kejadian 1: waktu lalu kejadiannya
            { id: 'Okt 2025', en: 'Oct 2025' }, // waktunya
            { id: 'Magang Data Scientist di ID/X Partners', en: 'Data Scientist internship at ID/X Partners' } // kejadiannya
          ],                                    // akhir dari: kejadian 1
          // ↓ kejadian 2: waktu lalu kejadiannya
          [{ id: 'Des 2025', en: 'Dec 2025' }, { id: 'Analisis sentimen e-wallet', en: 'E-wallet sentiment analysis' }],
          [                                     // kejadian 3: waktu lalu kejadiannya
            { id: 'Feb 2026', en: 'Feb 2026' }, // waktunya
            // ↓ kejadiannya
            { id: 'Bootcamp Data Science dan AI di Dibimbing', en: 'Data Science and AI bootcamp at Dibimbing' }
          ],                                    // akhir dari: kejadian 3
        ],                            // akhir dari: daftar kejadian di tab Data
      },                              // akhir dari: tab Data
      {                               // tab AI
        nama: { id: 'AI', en: 'AI' }, // nama tab, id = Indonesia, en = Inggris
        isi: {                        // cerita di tab AI
          // ↓ versi Indonesia
          id: 'Tahun 2026 semua bekal itu dipakai bareng. Model saya jadi dashboard, chatbot saya punya tokoh sendiri, dan tim saya lolos seleksi Healthkathon BPJS Kesehatan.',
          // ↓ versi Inggris
          en: 'In 2026 it all came together. My model became a dashboard, my chatbot got its own character, and my team made it through the BPJS Kesehatan Healthkathon selection.'
        },        // akhir dari: cerita di tab AI
        daftar: [ // daftar kejadian di tab AI: waktu lalu kejadiannya
          // ↓ kejadian 1: waktu lalu kejadiannya
          [{ id: 'Agu 2026', en: 'Aug 2026' }, { id: 'Sidang tulisan ilmiah TransportPredict', en: 'Defended the TransportPredict paper' }],
          [                                     // kejadian 2: waktu lalu kejadiannya
            { id: 'Sep 2026', en: 'Sep 2026' }, // waktunya
            { id: 'Mbah AI, proyek akhir EKRAF dan Google', en: 'Mbah AI, EKRAF and Google final project' } // kejadiannya
          ],                                    // akhir dari: kejadian 2
          [                                     // kejadian 3: waktu lalu kejadiannya
            { id: 'Nov 2026', en: 'Nov 2026' }, // waktunya
            // ↓ kejadiannya
            { id: 'EmployerScan lolos seleksi, 145 dari 373 proposal', en: 'EmployerScan selected, 145 of 373 proposals' }
          ], // akhir dari: kejadian 3
          // ↓ kejadian 4: waktu lalu kejadiannya
          [{ id: 'Des 2026', en: 'Dec 2026' }, { id: 'Capstone Asah untuk Batik Tjah Ayoe', en: 'Asah capstone for Batik Tjah Ayoe' }],
        ], // akhir dari: daftar kejadian di tab AI
      },   // akhir dari: tab AI
    ],     // akhir dari: empat tab, urut dari yang paling lama
  },       // akhir dari: ruang "Perjalanan dari web ke data"

  cara: { // ruang "Cara saya mengolah data"
    judul: { id: '*Cara saya*|mengolah data', en: '*How I*|work with data' }, // judul ruangnya, id = Indonesia, en = Inggris
    // ↓ judul kecil di atas contoh, id = Indonesia, en = Inggris
    contoh: { id: 'Contohnya di proyek saya', en: 'Examples from my projects' },
    langkah: [                           // empat langkah kerja, satu langkah satu tab
      {                                  // langkah 1: Gali
        nama: { id: 'Gali', en: 'Dig' }, // nama langkahnya, id = Indonesia, en = Inggris
        isi: {                           // penjelasan langkah Gali
          // ↓ versi Indonesia
          id: 'Semua mulai dari pertanyaan. Setelah jelas apa yang mau dijawab, baru saya kumpulkan datanya dari sumbernya.',
          // ↓ versi Inggris
          en: 'Everything starts with a question. Once it is clear what needs an answer, I collect the data from its source.'
        },        // akhir dari: penjelasan langkah Gali
        contoh: [ // contoh dari proyek: kode proyek lalu kalimatnya
          // ↓ contoh 1: kode proyek lalu kalimatnya
          ['transportpredict', { id: '765 jawaban kuesioner dari mahasiswa Bekasi', en: '765 survey answers from Bekasi students' }],
          // ↓ contoh 2: kode proyek lalu kalimatnya
          ['sentimen-e-wallet', { id: '3.000 ulasan yang ditarik dari Google Play', en: '3,000 reviews scraped from Google Play' }],
          // ↓ contoh 3: kode proyek lalu kalimatnya
          ['mbah-ai', { id: '396 potongan pengetahuan yang disusun sendiri', en: '396 knowledge chunks put together by hand' }],
        ],                                // akhir dari: contoh dari proyek
      },                                  // akhir dari: langkah 1
      {                                   // langkah 2: Ayak
        nama: { id: 'Ayak', en: 'Sift' }, // nama langkahnya, id = Indonesia, en = Inggris
        isi: {                            // penjelasan langkah Ayak
          // ↓ versi Indonesia
          id: 'Data yang kosong, dobel, atau membocorkan jawaban saya buang. Kalau langkah ini dilewati, model kelihatan pintar padahal cuma menyontek.',
          // ↓ versi Inggris
          en: 'I remove data that is empty, duplicated, or leaking the answer. Skip this step and the model looks smart when it is only cheating.'
        },                          // akhir dari: penjelasan langkah Ayak
        contoh: [                   // contoh dari proyek: kode proyek lalu kalimatnya
          [                         // contoh 1: kode proyek lalu kalimatnya
            'prediksi-gagal-bayar', // kode proyeknya, sama dengan id di proyek.js
            // ↓ kalimatnya
            { id: '450 ribu lebih baris disaring jadi 205.521 pinjaman', en: 'Over 450 thousand rows filtered down to 205,521 loans' }
          ], // akhir dari: contoh 1
          // ↓ contoh 2: kode proyek lalu kalimatnya
          ['sentimen-e-wallet', { id: 'Teks dibersihkan sampai tersisa 3.139 fitur kata', en: 'Text cleaned down to 3,139 word features' }],
          // ↓ contoh 3: kode proyek lalu kalimatnya
          ['batik-tjah-ayoe', { id: 'Katalog 33 produk dirapikan untuk chatbot', en: 'A 33 product catalog tidied up for the chatbot' }],
        ],                                  // akhir dari: contoh dari proyek
      },                                    // akhir dari: langkah 2
      {                                     // langkah 3: Lebur
        nama: { id: 'Lebur', en: 'Smelt' }, // nama langkahnya, id = Indonesia, en = Inggris
        isi: {                              // penjelasan langkah Lebur
          // ↓ versi Indonesia
          id: 'Saya latih beberapa model lalu mengadunya di data uji yang sama. Yang dipilih bukan cuma yang skornya tinggi, tapi yang stabil dan bisa menjelaskan alasannya.',
          // ↓ versi Inggris
          en: 'I train several models and compare them on the same test data. The winner is not just the highest score, but the one that stays stable and can explain its reasons.'
        },        // akhir dari: penjelasan langkah Lebur
        contoh: [ // contoh dari proyek: kode proyek lalu kalimatnya
          // ↓ contoh 1: kode proyek lalu kalimatnya
          ['employerscan', { id: 'AUC 0,914, sedangkan aturan manual cuma 0,632', en: 'AUC of 0.914, while manual rules only reach 0.632' }],
          // ↓ contoh 2: kode proyek lalu kalimatnya
          ['transportpredict', { id: 'Random Forest menang dengan R² 0,655', en: 'Random Forest wins with an R² of 0.655' }],
          // ↓ contoh 3: kode proyek lalu kalimatnya
          ['prediksi-gagal-bayar', { id: '66% pinjaman macet berhasil ditandai', en: '66% of bad loans were flagged' }],
        ],                                   // akhir dari: contoh dari proyek
      },                                     // akhir dari: langkah 3
      {                                      // langkah 4: Poles
        nama: { id: 'Poles', en: 'Polish' }, // nama langkahnya, id = Indonesia, en = Inggris
        isi: {                               // penjelasan langkah Poles
          // ↓ versi Indonesia
          id: 'Hasil akhirnya saya jadikan dashboard, chatbot, atau aplikasi. Jadi temuannya tidak berhenti di notebook.',
          // ↓ versi Inggris
          en: 'The result becomes a dashboard, a chatbot, or an app, so the findings do not stop in a notebook.'
        },        // akhir dari: penjelasan langkah Poles
        contoh: [ // contoh dari proyek: kode proyek lalu kalimatnya
          // ↓ contoh 1: kode proyek lalu kalimatnya
          ['transportpredict', { id: 'Dashboard tujuh halaman dengan saran hemat', en: 'A seven page dashboard with saving tips' }],
          // ↓ contoh 2: kode proyek lalu kalimatnya
          ['mbah-ai', { id: 'Chatbot yang bisa mengeluarkan catatan PDF', en: 'A chatbot that can export PDF notes' }],
          [                     // contoh 3: kode proyek lalu kalimatnya
            'chand-co-florist', // kode proyeknya, sama dengan id di proyek.js
            // ↓ kalimatnya
            { id: 'Aplikasi mobile 21 layar untuk pembeli dan admin', en: 'A 21 screen mobile app for buyers and admins' }
          ], // akhir dari: contoh 3
        ],   // akhir dari: contoh dari proyek
      },     // akhir dari: langkah 4
    ],       // akhir dari: empat langkah kerja, satu langkah satu tab
  },         // akhir dari: ruang "Cara saya mengolah data"

  keahlian: {   // ruang "Alat yang saya pakai"
    judul: { id: '*Alat yang*|saya pakai', en: 'Tools|*I work with*' }, // judul ruangnya, id = Indonesia, en = Inggris
    kelompok: [ // kelompok alat
      {         // kelompok 1: Data dan machine learning
        // ↓ nama kelompok, id = Indonesia, en = Inggris
        nama: { id: 'Data dan machine learning', en: 'Data and machine learning' },
        isi: { // penjelasan kelompok
          id: 'Eksplorasi dan pembersihan data, klasifikasi, clustering, text mining, SMOTE, dan CRISP-DM.', // versi Indonesia
          en: 'Data exploration and cleaning, classification, clustering, text mining, SMOTE, and CRISP-DM.' // versi Inggris
        },     // akhir dari: penjelasan kelompok
        // ↓ daftar alatnya. Tambah atau hapus di sini
        alat: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'XGBoost', 'SHAP', 'SQL', 'Streamlit', 'Plotly']
      },                                          // akhir dari: kelompok 1
      {                                           // kelompok 2: AI
        separuh: true,                            // true = lebarnya setengah, supaya dua kelompok bersebelahan
        nama: { id: 'AI', en: 'AI' },             // nama kelompok, id = Indonesia, en = Inggris
        isi: {                                    // penjelasan kelompok
          id: 'Chatbot yang menjawab dari sumber sendiri dan tahu kapan harus bilang tidak tahu.', // versi Indonesia
          en: 'Chatbots that answer from their own sources and know when to say they do not know.' // versi Inggris
        },                                        // akhir dari: penjelasan kelompok
        alat: ['Gemini API', 'RAG', 'NLP']        // daftar alatnya. Tambah atau hapus di sini
      },                                          // akhir dari: kelompok 2
      {                                           // kelompok 3: Mobile
        separuh: true,                            // true = lebarnya setengah, supaya dua kelompok bersebelahan
        nama: { id: 'Mobile', en: 'Mobile' },     // nama kelompok, id = Indonesia, en = Inggris
        isi: {                                    // penjelasan kelompok
          id: 'Aplikasi Android dan iOS dengan data langsung dan alur bayar.', // versi Indonesia
          en: 'Android and iOS apps with live data and a payment flow.' // versi Inggris
        },                                        // akhir dari: penjelasan kelompok
        alat: ['Flutter', 'Firebase', 'Midtrans'] // daftar alatnya. Tambah atau hapus di sini
      },                                          // akhir dari: kelompok 3
      {                                           // kelompok 4: Web
        nama: { id: 'Web', en: 'Web' },           // nama kelompok, id = Indonesia, en = Inggris
        isi: { id: 'Dari tampilan sampai databasenya.', en: 'From the interface down to the database.' }, // penjelasan kelompok
        // ↓ daftar alatnya. Tambah atau hapus di sini
        alat: ['React', 'Next.js', 'Vite', 'TypeScript', 'Tailwind CSS', 'Django', 'PostgreSQL', 'MySQL']
      },                                                  // akhir dari: kelompok 4
      {                                                   // kelompok 5: Alat kerja
        nama: { id: 'Alat kerja', en: 'Everyday tools' }, // nama kelompok, id = Indonesia, en = Inggris
        isi: null,                                        // penjelasan kelompok
        // ↓ daftar alatnya. Tambah atau hapus di sini
        alat: ['GitHub', 'Google Colab', 'VS Code', 'Antigravity', 'Microsoft Office']
      }, // akhir dari: kelompok 5
    ],   // akhir dari: kelompok alat
  },     // akhir dari: ruang "Alat yang saya pakai"

  pilihan: { // ruang "Proyek pilihan"
    judul: { id: 'Proyek *pilihan*', en: '*Selected* projects' }, // judul ruangnya, id = Indonesia, en = Inggris
    isi: {   // kalimat di bawah judul
      id: 'Tiga lori ini baru sebagian. Cerita lengkap delapan proyek saya ada di halaman Proyek.', // versi Indonesia
      // ↓ versi Inggris
      en: 'These three carts are only part of it. The full story of all eight projects is on the Projects page.'
    },                   // akhir dari: kalimat di bawah judul
    daftar: [            // tiga proyek yang ditonjolkan
      {                  // proyek pilihan 1: Mbah AI
        ke: 'mbah-ai',   // kode proyeknya, sama dengan id di proyek.js
        nama: 'Mbah AI', // nama yang tampil
        isi: {           // keterangan singkatnya
          // ↓ versi Indonesia
          id: 'Chatbot konsultan bisnis untuk UMKM. Jawabannya bersandar pada 396 potongan pengetahuan, dan ia mengaku kalau tidak tahu.',
          // ↓ versi Inggris
          en: 'A business advisor chatbot for small businesses. Its answers rest on 396 knowledge chunks, and it admits when it does not know.'
        }                     // akhir dari: keterangan singkatnya
      },                      // akhir dari: proyek pilihan 1
      {                       // proyek pilihan 2: EmployerScan
        ke: 'employerscan',   // kode proyeknya, sama dengan id di proyek.js
        nama: 'EmployerScan', // nama yang tampil
        isi: {                // keterangan singkatnya
          // ↓ versi Indonesia
          id: 'Skor risiko kepatuhan iuran JKN untuk 10.000 badan usaha tiruan, lengkap dengan alasan tiap skornya.',
          // ↓ versi Inggris
          en: 'Health insurance compliance risk scores for 10,000 synthetic companies, with the reasons behind every score.'
        }                         // akhir dari: keterangan singkatnya
      },                          // akhir dari: proyek pilihan 2
      {                           // proyek pilihan 3: TransportPredict
        ke: 'transportpredict',   // kode proyeknya, sama dengan id di proyek.js
        nama: 'TransportPredict', // nama yang tampil
        isi: {                    // keterangan singkatnya
          // ↓ versi Indonesia
          id: 'Tebakan ongkos transportasi bulanan dari survei 765 mahasiswa, plus saran cara yang lebih hemat.',
          en: 'Monthly transport cost predictions from a survey of 765 students, plus tips for cheaper travel.' // versi Inggris
        } // akhir dari: keterangan singkatnya
      },  // akhir dari: proyek pilihan 3
    ],    // akhir dari: tiga proyek yang ditonjolkan
    tombol: { id: 'Buka semua proyek', en: 'Open all projects' }, // tulisan tombolnya, id = Indonesia, en = Inggris
  },      // akhir dari: ruang "Proyek pilihan"

  belajar: { // ruang "Pendidikan dan sertifikat"
    // ↓ judul ruangnya, id = Indonesia, en = Inggris
    judul: { id: 'Pendidikan|*dan sertifikat*', en: 'Education|*and certificates*' },
    // ↓ nama dua tabnya, id = Indonesia, en = Inggris
    nama: [{ id: 'Pendidikan', en: 'Education' }, { id: 'Sertifikat dan pelatihan', en: 'Certificates and training' }],
    // empat yang pertama juga jadi pigura di ruang 3D
    // ↓ tulisan di empat pigura 3D: tahun lalu nama
    pigura: [['2023', 'Universitas Gunadarma'], ['2026', 'Dibimbing'], ['2026', 'Google AI'], ['2026', 'Asah 2026']],
    sekolah: [  // riwayat sekolah: tahun, nama, keterangan
      [         // sekolah 1: Universitas Gunadarma
        '2023', // tahunnya
        { id: 'Universitas Gunadarma', en: 'Universitas Gunadarma' }, // namanya
        {       // keterangannya
          id: 'S1 Informatika, sekarang semester 7. IPK 3,69 dari 4,00.', // versi Indonesia
          en: 'Bachelor of Informatics, now in semester 7. GPA 3.69 of 4.00.' // versi Inggris
        }       // akhir dari: keterangannya
      ],        // akhir dari: sekolah 1
      [         // sekolah 2: SMA Negeri 1 Cibitung
        '2020', // tahunnya
        { id: 'SMA Negeri 1 Cibitung', en: 'SMA Negeri 1 Cibitung' }, // namanya
        { id: 'Jurusan IPA, Juli 2020 sampai Mei 2023.', en: 'Science track, July 2020 to May 2023.' } // keterangannya
      ],        // akhir dari: sekolah 2
    ],          // akhir dari: riwayat sekolah
    kuliah: [   // isi tambahan di tab Pendidikan: judul kecil lalu isinya
      [         // bagian 1: Mata kuliah yang paling kepakai
        { id: 'Mata kuliah yang paling kepakai', en: 'Courses I use the most' }, // judul kecilnya
        {       // isinya
          // ↓ versi Indonesia
          id: 'Struktur Data, Sistem Basis Data, Statistik, Pemrograman Web, Pengembangan Aplikasi Mobile, dan Data Mining.',
          // ↓ versi Inggris
          en: 'Data Structures, Database Systems, Statistics, Web Programming, Mobile Application Development, and Data Mining.'
        }                                                   // akhir dari: isinya
      ],                                                    // akhir dari: bagian 1
      [                                                     // bagian 2: Tulisan ilmiah
        { id: 'Tulisan ilmiah', en: 'Scientific writing' }, // judul kecilnya
        {                                                   // isinya
          // ↓ versi Indonesia
          id: 'Prediksi pengeluaran transportasi mahasiswa di Bekasi dengan machine learning. Dipertahankan di sidang Agustus 2026.',
          en: 'Predicting student transport spending in Bekasi with machine learning. Defended in August 2026.' // versi Inggris
        }                                                 // akhir dari: isinya
      ],                                                  // akhir dari: bagian 2
      [                                                   // bagian 3: Kegiatan kampus
        { id: 'Kegiatan kampus', en: 'Campus activity' }, // judul kecilnya
        {                                                 // isinya
          id: 'Divisi Olahraga di Himpunan Mahasiswa Teknik Informatika (HIMTI).', // versi Indonesia
          en: 'Sports Division of Himpunan Mahasiswa Teknik Informatika (HIMTI).' // versi Inggris
        }                                                 // akhir dari: isinya
      ],                                                  // akhir dari: bagian 3
    ],                                                    // akhir dari: isi tambahan di tab Pendidikan
    daftar: [                                             // daftar sertifikat dan pelatihan: tahun, nama, keterangan
      [                                                   // sertifikat atau pelatihan 1: Google AI Professional Certificate
        '2026',                                           // tahunnya
        { id: 'Google AI Professional Certificate', en: 'Google AI Professional Certificate' }, // namanya
        { id: 'Coursera, Agustus 2026', en: 'Coursera, August 2026' } // keterangannya
      ],                                                  // akhir dari: sertifikat atau pelatihan 1
      [                                                   // sertifikat atau pelatihan 2: Asah 2026 oleh Dicoding
        '2026',                                           // tahunnya
        { id: 'Asah 2026 oleh Dicoding', en: 'Asah 2026 by Dicoding' }, // namanya
        // ↓ keterangannya
        { id: 'Jalur Data Science Specialist, didukung GoTo', en: 'Data Science Specialist path, supported by GoTo' }
      ],        // akhir dari: sertifikat atau pelatihan 2
      [         // sertifikat atau pelatihan 3: Creative Technology Future Talent
        '2026', // tahunnya
        { id: 'Creative Technology Future Talent', en: 'Creative Technology Future Talent' }, // namanya
        // ↓ keterangannya
        { id: 'EKRAF dan Google, dengan proyek akhir Mbah AI', en: 'EKRAF and Google, with Mbah AI as the final project' }
      ],                                      // akhir dari: sertifikat atau pelatihan 3
      [                                       // sertifikat atau pelatihan 4: Dibimbing
        '2026',                               // tahunnya
        { id: 'Dibimbing', en: 'Dibimbing' }, // namanya
        {                                     // keterangannya
          id: 'Bootcamp Data Science dan AI Machine Learning, sejak Feb 2026', // versi Indonesia
          en: 'Data Science and AI Machine Learning bootcamp, since Feb 2026' // versi Inggris
        }                                     // akhir dari: keterangannya
      ],                                      // akhir dari: sertifikat atau pelatihan 4
      [                                       // sertifikat atau pelatihan 5: Virtual Internship Data Scientist
        '2025',                               // tahunnya
        { id: 'Virtual Internship Data Scientist', en: 'Data Scientist Virtual Internship' }, // namanya
        { id: 'ID/X Partners lewat Rakamin Academy', en: 'ID/X Partners through Rakamin Academy' } // keterangannya
      ],                                      // akhir dari: sertifikat atau pelatihan 5
      [                                       // sertifikat atau pelatihan 6: Dua kelas Dicoding Indonesia
        '2025',                               // tahunnya
        { id: 'Dua kelas Dicoding Indonesia', en: 'Two Dicoding Indonesia classes' }, // namanya
        {                                     // keterangannya
          id: 'Machine Learning untuk Pemula, dan Analisis Data dengan Python', // versi Indonesia
          en: 'Machine Learning for Beginners, and Data Analysis with Python' // versi Inggris
        }                                     // akhir dari: keterangannya
      ],                                      // akhir dari: sertifikat atau pelatihan 6
    ],                                        // akhir dari: daftar sertifikat dan pelatihan
  },                                          // akhir dari: ruang "Pendidikan dan sertifikat"

  lantai: {           // ruang "Mau turun ke mana"
    judul: { id: '*Mau turun*|ke mana?', en: '*Where to*|next?' }, // judul ruangnya, id = Indonesia, en = Inggris
    isi: {            // kalimat di bawah judul
      id: 'Tiap lantai punya isi yang beda. Pilih salah satu, nanti lift yang antar.', // versi Indonesia
      en: 'Every floor holds something different. Pick one and the lift will take you there.' // versi Inggris
    },                // akhir dari: kalimat di bawah judul
    daftar: [         // pilihan halaman tujuan
      {               // pilihan 1
        ke: 'proyek', // halaman tujuannya
        isi: {        // keterangannya
          // ↓ versi Indonesia
          id: 'Delapan proyek dari 2025 sampai 2026. Tiap proyek punya cerita, langkah kerja, dan hasil yang bisa dicek.',
          // ↓ versi Inggris
          en: 'Eight projects from 2025 to 2026. Each one has a story, the steps I took, and results you can check.'
        }                 // akhir dari: keterangannya
      },                  // akhir dari: pilihan 1
      {                   // pilihan 2
        ke: 'pengalaman', // halaman tujuannya
        isi: {            // keterangannya
          // ↓ versi Indonesia
          id: 'Lima pengalaman dari 2023 sampai sekarang: web, lapangan, acara kampus, magang, dan program studi independen.',
          // ↓ versi Inggris
          en: 'Five experiences from 2023 until now: web, field work, a campus event, an internship, and an independent study program.'
        }             // akhir dari: keterangannya
      },              // akhir dari: pilihan 2
      {               // pilihan 3
        ke: 'kontak', // halaman tujuannya
        isi: {        // keterangannya
          id: 'Email, LinkedIn, dan GitHub saya, plus hal hal yang bisa saya bantu.', // versi Indonesia
          en: 'My email, LinkedIn, and GitHub, plus the things I can help with.' // versi Inggris
        }             // akhir dari: keterangannya
      },              // akhir dari: pilihan 3
    ],                // akhir dari: pilihan halaman tujuan
  },                  // akhir dari: ruang "Mau turun ke mana"
}                     // akhir dari: semua tulisan di halaman Beranda

export const KONTAK_ISI = {                           // semua tulisan di halaman Kontak
  judul: { id: '*Ayo* ngobrol', en: "*Let's* talk" }, // judul halaman. * = huruf miring
  isi: {                                              // kalimat di bawah judul
    // ↓ versi Indonesia
    id: 'Saya terbuka untuk magang dan proyek di bidang data, AI, web, dan mobile. Email paling cepat saya balas.',
    en: 'I am open to internships and projects in data, AI, web, and mobile. Email gets the fastest reply.', // versi Inggris
  },                                                     // akhir dari: kalimat di bawah judul
  bantuJudul: { id: 'Yang bisa saya bantu', en: 'What I can help with' }, // judul kecil di atas daftar bantuan
  bantu: [                                               // hal yang bisa saya bantu: nama lalu penjelasannya
    [                                                    // bantuan 1
      { id: 'Analisis data', en: 'Data analysis' },      // namanya
      {                                                  // penjelasannya
        id: 'Merapikan data, mencari polanya, lalu menaruhnya di dashboard.', // versi Indonesia
        en: 'Cleaning data, finding the pattern, then putting it in a dashboard.' // versi Inggris
      }                                                  // akhir dari: penjelasannya
    ],                                                   // akhir dari: bantuan 1
    [                                                    // bantuan 2
      { id: 'Model prediksi', en: 'Prediction models' }, // namanya
      {                                                  // penjelasannya
        id: 'Klasifikasi dan regresi, lengkap dengan alasan di balik tebakannya.', // versi Indonesia
        en: 'Classification and regression, with the reasons behind each prediction.' // versi Inggris
      }                                                  // akhir dari: penjelasannya
    ],                                                   // akhir dari: bantuan 2
    [                                                    // bantuan 3
      { id: 'Chatbot AI', en: 'AI chatbots' },           // namanya
      // ↓ penjelasannya
      { id: 'Menjawab dari sumber milik sendiri, bukan mengarang.', en: 'Answering from your own sources instead of making things up.' }
    ],                                                // akhir dari: bantuan 3
    [                                                 // bantuan 4
      { id: 'Web dan mobile', en: 'Web and mobile' }, // namanya
      {                                               // penjelasannya
        id: 'Website dengan React atau Django, dan aplikasi dengan Flutter.', // versi Indonesia
        en: 'Websites with React or Django, and apps with Flutter.' // versi Inggris
      }                                               // akhir dari: penjelasannya
    ],                                                // akhir dari: bantuan 4
  ],                                                  // akhir dari: hal yang bisa saya bantu
  // ↓ lokasi dan zona waktu
  tempat: { id: 'Bekasi, Jawa Barat. Waktu Indonesia Barat.', en: 'Bekasi, West Java, Indonesia. GMT+7.' },
} // akhir dari: semua tulisan di halaman Kontak
