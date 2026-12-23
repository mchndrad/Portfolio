// BERKAS INI: semua tulisan di jendela "Ringkasan cepat" yang dibuka dari landing page
// Isinya untuk HR yang waktunya sedikit, jadi usahakan tetap pendek
// Fakta kuliah dan pengalaman diambil otomatis dari beranda.js dan pengalaman.js, jadi cukup diubah di sana

export const RINGKASAN = { // semua tulisan di jendela ringkasan
  nama: { id: 'Ringkasan cepat', en: 'Quick summary' }, // tulisan tombol di landing page
  siapa: { // kalimat pertama di jendela
    // ↓ versi Indonesia
    id: 'Mahasiswa Informatika yang membuat model data dan aplikasi AI, dari mengumpulkan datanya sampai jadi aplikasi yang bisa dicoba orang.',
    // ↓ versi Inggris
    en: 'An Informatics student who builds data models and AI apps, from collecting the data to an app people can try.'
  }, // akhir dari: kalimat pertama di jendela
  // ↓ fakta lokasi: nama fakta lalu isinya
  lokasi: [{ id: 'Lokasi', en: 'Location' }, { id: 'Bekasi, Jawa Barat', en: 'Bekasi, West Java, Indonesia' }],
  judulAlat: { id: 'Alat utama', en: 'Main tools' }, // judul kecil di atas daftar alat
  alat: 'Python, SQL, pandas, scikit-learn, XGBoost, SHAP, Streamlit, Gemini API, RAG, NLP', // daftar alatnya, pisahkan dengan koma
  judulProyek: { id: 'Tiga proyek pilihan', en: 'Three selected projects' }, // judul kecil di atas daftar proyek
  proyek: [ // proyek yang ditampilkan: kode proyek lalu kalimatnya. Kodenya sama dengan id di proyek.js
    ['transportpredict', { // proyek 1: kode proyeknya
      id: 'Menebak ongkos transportasi dari survei 765 mahasiswa. R² 0,655 di data uji, dan aplikasinya bisa dicoba.', // versi Indonesia
      en: 'Predicts transport costs from a survey of 765 students. R² of 0.655 on test data, with a live app to try.' // versi Inggris
    }], // akhir dari: proyek 1
    ['employerscan', { // proyek 2: kode proyeknya
      id: 'Skor risiko kepatuhan iuran JKN. Saya memimpin timnya sampai lolos seleksi Healthkathon, 145 dari 373 proposal.', // versi Indonesia
      en: 'Health insurance compliance risk scores. I led the team through the Healthkathon selection, 145 of 373 proposals.' // versi Inggris
    }], // akhir dari: proyek 2
    ['mbah-ai', { // proyek 3: kode proyeknya
      id: 'Chatbot konsultan bisnis untuk UMKM. Jawabannya bersandar pada 396 potongan pengetahuan.', // versi Indonesia
      en: 'A business advisor chatbot for small businesses, with answers that rest on 396 knowledge chunks.' // versi Inggris
    }], // akhir dari: proyek 3
  ], // akhir dari: proyek yang ditampilkan
  judulKerja: { id: 'Pengalaman di bidang data', en: 'Experience in data' }, // judul kecil di atas daftar pengalaman
  kerja: ['asah', 'idx-partners'], // pengalaman yang ditampilkan. Kodenya sama dengan id di pengalaman.js
} // akhir dari: semua tulisan di jendela ringkasan
