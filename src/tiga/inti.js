// BERKAS INI: alat dasar 3D: rumus gerakan, pemuat foto dan huruf

import * as THREE from 'three'            // perpustakaan 3D Three.js
import fotoUrl from '../aset/foto.webp'   // foto saya tanpa latar. Ganti berkas aset/foto.webp kalau mau ganti foto
import dalamUrl from '../aset/dalam.webp' // peta kedalaman foto, supaya fotonya bisa timbul
import LOGO from '../aset/logo.json'      // bentuk semua logo
export { THREE }                          // bagikan Three.js ke berkas lain
// semua logo: { nama: { vb:[x,y,w,h], d:[...] } }
export const JALUR={ // bentuk logo yang siap digambar
  // ↓ logo biasa: ukuran kanvasnya 24 kali 24
  ...Object.fromEntries(Object.entries(LOGO.logo).map(([k,d])=>[k,{vb:[0,0,24,24],d:[d]}])),
  linkedin:{vb:LOGO.linkedin.vb.split(/[ ,]+/).map(Number),d:LOGO.linkedin.d} // logo LinkedIn punya ukuran sendiri
} // akhir dari: bentuk logo yang siap digambar
// huruf yang sedang dipakai, diatur dari src/huruf.js
export let HURUF='sans-serif',                            // font teks bacaan yang sedang dipakai di dunia 3D
  JUDUL='sans-serif',                                     // font judul besar
  MIRING='serif',                                         // font miring
  HURUF_ID='',                                            // nama pendek font
  GLIF=null,                                              // bentuk huruf 3D
  UKURAN=1,                                               // ukuran huruf dibanding normal
  GAYA={}                                                 // warna dan ketebalan huruf 3D
