// BERKAS INI: daftar ruang 3D tiap halaman. Urutannya harus sama dengan urutan di src/isi

import * as b from './beranda.js'    // semua ruang 3D halaman Beranda
import * as p from './proyek.js'     // semua ruang 3D halaman Proyek
import * as x from './pengalaman.js' // semua ruang 3D halaman Pengalaman
import {harta} from './kontak.js'    // ruang 3D halaman Kontak
// urutan ruang harus sama dengan urutan bagian di halaman
export const DUNIA={             // isi dunia 3D untuk tiap halaman
  beranda:{                      // halaman Beranda
    permukaan:true,              // punya langit di atasnya
    tanah:['#4f7678','#365a62'], // warna tanah atas dan bawah
    ruang:[b.permukaan,b.tentang,b.perjalanan,b.cara,b.keahlian,b.pilihan,b.belajar,b.lantai] // urutan ruang dari atas ke bawah
  },                             // akhir dari: halaman Beranda
  // ↓ halaman Proyek: mulai dari kedalaman 90 meter, warna tanah, dan urutan ruang
  proyek:{dasarM:90,tanah:['#48696f','#2f4f58'],ruang:[p.stasiun,p.mbahAI,p.scan,p.batik,p.transport,p.kredit,p.sentimen,p.florist,p.bike]},
  // ↓ halaman Pengalaman: mulai dari 220 meter, warna tanah, dan urutan ruang
  pengalaman:{dasarM:220,tanah:['#7a6058','#4b3f45'],ruang:[x.lapisan,x.asah,x.idx,x.himti,x.tps,x.minotour]},
  // ↓ halaman Kontak: kedalaman 312 meter, warna tanah, dan satu ruang
  kontak:{dasarM:312,tanah:['#2f4c57','#243c48'],ruang:[harta]},
} // akhir dari: isi dunia 3D untuk tiap halaman
