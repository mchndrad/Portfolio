// BERKAS INI: semua tulisan delapan proyek
// Delapan proyek. Satu proyek = satu ruang tambang dengan tiga babak: cerita, cara kerja, hasil.
// cerita  [judul kecil, isi]           bagian ketiga hanya tampil kalau layarnya cukup
// langkah [judul singkat, penjelasan]
// temuan  hal yang ketahuan dari datanya
// sambung proyek lain yang masih nyambung: [id, kalimat]
export const PROYEK_INTRO = { // tulisan pembuka halaman Proyek
  judul: { id: 'Proyek|*yang saya gali*', en: 'Projects|*I dug into*' }, // judul halaman. * = huruf miring, | = pindah baris
  isi: {                      // paragraf pertama
    // ↓ versi Indonesia
    id: 'Ada delapan proyek di lantai ini. Tiap ruang menceritakan masalahnya, peran saya, langkah kerjanya, dan hasil yang didapat.',
    // ↓ versi Inggris
    en: 'There are eight projects on this floor. Each room covers the problem, my role, how I worked, and what came out of it.',
  },        // akhir dari: paragraf pertama
  benang: { // paragraf kedua, tentang hubungan antar bagiannya
    // ↓ versi Indonesia
    id: 'Semuanya saling menyambung. Data timpang saya temui di prediksi gagal bayar, lalu muncul lagi di ulasan e-wallet. SHAP saya pakai di TransportPredict, lalu di EmployerScan. Chatbot yang berani bilang tidak tahu ada di Mbah AI, dan juga di Batik Tjah Ayoe.',
    // ↓ versi Inggris
    en: 'They all connect. I met imbalanced data in the loan project, then again in the e-wallet reviews. I used SHAP in TransportPredict, then in EmployerScan. A chatbot that admits it does not know lives in Mbah AI, and in Batik Tjah Ayoe too.',
  }, // akhir dari: paragraf kedua, tentang hubungan antar bagiannya
}    // akhir dari: tulisan pembuka halaman Proyek