export const aturHuruf=h=>{                               // dipanggil huruf.js saat font dipasang
  JUDUL=h.timbul;                                         // catat font judul besar
  MIRING=h.miring;                                        // catat font miring
  HURUF=h.teks;                                           // catat font bacaan
  HURUF_ID=h.id;                                          // catat nama pendeknya
  GLIF=h.glif;                                            // catat bentuk huruf 3D
  UKURAN=h.ukuran;                                        // catat ukurannya
  GAYA=h.gaya||{}                                         // catat gayanya
}                                                         // akhir dari: dipanggil huruf
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)) // menahan angka supaya tetap di antara a dan b
export const lerp=(a,b,t)=>a+(b-a)*t                      // nilai di antara a dan b, t = 0 sampai 1
export const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)} // naik halus dari 0 ke 1 saat x bergerak dari a ke b
export const eo=x=>1-Math.pow(1-clamp(x),3)               // gerakan cepat di awal, pelan di akhir
export const eo5=x=>1-Math.pow(1-clamp(x),5)              // sama seperti eo, tapi lebih tajam
export const eio=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2} // gerakan pelan di awal dan akhir, cepat di tengah
export const eback=x=>{                                   // gerakan yang kelewatan sedikit lalu kembali
  x=clamp(x);                                             // tahan di antara 0 dan 1
  const c=1.4;                                            // 1,4 = seberapa jauh kelewatannya
  return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)        // rumus gerakannya
}                                                         // akhir dari: gerakan yang kelewatan sedikit lalu kembali
export function acak(s){                                  // pembuat angka acak yang hasilnya selalu sama untuk benih yang sama
  return()=>{                                             // setiap dipanggil memberi angka baru antara 0 dan 1
    s|=0;                                                 // jadikan bilangan bulat
    s=s+0x6D2B79F5|0;                                     // maju ke angka berikutnya
    let t=Math.imul(s^s>>>15,1|s);                        // acak tahap pertama
    t=t+Math.imul(t^t>>>7,61|t)^t;                        // acak tahap kedua
    return((t^t>>>14)>>>0)/4294967296                     // ubah jadi angka 0 sampai 1
  }                                                       // akhir dari: setiap dipanggil memberi angka baru antara 0 dan 1
}                                                         // akhir dari: pembuat angka acak yang hasilnya selalu sama untuk benih
export const jeda=ms=>new Promise(r=>setTimeout(r,ms))    // menunggu sekian milidetik
// ↓ mencoba satu unduhan sampai tiga kali, jaraknya 0,8 detik. ambil = fungsi pengunduhnya
export const cobaLagi=(ambil,sisa=2)=>ambil().catch(e=>{if(!sisa)throw e;return jeda(800).then(()=>cobaLagi(ambil,sisa-1))})
// ↓ menunggu font paling lama 6 detik. Kalau gagal atau kelamaan, web tetap jalan dengan huruf cadangan
export const sabar=(janji,ms=6000)=>Promise.race([janji.catch(()=>{}),jeda(ms)])
// ↓ memuat satu gambar dari alamatnya, dicoba lagi kalau gagal
export const muatGambar=u=>cobaLagi(()=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u}))
let _aset                                                 // simpanan gambar supaya tidak dimuat dua kali
export function aset(){                                   // memuat foto dan peta kedalamannya
  return _aset??=(async()=>{                              // kalau sudah pernah, pakai yang tersimpan
    const [f,d]=await Promise.all([muatGambar(fotoUrl),muatGambar(dalamUrl)]) // muat keduanya bersamaan
    return {foto:f,dalam:d}                               // foto dan peta kedalamannya
  })()                                                    // langsung dijalankan
}                                                         // akhir dari: memuat foto dan peta kedalamannya
export function gambarIkon(x,jalur,cx,cy,u,warna){        // menggambar logo di kanvas: posisi tengah, ukuran, dan warna
  const [a,b,w,h]=jalur.vb,s=u/Math.max(w,h);             // ukuran asli logo dan perbesarannya
  x.save();                                               // simpan keadaan kuas
  x.translate(cx-w*s/2,cy-h*s/2);                         // pindah ke titik kiri atas logo
  x.scale(s,s);                                           // sesuaikan besarnya
  x.translate(-a,-b);                                     // sesuaikan titik awalnya
  x.fillStyle=warna;                                      // warna logo
  for(const d of jalur.d) x.fill(new Path2D(d));          // gambar semua bagian logo
  x.restore()                                             // kembalikan keadaan kuas
}                                                         // akhir dari: menggambar logo di kanvas
export function kanvas(w,h){                              // membuat kanvas kosong selebar w dan setinggi h
  const c=document.createElement('canvas');               // kanvasnya
  c.width=w;                                              // lebar kanvas
  c.height=h;                                             // tinggi kanvas
  return [c,c.getContext('2d',{willReadFrequently:true})] // kembalikan kanvas dan kuasnya
}                                                         // akhir dari: membuat kanvas kosong selebar w dan setinggi h
export function tekstur(c,warna=true){                    // menjadikan kanvas sebagai gambar yang bisa ditempel di benda 3D
  const t=new THREE.CanvasTexture(c);                     // buat dari kanvas
  if(warna)t.colorSpace=THREE.SRGBColorSpace;             // supaya warnanya sama seperti di layar biasa
  t.anisotropy=8;                                         // tetap tajam saat dilihat miring
  return t                                                // kembalikan hasilnya
}                                                         // akhir dari: menjadikan kanvas sebagai gambar yang bisa ditempel di benda
export function pasFont(x,teks,fam,berat,maks,mulai){     // mencari ukuran huruf terbesar yang masih muat
  let u=mulai;                                            // mulai dari ukuran ini
  // ↓ kecilkan 4 piksel demi 4 piksel sampai muat
  do{x.font=`${berat} ${u}px ${fam}`;u-=4}while(x.measureText(teks).width>maks&&u>10);
  return u+4 // ukuran yang pas
}            // akhir dari: mencari ukuran huruf terbesar yang masih muat
export const FOV=35, TINGGI=10, JARAK=TINGGI/2/Math.tan(FOV/2*Math.PI/180) // sudut kamera, tinggi pandangan, dan jarak kamera

export function buang(o){                                 // membuang benda 3D dari memori
  o.traverse?.(m=>{                                       // periksa semua bagiannya
    m.geometry?.dispose();                                // buang bentuknya
    const l=Array.isArray(m.material)?m.material:[m.material]; // kumpulkan semua bahannya
    l.forEach(x=>{                                        // untuk tiap bahan
      if(!x)return;                                       // lewati kalau kosong
      for(const k in x)if(x[k]?.isTexture)x[k].dispose(); // buang gambar yang menempel
      // ↓ buang gambar di bahan khusus
      for(const k in x.uniforms||{})if(x.uniforms[k].value?.isTexture)x.uniforms[k].value.dispose();
      x.dispose() // buang bahannya
    })            // akhir dari: untuk tiap bahan
  })              // akhir dari: periksa semua bagiannya
}                 // akhir dari: membuang benda 3D dari memori
// gambar sederhana untuk empat proyek lain
// ↓ menggambar lambang 4 proyek: 0 biaya, 1 chat, 2 bunga, 3 batik
export function gambarProyek(x,i,cx,cy,u,fg,bg,font='sans-serif'){
  x.save();                                             // simpan keadaan kuas
  x.translate(cx,cy);                                   // pindah ke titik tengah lambang
  x.fillStyle=fg;                                       // warna isi
  x.strokeStyle=fg;                                     // warna garis
  x.lineJoin=x.lineCap='round';                         // ujung garis membulat
  const r=u/2                                           // setengah dari ukuran lambang
  if(i===0){                                            // lambang 0: koin Rp
    x.beginPath();                                      // mulai bentuk baru
    x.arc(0,0,r*.92,0,7);                               // lingkaran koin
    x.fill();                                           // isi warnanya
    x.fillStyle=bg;                                     // warna tulisan
    x.textAlign='center';                               // tulisan rata tengah
    x.textBaseline='middle';                            // tulisan di tengah tinggi
    x.font=`800 ${u*.5}px ${font}`;                     // tebal dan ukuran huruf
    x.fillText('Rp',0,u*.03)                            // tulis Rp
  }                                                     // akhir dari: lambang 0
    else if(i===1){                                     // lambang 1: gelembung chat tersenyum
      x.beginPath();                                    // mulai bentuk baru
      x.roundRect(-r*.95,-r*.85,u*.95,u*.72,r*.3);      // badan gelembung
      x.fill();                                         // isi warnanya
      x.beginPath();                                    // mulai ekor gelembung
      x.moveTo(-r*.5,r*.4);                             // titik pertama ekor
      x.lineTo(-r*.55,r*.98);                           // ujung ekor
      x.lineTo(r*.1,r*.5);                              // kembali ke badan
      x.fill();                                         // isi warnanya
      x.fillStyle=x.strokeStyle=bg;                     // warna wajah
      x.beginPath();                                    // mulai bentuk mata
      x.arc(-r*.32,-r*.3,r*.11,0,7);                    // mata kiri
      x.arc(r*.32,-r*.3,r*.11,0,7);                     // mata kanan
      x.fill();                                         // isi warnanya
      x.lineWidth=r*.13;                                // tebal garis senyum
      x.beginPath();                                    // mulai garis senyum
      x.arc(0,-r*.16,r*.36,.35,2.8);                    // lengkung senyum
      x.stroke()                                        // gambar garisnya
    }                                                   // akhir dari: lambang 1
      else if(i===2){                                   // lambang 2: bunga
        for(let k=0;k<8;k++){                           // 8 kelopak
          const a=k/8*6.283;                            // arah kelopak ini
          x.beginPath();                                // mulai bentuk baru
          x.ellipse(Math.cos(a)*r*.58,Math.sin(a)*r*.58,r*.38,r*.21,a,0,7); // satu kelopak lonjong
          x.fill()                                      // isi warnanya
        }                                               // akhir dari: 8 kelopak
        x.fillStyle=bg;                                 // warna tengah bunga
        x.beginPath();                                  // mulai bentuk baru
        x.arc(0,0,r*.27,0,7);                           // lingkaran tengah
        x.fill()                                        // isi warnanya
      }                                                 // akhir dari: lambang 2
        else {                                          // lambang 3: motif batik kawung
          x.beginPath();                                // mulai bentuk baru
          x.roundRect(-r*.92,-r*.92,u*.92,u*.92,r*.16); // kotak kain
          x.fill();                                     // isi warnanya
          x.fillStyle=bg;                               // warna motif
          for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]])for(const s of[-1,1]){} // baris ini tidak menggambar apa apa
          // ↓ empat bentuk lonjong khas kawung
          for(const [a,b,q] of[[-.42,-.42,.785],[.42,-.42,-.785],[-.42,.42,-.785],[.42,.42,.785]]){x.beginPath();x.ellipse(a*r,b*r,r*.42,r*.2,q,0,7);x.fill()}
          x.beginPath();        // mulai bentuk baru
          x.arc(0,0,r*.09,0,7); // titik di tengah
          x.fill()              // isi warnanya
  }                             // akhir dari: lambang 0
  x.restore()                   // kembalikan keadaan kuas
}                               // akhir dari: menggambar lambang 4 proyek