export const PROYEK = [ // daftar proyek. Kalau urutannya diubah, samakan juga di tiga/ruang/index.js
  {                     // mulai proyek ke 1: Mbah AI
    id: 'mbah-ai',      // kode proyek ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: 'Mbah AI',    // nama proyek di menu dan daftar
    judul: '*Mbah* AI', // judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    tahun: '2026',      // tahun yang tampil di daftar
    // ↓ keterangan pendek di daftar, id = Indonesia, en = Inggris
    pendek: { id: 'Chatbot konsultan bisnis untuk UMKM', en: 'Business advisor chatbot for small businesses' },
    // ↓ peran saya, id = Indonesia, en = Inggris
    peran: { id: 'Perancang dan pengembang full-stack', en: 'Designer and full-stack developer' },
    waktu: { id: 'Agustus sampai September 2026', en: 'August to September 2026' }, // waktunya, id = Indonesia, en = Inggris
    untuk: { // dibuat untuk siapa, id = Indonesia, en = Inggris
      id: 'Proyek akhir Creative Technology Future Talent, EKRAF dan Google', // dibuat untuk siapa, versi Indonesia
      en: 'Final project of Creative Technology Future Talent by EKRAF and Google' // dibuat untuk siapa, versi Inggris
    },       // akhir dari: dibuat untuk siapa, id = Indonesia, en = Inggris
    info: [  // fakta singkat di tab Cerita: nama fakta lalu isinya
      // ↓ fakta 1: nama lalu isinya
      [{ id: 'Penggunanya', en: 'Made for' }, { id: 'Pelaku UMKM ekonomi kreatif', en: 'Creative small business owners' }],
      [                                 // fakta 2: nama lalu isinya
        { id: 'Isinya', en: 'Inside' }, // nama faktanya
        // ↓ isi faktanya
        { id: 'Beranda, perpustakaan, studi kasus, dan ruang obrolan', en: 'Home, library, case studies, and chat' }
      ],      // akhir dari: fakta 2
    ],        // akhir dari: fakta singkat di tab Cerita
    cerita: { // isi tab Cerita: judul kecil lalu paragrafnya
      id: [   // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Masalahnya', 'Banyak pemilik UMKM bingung soal harga jual, merek, dan pesaing, tapi tidak punya tempat bertanya. Konsultan mahal, dan buku marketing terasa jauh dari warung mereka.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Yang saya buat', 'Mbah AI, chatbot konsultan bisnis. Yang menjawab adalah Mbah Wignyo, tokoh kakek mantan perajin batik dari Kauman, Solo. Nasihatnya hangat, selalu ada peribahasanya, dan bersandar pada pengetahuan yang saya susun sendiri.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Cara menjawabnya', 'Tiap pertanyaan dicocokkan dulu dengan 396 potongan pengetahuan. Tiga yang paling cocok dikirim ke Gemini sebagai bahan, supaya jawabannya tidak mengarang.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['The problem', 'Many small business owners struggle with pricing, branding, and competitors, but have nobody to ask. Consultants are expensive, and marketing books feel far from the life of a small shop.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['What I built', 'Mbah AI, a business advisor chatbot. The answers come from Mbah Wignyo, a character based on an old batik maker from Kauman, Solo. His advice is warm, always comes with a proverb, and rests on a knowledge base I put together myself.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['How it answers', 'Every question is matched against 396 knowledge chunks first. The three best matches go to Gemini as source material, so the answer is not made up.'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        // ↓ tugas 1, versi Indonesia
        ['Menyusun pengetahuan', 'Merangkum 10 buku marketing, 32 kisah UMKM Indonesia, dan 200 peribahasa Nusantara menjadi 396 potongan.'],
        // ↓ tugas 2, versi Indonesia
        ['Membangun pencarian', 'Membuat RAG berbasis kata kunci yang mengambil tiga potongan paling cocok untuk tiap pertanyaan.'],
        // ↓ tugas 3, versi Indonesia
        ['Menjaga kejujuran', 'Merancang empat tingkat keyakinan. Kalau cocoknya lemah, Mbah mengaku. Kalau di luar topik, ia mengarahkan ke ahlinya.'],
        // ↓ tugas 4, versi Indonesia
        ['Menulis karakternya', 'Menentukan cara bicara Mbah Wignyo: bahasa Indonesia dengan sentuhan Jawa dan sapaan Le, Ndhuk, atau Nak.'],
        // ↓ tugas 5, versi Indonesia
        ['Membuat tampilannya', 'Membangun empat halaman dengan React, Tailwind CSS, dan Framer Motion, lalu menaruhnya di Firebase.'],
        // ↓ tugas 6, versi Indonesia
        ['Memberi bekal pulang', 'Menambahkan ekspor PDF "Catatan dari Simbah" yang berisi inti masalah dan tiga langkah untuk 30 hari.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ tugas 1, versi Inggris
        ['Building the knowledge', 'Condensed 10 marketing books, 32 Indonesian small business cases, and 200 local proverbs into 396 chunks.'],
        // ↓ tugas 2, versi Inggris
        ['Building the search', 'Made keyword based RAG that picks the three best matching chunks for each question.'],
        // ↓ tugas 3, versi Inggris
        ['Keeping it honest', 'Designed four confidence levels. With a weak match Mbah says so. Off topic, he points to an expert.'],
        // ↓ tugas 4, versi Inggris
        ['Writing the character', 'Set the way Mbah Wignyo speaks: Indonesian with a touch of Javanese and warm forms of address.'],
        // ↓ tugas 5, versi Inggris
        ['Making the interface', 'Built four pages with React, Tailwind CSS, and Framer Motion, then put them on Firebase.'],
        // ↓ tugas 6, versi Inggris
        ['Something to take home', 'Added the "Notes from Simbah" PDF export with the core problem and three steps for the next 30 days.'],
      ],      // akhir dari: versi Inggris
    },        // akhir dari: isi tab Tugas saya
    angka: [  // angka besar di tab Hasil: angkanya lalu keterangannya
      ['396', { id: 'potongan pengetahuan', en: 'knowledge chunks' }], // angka 1 dan keterangannya
      ['4', { id: 'tingkat keyakinan jawaban', en: 'answer confidence levels' }], // angka 2 dan keterangannya
      ['32', { id: 'kisah UMKM Indonesia', en: 'Indonesian business cases' }], // angka 3 dan keterangannya
      ['10', { id: 'buku marketing dirangkum', en: 'marketing books condensed' }], // angka 4 dan keterangannya
    ],        // akhir dari: angka besar di tab Hasil
    temuan: { // bagian "Yang saya temukan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Pemilik usaha tidak butuh AI yang terdengar teknis. Mereka butuh teman ngobrol yang paham dagangannya.', 'Teori marketing lebih gampang dicerna lewat peribahasa dan contoh sehari hari, jadi itu yang dipakai Mbah.'],
      // ↓ daftarnya, versi Inggris
      en: ['Business owners do not need AI that sounds technical. They need someone to talk to who understands their trade.', 'Marketing theory is easier to take in through proverbs and everyday examples, so that is what Mbah uses.'],
    },         // akhir dari: bagian "Yang saya temukan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'Pencarian berbasis embedding membuat aplikasi lama terbuka. Saya ganti ke pencarian kata kunci, dan aplikasinya langsung siap dipakai.',
      // ↓ isinya, versi Inggris
      en: 'Embedding search made the app slow to open. I switched to keyword search, and the app was ready right away.',
    }, // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    // ↓ bagian "Nyambung ke": kode tujuan lalu kalimatnya
    sambung: ['batik-tjah-ayoe', { id: 'Chatbot toko dengan aturan tidak tahu', en: 'A shop chatbot with its own do not know rule' }],
    // ↓ alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    alat: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Gemini API', 'Firebase'],
    // ↓ tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    tautan: [['kode', 'https://github.com/mchndrad/MbahAi-konsultan-umkm']],
    gambar: [ // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
      ['mbah-landing', { id: 'Halaman depan Mbah AI', en: 'Mbah AI home page' }], // gambar 1: nama berkas lalu keterangannya
      // ↓ gambar 2: nama berkas lalu keterangannya
      ['mbah-chat', { id: 'Ruang obrolan dengan Mbah Wignyo', en: 'Chat with Mbah Wignyo' }],
      // ↓ gambar 3: nama berkas lalu keterangannya
      ['mbah-perpustakaan', { id: 'Perpustakaan pengetahuan', en: 'Knowledge library' }],
    ],                       // akhir dari: gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },                         // akhir dari: mulai proyek ke 1
  {                          // mulai proyek ke 2: EmployerScan
    id: 'employerscan',      // kode proyek ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: 'EmployerScan',    // nama proyek di menu dan daftar
    judul: '*Employer*Scan', // judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    tahun: '2026',           // tahun yang tampil di daftar
    // ↓ keterangan pendek di daftar, id = Indonesia, en = Inggris
    pendek: { id: 'Skor risiko kepatuhan iuran JKN', en: 'Risk scores for health insurance compliance' },
    // ↓ peran saya, id = Indonesia, en = Inggris
    peran: { id: 'Ketua tim, Product Owner, full-stack dan AI', en: 'Team lead, Product Owner, full-stack and AI' },
    waktu: { id: 'Oktober sampai November 2026', en: 'October to November 2026' }, // waktunya, id = Indonesia, en = Inggris
    // ↓ dibuat untuk siapa, id = Indonesia, en = Inggris
    untuk: { id: 'Healthkathon BPJS Kesehatan 2026', en: 'BPJS Kesehatan Healthkathon 2026' },
    info: [ // fakta singkat di tab Cerita: nama fakta lalu isinya
      [{ id: 'Tim', en: 'Team' }, { id: 'NGOPI DIPENGKOLAN', en: 'NGOPI DIPENGKOLAN' }], // fakta 1: nama lalu isinya
      // ↓ fakta 2: nama lalu isinya
      [{ id: 'Penggunanya', en: 'Made for' }, { id: 'Petugas pemeriksa BPJS Kesehatan', en: 'BPJS Kesehatan verification officers' }],
    ],        // akhir dari: fakta singkat di tab Cerita
    cerita: { // isi tab Cerita: judul kecil lalu paragrafnya
      id: [   // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Masalahnya', 'Ada pemberi kerja yang cuma mendaftarkan sebagian karyawannya ke JKN, melaporkan upah lebih rendah dari yang sebenarnya, atau mengeluarkan karyawan menjelang tenggat iuran. Audit manual sulit menjangkau semuanya.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Yang kami buat', 'EmployerScan memberi skor risiko 0 sampai 100 untuk tiap badan usaha, lengkap dengan alasannya. Petugas jadi tahu siapa yang perlu diperiksa lebih dulu, dan karena apa.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Isi webnya', 'Ada tujuh halaman: ringkasan, direktori perusahaan, peta risiko, hub antar lembaga, bukti model, audit keadilan, dan catatan audit.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['The problem', 'Some employers register only part of their workers for the national health insurance, report lower wages than they really pay, or remove workers right before the payment deadline. Manual audits struggle to reach everyone.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['What we built', 'EmployerScan gives every company a risk score from 0 to 100, together with the reasons behind it. Officers know who to check first, and why.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['Inside the app', 'It has seven pages: overview, company directory, risk map, agency hub, model evidence, fairness audit, and audit log.'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        // ↓ tugas 1, versi Indonesia
        ['Memimpin tim', 'Membagi pekerjaan dan menulis sembilan dokumen, dari PRD sampai rencana pengujian.'],
        // ↓ tugas 2, versi Indonesia
        ['Menyiapkan data', 'Membuat data tiruan 10.000 badan usaha di 38 provinsi, jadi tidak ada data peserta asli yang dipakai.'],
        // ↓ tugas 3, versi Indonesia
        ['Melatih model', 'Memakai XGBoost dan membandingkannya dengan LightGBM, Random Forest, Logistic Regression, dan aturan manual.'],
        // ↓ tugas 4, versi Indonesia
        ['Menjelaskan skor', 'SHAP menunjukkan apa yang menaikkan skor tiap perusahaan, jadi petugas tidak menerima angka saja.'],
        // ↓ tugas 5, versi Indonesia
        ['Menguji keadilan', 'Memeriksa apakah model adil untuk semua wilayah dan sektor. Sepuluh dari dua belas pemeriksaan lolos.'],
        // ↓ tugas 6, versi Indonesia
        ['Membangun webnya', 'Menulis tujuh halaman dengan Next.js dan Supabase, plus catatan audit berantai SHA-256 yang tidak bisa diubah diam diam.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ tugas 1, versi Inggris
        ['Leading the team', 'Split the work and wrote nine documents, from the PRD to the test plan.'],
        // ↓ tugas 2, versi Inggris
        ['Preparing the data', 'Generated synthetic data for 10,000 companies across 38 provinces, so no real member data was used.'],
        // ↓ tugas 3, versi Inggris
        ['Training the model', 'Used XGBoost and compared it with LightGBM, Random Forest, Logistic Regression, and manual rules.'],
        // ↓ tugas 4, versi Inggris
        ['Explaining the score', 'SHAP shows what pushes each company score up, so officers get more than a number.'],
        // ↓ tugas 5, versi Inggris
        ['Testing fairness', 'Checked whether the model is fair across regions and sectors. Ten out of twelve checks passed.'],
        // ↓ tugas 6, versi Inggris
        ['Building the app', 'Wrote seven pages with Next.js and Supabase, plus a SHA-256 chained audit log that cannot be quietly changed.'],
      ],     // akhir dari: versi Inggris
    },       // akhir dari: isi tab Tugas saya
    angka: [ // angka besar di tab Hasil: angkanya lalu keterangannya
      ['0,914', { id: 'AUC di data uji tiruan', en: 'AUC on synthetic test data' }], // angka 1 dan keterangannya
      ['95,4', { id: 'dari 100, skor keadilan model', en: 'out of 100, model fairness score' }], // angka 2 dan keterangannya
      // ↓ angka 3 dan keterangannya
      ['145', { id: 'tim lolos dari 373 proposal, termasuk tim saya', en: 'teams passed from 373 proposals, including mine' }],
      ['7', { id: 'halaman web', en: 'web pages' }], // angka 4 dan keterangannya
    ],                                               // akhir dari: angka besar di tab Hasil
    temuan: {                                        // bagian "Yang saya temukan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Lama menunggak adalah tanda paling kuat, bobotnya sekitar 30% dari keputusan model.', 'Di data uji yang sama, aturan manual cuma mendapat AUC 0,632.'],
      // ↓ daftarnya, versi Inggris
      en: ['Months in arrears is the strongest signal, about 30% of the model decision.', 'On the same test data, manual rules only reach an AUC of 0.632.'],
    },         // akhir dari: bagian "Yang saya temukan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'Modelnya baru diuji dengan data tiruan. Sebelum dipakai sungguhan, hasilnya harus diuji lagi dengan data lapangan.',
      // ↓ isinya, versi Inggris
      en: 'The model has only been tested on synthetic data. It needs field data before anyone uses it for real decisions.',
    }, // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    // ↓ bagian "Nyambung ke": kode tujuan lalu kalimatnya
    sambung: ['transportpredict', { id: 'SHAP juga menjelaskan tebakan di sini', en: 'SHAP explains the predictions here too' }],
    // ↓ alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    alat: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Python', 'XGBoost', 'SHAP'],
    // ↓ tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    tautan: [['kode', 'https://github.com/mchndrad/employerscan-Healthkathon2026']],
    gambar: [],                 // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },                            // akhir dari: mulai proyek ke 2
  {                             // mulai proyek ke 3: Batik Tjah Ayoe
    id: 'batik-tjah-ayoe',      // kode proyek ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: 'Batik Tjah Ayoe',    // nama proyek di menu dan daftar
    judul: 'Batik *Tjah Ayoe*', // judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    tahun: '2026',              // tahun yang tampil di daftar
    // ↓ keterangan pendek di daftar, id = Indonesia, en = Inggris
    pendek: { id: 'Etalase digital dan chatbot batik', en: 'Digital storefront and batik chatbot' },
    // ↓ peran saya, id = Indonesia, en = Inggris
    peran: { id: 'Data Science Specialist, ikut memegang frontend', en: 'Data Science Specialist, also on the frontend' },
    waktu: { id: 'Agustus sampai Desember 2026', en: 'August to December 2026' }, // waktunya, id = Indonesia, en = Inggris
    // ↓ dibuat untuk siapa, id = Indonesia, en = Inggris
    untuk: { id: 'Capstone Asah 2026 oleh Dicoding', en: 'Asah 2026 capstone by Dicoding' },
    info: [                        // fakta singkat di tab Cerita: nama fakta lalu isinya
      [                            // fakta 1: nama lalu isinya
        { id: 'Tim', en: 'Team' }, // nama faktanya
        // ↓ isi faktanya
        { id: 'Enam orang: dua AI, dua full-stack, dua data', en: 'Six people: two AI, two full-stack, two data' }
      ], // akhir dari: fakta 1
      // ↓ fakta 2: nama lalu isinya
      [{ id: 'Penggunanya', en: 'Made for' }, { id: 'Pembeli muda dan pemilik toko', en: 'Young shoppers and the shop owner' }],
    ],        // akhir dari: fakta singkat di tab Cerita
    cerita: { // isi tab Cerita: judul kecil lalu paragrafnya
      id: [   // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Masalahnya', 'Batik Tjah Ayoe adalah UMKM batik yang ingin pembelinya gampang menemukan produk yang cocok, tanpa harus menggulir katalog satu per satu.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Yang kami buat', 'Etalase digital dengan chatbot. Pembeli bisa bertanya soal budget, bahan, motif, ukuran, sampai acara yang mau didatangi, lalu langsung diarahkan ke produknya.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Bagian saya', 'Saya memegang data. Chatbot sepintar apa pun akan salah jawab kalau katalog di belakangnya berantakan, jadi pekerjaan saya datang paling dulu.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['The problem', 'Batik Tjah Ayoe is a small batik business that wants shoppers to find the right piece without scrolling through the whole catalog.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['What we built', 'A digital storefront with a chatbot. Shoppers can ask about budget, fabric, motif, size, and even the event they are dressing for, then go straight to the product.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['My part', 'I handle the data. Even the smartest chatbot gives wrong answers when the catalog behind it is a mess, so my work comes first.'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        // ↓ tugas 1, versi Indonesia
        ['Merumuskan pertanyaan', 'Menentukan 16 pertanyaan bisnis yang harus bisa dijawab chatbot.'],
        // ↓ tugas 2, versi Indonesia
        ['Merapikan katalog', 'Mengubah 33 produk dan 35 tanya jawab menjadi data siap pakai untuk tim AI dan full-stack.'],
        // ↓ tugas 3, versi Indonesia
        ['Mencari kemiripan', 'Menghitung produk mana yang mirip, supaya ada pengganti waktu stok habis.'],
        // ↓ tugas 4, versi Indonesia
        ['Memperkirakan harga', 'Membuat model perkiraan harga dan dashboard admin untuk pemilik toko.'],
        // ↓ tugas 5, versi Indonesia
        ['Mendesain ulang halaman depan', 'Menyusun landing page baru dengan React dan Tailwind CSS.'],
        ['Bekerja bareng tim', 'Memakai branch dan pull request di GitHub untuk semua perubahan.'], // tugas 6, versi Indonesia
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ tugas 1, versi Inggris
        ['Framing the questions', 'Defined the 16 business questions the chatbot must be able to answer.'],
        // ↓ tugas 2, versi Inggris
        ['Cleaning the catalog', 'Turned 33 products and 35 FAQs into data the AI and full-stack members could use.'],
        // ↓ tugas 3, versi Inggris
        ['Finding similar items', 'Measured which products are alike, so there is an alternative when stock runs out.'],
        // ↓ tugas 4, versi Inggris
        ['Estimating prices', 'Built a price estimation model and an admin dashboard for the shop owner.'],
        // ↓ tugas 5, versi Inggris
        ['Redesigning the front page', 'Put together a new landing page with React and Tailwind CSS.'],
        ['Working with the team', 'Used branches and pull requests on GitHub for every change.'], // tugas 6, versi Inggris
      ],      // akhir dari: versi Inggris
    },        // akhir dari: isi tab Tugas saya
    angka: [  // angka besar di tab Hasil: angkanya lalu keterangannya
      ['16', { id: 'pertanyaan bisnis', en: 'business questions' }], // angka 1 dan keterangannya
      ['33', { id: 'produk di katalog', en: 'products in the catalog' }], // angka 2 dan keterangannya
      ['35', { id: 'tanya jawab untuk chatbot', en: 'FAQs for the chatbot' }], // angka 3 dan keterangannya
      ['6', { id: 'orang dalam satu tim', en: 'people in the team' }], // angka 4 dan keterangannya
    ],        // akhir dari: angka besar di tab Hasil
    temuan: { // bagian "Yang saya temukan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Pembeli bisa mencari lewat lima jalur: budget, bahan, motif, ukuran, dan acara.', 'Kalau stoknya habis, data kemiripan dipakai untuk menawarkan produk pengganti.'],
      // ↓ daftarnya, versi Inggris
      en: ['Shoppers can search in five ways: budget, fabric, motif, size, and event.', 'When something is out of stock, the similarity data is used to offer a replacement.'],
    },         // akhir dari: bagian "Yang saya temukan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'Chatbot toko juga harus tahu kapan bilang tidak tahu. Pertanyaan di luar topik saya beri aturan sendiri sejak awal.',
      // ↓ isinya, versi Inggris
      en: 'A shop chatbot also has to know when to say it does not know. I gave off topic questions their own rule from the start.',
    }, // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    // ↓ bagian "Nyambung ke": kode tujuan lalu kalimatnya
    sambung: ['mbah-ai', { id: 'Chatbot lain yang jujur soal batasnya', en: 'Another chatbot that is honest about its limits' }],
    // ↓ alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    alat: ['Python', 'pandas', 'scikit-learn', 'Streamlit', 'React', 'Tailwind CSS', 'GitHub'],
    tautan: [],                  // tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    gambar: [],                  // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },                             // akhir dari: mulai proyek ke 3
  {                              // mulai proyek ke 4: TransportPredict
    id: 'transportpredict',      // kode proyek ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: 'TransportPredict',    // nama proyek di menu dan daftar
    judul: '*Transport*Predict', // judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    tahun: '2026',               // tahun yang tampil di daftar
    // ↓ keterangan pendek di daftar, id = Indonesia, en = Inggris
    pendek: { id: 'Tebakan ongkos transportasi mahasiswa', en: 'Student transport cost predictions' },
    peran: { id: 'Peneliti dan pengembang', en: 'Researcher and developer' }, // peran saya, id = Indonesia, en = Inggris
    waktu: { id: 'Januari sampai Agustus 2026', en: 'January to August 2026' }, // waktunya, id = Indonesia, en = Inggris
    // ↓ dibuat untuk siapa, id = Indonesia, en = Inggris
    untuk: { id: 'Penulisan Ilmiah di Universitas Gunadarma', en: 'Scientific writing at Universitas Gunadarma' },
    info: [ // fakta singkat di tab Cerita: nama fakta lalu isinya
      // ↓ fakta 1: nama lalu isinya
      [{ id: 'Metode', en: 'Method' }, { id: 'CRISP-DM, tiga algoritma dibandingkan', en: 'CRISP-DM, three algorithms compared' }],
      // ↓ fakta 2: nama lalu isinya
      [{ id: 'Data', en: 'Data' }, { id: '765 jawaban kuesioner, 22 kolom fitur', en: '765 survey answers, 22 feature columns' }],
    ],        // akhir dari: fakta singkat di tab Cerita
    cerita: { // isi tab Cerita: judul kecil lalu paragrafnya
      id: [   // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Masalahnya', 'Ongkos ojol dan bensin sering terasa kecil tiap hari, padahal bisa memakan sebagian besar uang saku dalam sebulan.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Yang saya buat', 'Saya menyebar kuesioner ke mahasiswa di Kabupaten dan Kota Bekasi, lalu membangun dashboard yang menebak biaya bulanan mereka dan menyarankan cara yang lebih hemat.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Judul tulisannya', 'Prediksi Pengeluaran Transportasi Mahasiswa di Kab/Kota Bekasi Menggunakan Machine Learning dan Dashboard Monitoring untuk Efisiensi Biaya Perjalanan.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['The problem', 'Ride hailing and fuel feel cheap day by day, but they can eat a big part of a student allowance every month.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['What I built', 'I surveyed students across Bekasi, then built a dashboard that predicts their monthly cost and suggests cheaper ways to travel.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['Title of the paper', 'Prediction of Student Transportation Expenditure in Bekasi Using Machine Learning and Monitoring Dashboard for Travel Cost Efficiency.'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        ['Mengumpulkan data', 'Menyebar Google Form dan mendapat jawaban dari 765 mahasiswa.'], // tugas 1, versi Indonesia
        // ↓ tugas 2, versi Indonesia
        ['Membaca polanya', 'Membandingkan biaya menurut kendaraan, jarak ke kampus, tempat tinggal, dan aplikasi ojol.'],
        // ↓ tugas 3, versi Indonesia
        ['Mengadu model', 'Melatih Linear Regression, Random Forest, dan XGBoost, lalu memilih Random Forest.'],
        // ↓ tugas 4, versi Indonesia
        ['Mencari alasannya', 'Memakai SHAP untuk melihat fitur mana yang menaikkan dan menurunkan biaya.'],
        // ↓ tugas 5, versi Indonesia
        ['Membangun dashboard', 'Membuat tujuh halaman Streamlit. Hasilnya diberi warna hijau, kuning, atau merah sesuai porsi uang saku.'],
        ['Mempertahankan hasilnya', 'Menulis laporan dan maju sidang di bulan Agustus 2026.'], // tugas 6, versi Indonesia
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        ['Collecting the data', 'Shared a Google Form and got answers from 765 students.'], // tugas 1, versi Inggris
        // ↓ tugas 2, versi Inggris
        ['Reading the pattern', 'Compared cost by vehicle, distance to campus, home area, and ride hailing app.'],
        // ↓ tugas 3, versi Inggris
        ['Racing the models', 'Trained Linear Regression, Random Forest, and XGBoost, then picked Random Forest.'],
        ['Finding the reason', 'Used SHAP to see which features push the cost up or down.'], // tugas 4, versi Inggris
        // ↓ tugas 5, versi Inggris
        ['Building the dashboard', 'Made seven Streamlit pages. Results turn green, yellow, or red based on the share of allowance.'],
        ['Defending the result', 'Wrote the paper and defended it in August 2026.'], // tugas 6, versi Inggris
      ],      // akhir dari: versi Inggris
    },        // akhir dari: isi tab Tugas saya
    angka: [  // angka besar di tab Hasil: angkanya lalu keterangannya
      ['0,655', { id: 'R² Random Forest di data uji', en: 'Random Forest R² on test data' }], // angka 1 dan keterangannya
      ['765', { id: 'mahasiswa mengisi survei', en: 'students surveyed' }], // angka 2 dan keterangannya
      ['7', { id: 'halaman dashboard', en: 'dashboard pages' }], // angka 3 dan keterangannya
      ['3', { id: 'algoritma dibandingkan', en: 'algorithms compared' }], // angka 4 dan keterangannya
    ],        // akhir dari: angka besar di tab Hasil
    temuan: { // bagian "Yang saya temukan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Pengguna motor pribadi rata rata habis Rp268 ribu sebulan, sedangkan ojol motor Rp475 ribu.', 'Bekasi Barat paling mahal, karena 23,7% mahasiswanya naik ojol motor. Di Cibitung cuma 5,5%.'],
      // ↓ daftarnya, versi Inggris
      en: ['Students with their own motorbike spend about Rp268 thousand a month, while ride hailing costs Rp475 thousand.', 'West Bekasi is the most expensive area, because 23.7% of its students use ride hailing. In Cibitung it is only 5.5%.'],
    },         // akhir dari: bagian "Yang saya temukan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'Punya kendaraan sendiri paling besar pengaruhnya. Regresi linear kalah jauh, tandanya pola biayanya dipengaruhi banyak hal sekaligus.',
      // ↓ isinya, versi Inggris
      en: 'Owning a vehicle matters most. Linear regression fell far behind, a sign that many things shape the cost at once.',
    }, // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    // ↓ bagian "Nyambung ke": kode tujuan lalu kalimatnya
    sambung: ['employerscan', { id: 'SHAP dipakai lagi untuk skor perusahaan', en: 'SHAP used again for company scores' }],
    // ↓ alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    alat: ['Python', 'pandas', 'scikit-learn', 'XGBoost', 'SHAP', 'Streamlit', 'Plotly'],
    // ↓ tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    tautan: [['coba', 'https://transportpredict.streamlit.app'], ['kode', 'https://github.com/mchndrad/TransportPredict']],
    gambar: [ // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
      // ↓ gambar 1: nama berkas lalu keterangannya
      ['tp-moda', { id: 'Rata rata pengeluaran per moda', en: 'Average spending per mode of travel' }],
      // ↓ gambar 2: nama berkas lalu keterangannya
      ['tp-shap', { id: 'Fitur yang paling berpengaruh', en: 'Most influential features' }],
      // ↓ gambar 3: nama berkas lalu keterangannya
      ['tp-model', { id: 'Perbandingan tiga model', en: 'Comparison of the three models' }],
    ],                          // akhir dari: gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },                            // akhir dari: mulai proyek ke 4
  {                             // mulai proyek ke 5: [object Object]
    id: 'prediksi-gagal-bayar', // kode proyek ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: { id: 'Prediksi gagal bayar', en: 'Loan default prediction' }, // nama proyek di menu dan daftar
    // ↓ judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    judul: { id: 'Prediksi|*gagal bayar*', en: 'Loan default|*prediction*' },
    tahun: '2025', // tahun yang tampil di daftar
    // ↓ keterangan pendek di daftar, id = Indonesia, en = Inggris
    pendek: { id: 'Menandai pinjaman berisiko sebelum disetujui', en: 'Flagging risky loans before approval' },
    // ↓ peran saya, id = Indonesia, en = Inggris
    peran: { id: 'Data Scientist, magang berbasis proyek', en: 'Data Scientist, project based internship' },
    waktu: { id: 'Oktober sampai November 2025', en: 'October to November 2025' }, // waktunya, id = Indonesia, en = Inggris
    // ↓ dibuat untuk siapa, id = Indonesia, en = Inggris
    untuk: { id: 'ID/X Partners lewat Rakamin Academy', en: 'ID/X Partners through Rakamin Academy' },
    info: [ // fakta singkat di tab Cerita: nama fakta lalu isinya
      // ↓ fakta 1: nama lalu isinya
      [{ id: 'Data', en: 'Data' }, { id: 'LendingClub, tahun 2007 sampai 2014', en: 'LendingClub, 2007 to 2014' }],
      // ↓ fakta 2: nama lalu isinya
      [{ id: 'Fitur', en: 'Features' }, { id: '52 kolom setelah diolah', en: '52 columns after processing' }],
    ],        // akhir dari: fakta singkat di tab Cerita
    cerita: { // isi tab Cerita: judul kecil lalu paragrafnya
      id: [   // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Masalahnya', 'Satu pinjaman macet bisa menghapus untung dari banyak pinjaman lancar. Jadi pemberi pinjaman perlu tahu siapa yang berisiko sebelum uangnya cair.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Yang saya buat', 'Model yang menandai peminjam berisiko sejak pengajuan. Bahannya jumlah pinjaman, bunga, rasio utang, penghasilan, dan tujuan pinjaman.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Kenapa tidak pakai akurasi', 'Yang paling merugikan adalah pinjaman macet yang lolos. Jadi model dipilih dari berapa banyak pinjaman macet yang berhasil ketahuan.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['The problem', 'One bad loan can wipe out the profit from many good ones. Lenders need to spot risky borrowers before the money goes out.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['What I built', 'A model that flags risky borrowers at the application stage, using loan amount, interest rate, debt ratio, income, and loan purpose.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['Why not accuracy', 'The most costly mistake is a bad loan that slips through. So the model was picked by how many bad loans it catches.'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        // ↓ tugas 1, versi Indonesia
        ['Menyaring data', 'Memilih 205.521 pinjaman yang sudah selesai dari lebih dari 450 ribu baris.'],
        // ↓ tugas 2, versi Indonesia
        ['Menutup kebocoran', 'Membuang kolom yang baru terisi setelah pinjaman berjalan, supaya evaluasinya jujur.'],
        // ↓ tugas 3, versi Indonesia
        ['Mengisi yang kosong', 'Membuang kolom yang terlalu kosong, lalu mengisi sisanya dengan median dan modus.'],
        // ↓ tugas 4, versi Indonesia
        ['Menyeimbangkan kelas', 'Cuma 18,5% pinjaman yang macet, jadi kelas yang sedikit diberi bobot lebih besar.'],
        // ↓ tugas 5, versi Indonesia
        ['Mengadu tiga model', 'Membandingkan Logistic Regression, Decision Tree, dan Random Forest dengan ukuran yang sama.'],
        // ↓ tugas 6, versi Indonesia
        ['Menulis rekomendasi', 'Menerjemahkan hasilnya menjadi saran bisnis dan bahan presentasi.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        ['Filtering the data', 'Picked 205,521 finished loans out of more than 450 thousand rows.'], // tugas 1, versi Inggris
        // ↓ tugas 2, versi Inggris
        ['Closing the leaks', 'Removed columns that only get filled after the loan starts, so the evaluation stays honest.'],
        // ↓ tugas 3, versi Inggris
        ['Filling the gaps', 'Dropped columns that were mostly empty, then filled the rest with median and mode.'],
        // ↓ tugas 4, versi Inggris
        ['Balancing the classes', 'Only 18.5% of the loans defaulted, so the smaller class got more weight.'],
        // ↓ tugas 5, versi Inggris
        ['Racing three models', 'Compared Logistic Regression, Decision Tree, and Random Forest with the same metrics.'],
        // ↓ tugas 6, versi Inggris
        ['Writing the advice', 'Turned the results into business recommendations and a presentation.'],
      ],      // akhir dari: versi Inggris
    },        // akhir dari: isi tab Tugas saya
    angka: [  // angka besar di tab Hasil: angkanya lalu keterangannya
      ['66%', { id: 'pinjaman macet berhasil ditandai', en: 'of bad loans were flagged' }], // angka 1 dan keterangannya
      ['70,40%', { id: 'ROC AUC model terpilih', en: 'ROC AUC of the chosen model' }], // angka 2 dan keterangannya
      ['205.521', { id: 'pinjaman dianalisis', en: 'loans analyzed' }], // angka 3 dan keterangannya
      ['3', { id: 'model dibandingkan', en: 'models compared' }], // angka 4 dan keterangannya
    ],        // akhir dari: angka besar di tab Hasil
    temuan: { // bagian "Yang saya temukan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Pinjaman untuk usaha kecil dan tenor 60 bulan paling berisiko.', 'Peminjam yang punya KPR dan berpenghasilan tinggi lebih jarang macet.'],
      // ↓ daftarnya, versi Inggris
      en: ['Small business loans and 60 month terms carry the most risk.', 'Borrowers with a mortgage and a higher income default less often.'],
    },         // akhir dari: bagian "Yang saya temukan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'Akurasi bisa menipu. Menebak semua pinjaman lancar saja sudah dapat sekitar 82%, padahal tidak ada satu pun yang macet ketahuan.',
      // ↓ isinya, versi Inggris
      en: 'Accuracy can fool you. Guessing that every loan is fine already scores about 82%, yet it catches no bad loan at all.',
    }, // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    // ↓ bagian "Nyambung ke": kode tujuan lalu kalimatnya
    sambung: ['sentimen-e-wallet', { id: 'Data timpang muncul lagi di ulasan aplikasi', en: 'Imbalanced data shows up again in app reviews' }],
    // ↓ alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    alat: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'Jupyter'],
    // ↓ tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    tautan: [['kode', 'https://github.com/mchndrad/ml-credit-default-risk-rakamin']],
    gambar: [ // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
      // ↓ gambar 1: nama berkas lalu keterangannya
      ['kr-koefisien', { id: 'Faktor yang menaikkan dan menurunkan risiko', en: 'Factors that raise and lower the risk' }],
      // ↓ gambar 2: nama berkas lalu keterangannya
      ['kr-roc', { id: 'Kurva ROC tiga model', en: 'ROC curves of the three models' }],
      // ↓ gambar 3: nama berkas lalu keterangannya
      ['kr-matriks', { id: 'Confusion matrix model terpilih', en: 'Confusion matrix of the chosen model' }],
    ],                       // akhir dari: gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },                         // akhir dari: mulai proyek ke 5
  {                          // mulai proyek ke 6: [object Object]
    id: 'sentimen-e-wallet', // kode proyek ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: { id: 'Sentimen e-wallet', en: 'E-wallet sentiment' }, // nama proyek di menu dan daftar
    // ↓ judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    judul: { id: 'Sentimen *e-wallet*', en: 'E-wallet *sentiment*' },
    tahun: '2025', // tahun yang tampil di daftar
    // ↓ keterangan pendek di daftar, id = Indonesia, en = Inggris
    pendek: { id: 'Memilah ulasan GoPay, DANA, dan OVO', en: 'Sorting GoPay, DANA, and OVO reviews' },
    // ↓ peran saya, id = Indonesia, en = Inggris
    peran: { id: 'Data Scientist, mengerjakan NLP dari awal', en: 'Data Scientist, NLP from start to finish' },
    waktu: { id: 'Desember 2025', en: 'December 2025' }, // waktunya, id = Indonesia, en = Inggris
    untuk: { id: 'Proyek portofolio', en: 'Portfolio project' }, // dibuat untuk siapa, id = Indonesia, en = Inggris
    info: [                                              // fakta singkat di tab Cerita: nama fakta lalu isinya
      // ↓ fakta 1: nama lalu isinya
      [{ id: 'Data', en: 'Data' }, { id: '3.000 ulasan dari Google Play', en: '3,000 reviews from Google Play' }],
      // ↓ fakta 2: nama lalu isinya
      [{ id: 'Metode', en: 'Method' }, { id: 'TF-IDF dan K-Nearest Neighbor', en: 'TF-IDF and K-Nearest Neighbor' }],
    ],        // akhir dari: fakta singkat di tab Cerita
    cerita: { // isi tab Cerita: judul kecil lalu paragrafnya
      id: [   // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Masalahnya', 'Bintang di Google Play tidak menjelaskan apa yang sebenarnya dirasakan pengguna. Jawabannya ada di kalimat ulasannya, tapi tidak ada yang sanggup membaca ribuan ulasan satu per satu.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Yang saya buat', 'Saya mengambil ulasan GoPay, DANA, dan OVO, lalu melatih model yang memilahnya menjadi positif, netral, dan negatif.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Tantangannya', 'Ulasan ditulis dengan bahasa sehari hari, penuh singkatan dan imbuhan. Teksnya harus dibersihkan dulu sebelum bisa dibaca model.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['The problem', 'Star ratings on Google Play do not tell you what users really feel. The answer is in the sentences they write, but nobody can read thousands of reviews one by one.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['What I built', 'I scraped reviews of GoPay, DANA, and OVO, then trained a model that sorts them into positive, neutral, and negative.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['The hard part', 'Reviews are written in everyday Indonesian, full of short forms and affixes. The text needs cleaning before a model can read it.'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        // ↓ tugas 1, versi Indonesia
        ['Mengambil ulasan', 'Menarik 3.000 ulasan dengan web scraping, sekitar seribu untuk tiap aplikasi.'],
        // ↓ tugas 2, versi Indonesia
        ['Membersihkan teks', 'Menyamakan huruf, membuang tanda baca dan stopword, lalu mencari kata dasarnya dengan Sastrawi.'],
        ['Mengubah jadi angka', 'Menghasilkan 3.139 fitur TF-IDF dari kata kata yang tersisa.'], // tugas 3, versi Indonesia
        ['Melatih model', 'Menjalankan KNN dalam tiga skenario: dasar, tuning, dan SMOTE.'], // tugas 4, versi Indonesia
        // ↓ tugas 5, versi Indonesia
        ['Mencari sumber salahnya', 'Membaca confusion matrix. Ternyata contoh ulasan netral terlalu sedikit.'],
        // ↓ tugas 6, versi Indonesia
        ['Menguji ulang', 'Mencoba lagi tanpa kelas netral untuk melihat seberapa jauh hasilnya naik.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        ['Getting the reviews', 'Scraped 3,000 reviews, about a thousand for each app.'], // tugas 1, versi Inggris
        // ↓ tugas 2, versi Inggris
        ['Cleaning the text', 'Lowercased it, removed punctuation and stopwords, then found the root words with Sastrawi.'],
        ['Turning it into numbers', 'Produced 3,139 TF-IDF features from the words that were left.'], // tugas 3, versi Inggris
        ['Training the model', 'Ran KNN in three scenarios: baseline, tuned, and SMOTE.'], // tugas 4, versi Inggris
        // ↓ tugas 5, versi Inggris
        ['Finding the weak spot', 'Read the confusion matrix. There were too few neutral reviews to learn from.'],
        ['Testing again', 'Tried it without the neutral class to see how far the result goes up.'], // tugas 6, versi Inggris
      ],      // akhir dari: versi Inggris
    },        // akhir dari: isi tab Tugas saya
    angka: [  // angka besar di tab Hasil: angkanya lalu keterangannya
      ['74,08%', { id: 'akurasi untuk tiga kelas', en: 'accuracy with three classes' }], // angka 1 dan keterangannya
      ['50,71%', { id: 'macro F1 untuk tiga kelas', en: 'macro F1 with three classes' }], // angka 2 dan keterangannya
      ['77,63%', { id: 'akurasi tanpa kelas netral', en: 'accuracy without the neutral class' }], // angka 3 dan keterangannya
      ['3.000', { id: 'ulasan berbahasa Indonesia', en: 'Indonesian reviews' }], // angka 4 dan keterangannya
    ],        // akhir dari: angka besar di tab Hasil
    temuan: { // bagian "Yang saya temukan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Ulasan netral cuma sekitar 5% dan tidak ada yang tertebak benar. Itu sebabnya macro F1 jauh di bawah akurasinya.', 'GoPay paling terbelah. Bintang lima dan bintang satunya sama sama lebih banyak daripada DANA dan OVO.'],
      // ↓ daftarnya, versi Inggris
      en: ['Only about 5% of reviews are neutral and the model got none of them right. That is why macro F1 sits far below accuracy.', 'GoPay splits opinions the most, with more five star and more one star reviews than DANA and OVO.'],
    },         // akhir dari: bagian "Yang saya temukan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'SMOTE menaikkan macro F1 dari 50,71% ke 52,19%, tapi akurasinya turun ke 64,69%. Jadi model dasar tetap saya pilih.',
      en: 'SMOTE raised macro F1 from 50.71% to 52.19%, but accuracy dropped to 64.69%. So I kept the baseline model.', // isinya, versi Inggris
    }, // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    // ↓ bagian "Nyambung ke": kode tujuan lalu kalimatnya
    sambung: ['prediksi-gagal-bayar', { id: 'Data timpang yang ditangani dengan cara lain', en: 'Imbalanced data handled in another way' }],
    // ↓ alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    alat: ['Python', 'pandas', 'scikit-learn', 'Google Colab', 'Google Play'],
    // ↓ tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    tautan: [['kode', 'https://github.com/mchndrad/ml-ewallet-sentiment-analysis']],
    gambar: [ // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
      // ↓ gambar 1: nama berkas lalu keterangannya
      ['se-positif', { id: 'Kata yang sering muncul di ulasan positif', en: 'Common words in positive reviews' }],
      // ↓ gambar 2: nama berkas lalu keterangannya
      ['se-sebaran', { id: 'Sebaran sentimen tiap aplikasi', en: 'Sentiment spread per app' }],
      // ↓ gambar 3: nama berkas lalu keterangannya
      ['se-model', { id: 'Perbandingan skenario model', en: 'Model scenario comparison' }],
    ],                             // akhir dari: gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },                               // akhir dari: mulai proyek ke 6
  {                                // mulai proyek ke 7: Chand & Co Florist
    id: 'chand-co-florist',        // kode proyek ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: 'Chand & Co Florist',    // nama proyek di menu dan daftar
    judul: 'Chand & Co *Florist*', // judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    tahun: '2026',                 // tahun yang tampil di daftar
    // ↓ keterangan pendek di daftar, id = Indonesia, en = Inggris
    pendek: { id: 'Aplikasi beli buket bunga', en: 'A bouquet shopping app' },
    // ↓ peran saya, id = Indonesia, en = Inggris
    peran: { id: 'Pengembang mobile, sisi pembeli dan admin', en: 'Mobile developer, buyer and admin sides' },
    waktu: { id: 'Januari 2026', en: 'January 2026' }, // waktunya, id = Indonesia, en = Inggris
    untuk: { id: 'Proyek portofolio', en: 'Portfolio project' }, // dibuat untuk siapa, id = Indonesia, en = Inggris
    info: [                                            // fakta singkat di tab Cerita: nama fakta lalu isinya
      [{ id: 'Perangkat', en: 'Platform' }, { id: 'Android dan iOS', en: 'Android and iOS' }], // fakta 1: nama lalu isinya
      [                                                // fakta 2: nama lalu isinya
        { id: 'Isi katalog', en: 'Catalog' },          // nama faktanya
        // ↓ isi faktanya
        { id: 'Bunga segar, boneka, camilan, dan buket wisuda', en: 'Fresh flowers, dolls, snacks, and graduation bouquets' }
      ],      // akhir dari: fakta 2
    ],        // akhir dari: fakta singkat di tab Cerita
    cerita: { // isi tab Cerita: judul kecil lalu paragrafnya
      id: [   // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Masalahnya', 'Pesan buket lewat obrolan biasanya panjang. Tanya harga, tanya stok, kirim bukti bayar, lalu tanya lagi pesanannya sampai mana.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Yang saya buat', 'Satu aplikasi untuk semuanya. Pembeli bisa memilih buket, membayar, sampai melacak pesanan, dan penjual punya panel admin sendiri.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Datanya langsung', 'Produk, pesanan, dan obrolan disimpan di Firestore. Begitu admin mengubah status, layar pembeli ikut berubah.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['The problem', 'Ordering a bouquet over chat takes forever. You ask the price, ask about stock, send proof of payment, then ask where your order is.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['What I built', 'One app for all of it. Buyers can pick a bouquet, pay, and track the order, and the seller gets a separate admin panel.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['Live data', 'Products, orders, and chats live in Firestore. When the admin changes a status, the buyer screen changes too.'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        ['Menyusun layarnya', 'Membangun 13 layar pembeli dan 8 layar admin dengan Flutter.'], // tugas 1, versi Indonesia
        // ↓ tugas 2, versi Indonesia
        ['Mengamankan akun', 'Memasang Firebase Authentication untuk daftar, masuk, dan lupa kata sandi.'],
        // ↓ tugas 3, versi Indonesia
        ['Menyambungkan data', 'Memakai Cloud Firestore supaya produk dan pesanan berubah langsung di semua perangkat.'],
        // ↓ tugas 4, versi Indonesia
        ['Membuat alur bayar', 'Memasang Midtrans untuk transfer bank, e-wallet, dan QRIS, ditambah pilihan bayar di tempat.'],
        // ↓ tugas 5, versi Indonesia
        ['Membuka obrolan', 'Membuat obrolan langsung antara pembeli dan penjual, lengkap dengan tanda pesan baru.'],
        ['Merapikan akhirnya', 'Menambahkan invoice PDF otomatis, ulasan, dan notifikasi pesanan.'], // tugas 6, versi Indonesia
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        ['Laying out the screens', 'Built 13 buyer screens and 8 admin screens with Flutter.'], // tugas 1, versi Inggris
        // ↓ tugas 2, versi Inggris
        ['Securing accounts', 'Set up Firebase Authentication for sign up, sign in, and forgotten passwords.'],
        // ↓ tugas 3, versi Inggris
        ['Connecting the data', 'Used Cloud Firestore so products and orders update live on every device.'],
        // ↓ tugas 4, versi Inggris
        ['Making the payment flow', 'Added Midtrans for bank transfer, e-wallet, and QRIS, plus cash on delivery.'],
        ['Opening a chat', 'Built live chat between buyer and seller, with badges for new messages.'], // tugas 5, versi Inggris
        ['Finishing touches', 'Added automatic PDF invoices, reviews, and order notifications.'], // tugas 6, versi Inggris
      ],                                                   // akhir dari: versi Inggris
    },                                                     // akhir dari: isi tab Tugas saya
    angka: [                                               // angka besar di tab Hasil: angkanya lalu keterangannya
      ['21', { id: 'layar aplikasi', en: 'app screens' }], // angka 1 dan keterangannya
      ['4', { id: 'cara bayar', en: 'payment methods' }],  // angka 2 dan keterangannya
      ['2', { id: 'sisi, pembeli dan admin', en: 'sides, buyer and admin' }], // angka 3 dan keterangannya
      ['6', { id: 'kategori produk', en: 'product categories' }], // angka 4 dan keterangannya
    ],                                                     // akhir dari: angka besar di tab Hasil
    temuan: {                                              // bagian "Yang saya temukan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Satu pesanan melewati empat status: menunggu, diproses, dikirim, dan selesai. Pembeli tidak perlu bertanya lagi.', 'Admin melihat bukti bayar lengkap: nomor transaksi, metode, jumlah, dan jamnya.'],
      // ↓ daftarnya, versi Inggris
      en: ['An order moves through four states: pending, processing, shipped, and done. Buyers no longer need to ask.', 'Admins see the full proof of payment: transaction number, method, amount, and time.'],
    },         // akhir dari: bagian "Yang saya temukan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'Pembayarannya masih simulasi lewat Midtrans mode sandbox, jadi belum ada uang sungguhan yang berpindah. Alurnya sudah lengkap dari keranjang sampai invoice.',
      // ↓ isinya, versi Inggris
      en: 'Payments are still simulated through the Midtrans sandbox, so no real money moves yet. The full flow is there, from cart to invoice.',
    }, // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    // ↓ bagian "Nyambung ke": kode tujuan lalu kalimatnya
    sambung: ['pengalaman/minotour', { id: 'Alur pesan pertama yang saya bangun', en: 'The first booking flow I built' }],
    alat: ['Flutter', 'Dart', 'Firebase', 'Midtrans'], // alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    // ↓ tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    tautan: [['video', 'https://github.com/mchndrad/bouquet-flower-app']],
    gambar: [ // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
      ['fl-2', { id: 'Layar perkenalan aplikasi', en: 'App introduction screen' }], // gambar 1: nama berkas lalu keterangannya
      ['fl-1', { id: 'Ilustrasi pembuka', en: 'Opening illustration' }], // gambar 2: nama berkas lalu keterangannya
      // ↓ gambar 3: nama berkas lalu keterangannya
      ['fl-3', { id: 'Ilustrasi pengantaran buket', en: 'Bouquet delivery illustration' }],
    ],                  // akhir dari: gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },                    // akhir dari: mulai proyek ke 7
  {                     // mulai proyek ke 8: [object Object]
    id: 'bike-sharing', // kode proyek ini, dipakai di alamat web. Jangan diubah sembarangan
    nama: { id: 'Analisis bike sharing', en: 'Bike sharing analysis' }, // nama proyek di menu dan daftar
    // ↓ judul besar. Kata di antara * jadi huruf miring, | berarti pindah baris
    judul: { id: '*Analisis*|bike sharing', en: 'Bike sharing|*analysis*' },
    tahun: '2026', // tahun yang tampil di daftar
    // ↓ keterangan pendek di daftar, id = Indonesia, en = Inggris
    pendek: { id: 'Kapan orang paling banyak menyewa sepeda', en: 'When people rent bikes the most' },
    peran: { id: 'Analis data', en: 'Data analyst' },    // peran saya, id = Indonesia, en = Inggris
    waktu: { id: 'November 2026', en: 'November 2026' }, // waktunya, id = Indonesia, en = Inggris
    untuk: {                                             // dibuat untuk siapa, id = Indonesia, en = Inggris
      id: 'Proyek akhir kelas Analisis Data dengan Python, Dicoding', // dibuat untuk siapa, versi Indonesia
      en: 'Final project of the Data Analysis with Python class, Dicoding' // dibuat untuk siapa, versi Inggris
    },                                                   // akhir dari: dibuat untuk siapa, id = Indonesia, en = Inggris
    info: [                                              // fakta singkat di tab Cerita: nama fakta lalu isinya
      // ↓ fakta 1: nama lalu isinya
      [{ id: 'Data', en: 'Data' }, { id: 'Capital Bikeshare, Washington D.C.', en: 'Capital Bikeshare, Washington D.C.' }],
      // ↓ fakta 2: nama lalu isinya
      [{ id: 'Rentang', en: 'Period' }, { id: 'Tahun 2011 dan 2012, harian dan per jam', en: '2011 and 2012, daily and hourly' }],
    ],        // akhir dari: fakta singkat di tab Cerita
    cerita: { // isi tab Cerita: judul kecil lalu paragrafnya
      id: [   // versi Indonesia
        // ↓ paragraf 1 tab Cerita, versi Indonesia
        ['Masalahnya', 'Kapan orang paling banyak menyewa sepeda, dan apa pengaruh cuacanya? Jawabannya menentukan berapa sepeda yang harus siap di jalan.'],
        // ↓ paragraf 2 tab Cerita, versi Indonesia
        ['Yang saya buat', 'Saya membedah data Capital Bikeshare di Washington D.C., lalu menaruh jawabannya di dashboard yang bisa dicoba siapa saja.'],
        // ↓ paragraf 3 tab Cerita, versi Indonesia
        ['Dua pertanyaannya', 'Musim dan cuaca mana yang paling ramai? Jam berapa puncaknya di hari kerja dan hari libur, dan siapa yang menyewa?'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        // ↓ paragraf 1 tab Cerita, versi Inggris
        ['The problem', 'When do people rent bikes the most, and how much does the weather matter? The answer decides how many bikes should be out there.'],
        // ↓ paragraf 2 tab Cerita, versi Inggris
        ['What I built', 'I took apart the Capital Bikeshare data from Washington D.C., then put the answers in a dashboard anyone can try.'],
        // ↓ paragraf 3 tab Cerita, versi Inggris
        ['The two questions', 'Which season and weather are the busiest? What are the peak hours on workdays and holidays, and who is renting?'],
      ],       // akhir dari: versi Inggris
    },         // akhir dari: isi tab Cerita
    langkah: { // isi tab Tugas saya: judul singkat lalu penjelasannya
      id: [    // versi Indonesia
        ['Merumuskan pertanyaan', 'Menentukan dua pertanyaan bisnis tentang cuaca dan jam sibuk.'], // tugas 1, versi Indonesia
        ['Memeriksa data', 'Mengecek dan membersihkan data harian dan data per jam.'], // tugas 2, versi Indonesia
        // ↓ tugas 3, versi Indonesia
        ['Membandingkan musim', 'Menghitung rata rata peminjaman untuk tiap musim dan kondisi cuaca.'],
        // ↓ tugas 4, versi Indonesia
        ['Membandingkan hari', 'Melihat beda pola hari kerja dan hari libur, juga pengguna biasa dan pelanggan terdaftar.'],
        ['Menggambar temuannya', 'Membuat grafik interaktif dengan Plotly.'], // tugas 5, versi Indonesia
        // ↓ tugas 6, versi Indonesia
        ['Membagikan hasilnya', 'Menaruh dashboard Streamlit di internet supaya bisa dibuka siapa saja.'],
      ],    // akhir dari: versi Indonesia
      en: [ // versi Inggris
        ['Framing the questions', 'Defined two business questions about weather and rush hours.'], // tugas 1, versi Inggris
        ['Checking the data', 'Inspected and cleaned the daily and hourly data.'], // tugas 2, versi Inggris
        // ↓ tugas 3, versi Inggris
        ['Comparing seasons', 'Worked out the average rentals for each season and weather condition.'],
        // ↓ tugas 4, versi Inggris
        ['Comparing days', 'Looked at workdays against holidays, and casual users against registered members.'],
        ['Drawing the findings', 'Made interactive charts with Plotly.'], // tugas 5, versi Inggris
        ['Sharing the result', 'Put the Streamlit dashboard online so anyone can open it.'], // tugas 6, versi Inggris
      ],     // akhir dari: versi Inggris
    },       // akhir dari: isi tab Tugas saya
    angka: [ // angka besar di tab Hasil: angkanya lalu keterangannya
      ['5.644', { id: 'sepeda per hari di musim gugur', en: 'bikes a day in the fall' }], // angka 1 dan keterangannya
      // ↓ angka 2 dan keterangannya
      ['08.00', { id: 'dan 17.00, jam tersibuk di hari kerja', en: 'and 17:00, the busiest workday hours' }],
      ['64,9%', { id: 'kenaikan sewa tahun 2012', en: 'more rentals in 2012' }], // angka 3 dan keterangannya
    ],        // akhir dari: angka besar di tab Hasil
    temuan: { // bagian "Yang saya temukan" di tab Hasil
      // ↓ daftarnya, versi Indonesia
      id: ['Hari cerah rata rata mencatat 4.877 peminjaman. Waktu hujan atau salju ringan, tinggal 1.803.', 'Musim semi paling sepi, rata rata 2.604 sepeda sehari.'],
      // ↓ daftarnya, versi Inggris
      en: ['Clear days average 4,877 rentals. With light rain or snow, that falls to 1,803.', 'Spring is the quietest season, at 2,604 bikes a day on average.'],
    },         // akhir dari: bagian "Yang saya temukan" di tab Hasil
    catatan: { // bagian "Yang saya pelajari" di tab Hasil
      // ↓ isinya, versi Indonesia
      id: 'Hari kerja punya dua puncak, waktu berangkat dan pulang. Hari libur cuma punya satu, di siang hari.',
      // ↓ isinya, versi Inggris
      en: 'Workdays have two peaks, going to and coming back from work. Holidays only have one, around midday.',
    }, // akhir dari: bagian "Yang saya pelajari" di tab Hasil
    // ↓ bagian "Nyambung ke": kode tujuan lalu kalimatnya
    sambung: ['transportpredict', { id: 'Cerita transportasi dari Bekasi', en: 'A transport story from Bekasi' }],
    // ↓ alat yang dipakai, tampil di tab Tugas saya. Tambah atau hapus di sini
    alat: ['Python', 'pandas', 'Plotly', 'Streamlit', 'Jupyter'],
    // ↓ tombol tautan di tab Hasil: jenis ('kode', 'coba', atau 'video') lalu alamatnya
    tautan: [['coba', 'https://bikesharing-chan.streamlit.app'], ['kode', 'https://github.com/mchndrad/submission-AnalisisData_dicoding']],
    gambar: [], // gambar di tombol "Lihat tampilannya", berkasnya di public/gambar
  },            // akhir dari: mulai proyek ke 8
]               // akhir dari: daftar proyek

export const TAUTAN = {                               // tulisan tombol tautan di tab Hasil
  kode: { id: 'Lihat kodenya', en: 'View the code' }, // tombol ke kode di GitHub
  coba: { id: 'Coba dashboardnya', en: 'Try the dashboard' }, // tombol ke dashboard yang bisa dicoba
  video: { id: 'Lihat kode dan videonya', en: 'View code and video' }, // tombol ke kode yang ada videonya
}                                                     // akhir dari: tulisan tombol tautan di tab Hasil
