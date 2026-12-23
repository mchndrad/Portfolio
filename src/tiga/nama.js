// BERKAS INI: nama besar di landing page diantar kereta waktu web dibuka
// Namanya tulisan biasa (bukan benda 3D), bentuk dan warnanya ada di gaya.css bagian NAMA BESAR.
// Di sini hanya gerakannya: tiap huruf terbang dari atap kereta ke tempatnya waktu kereta lewat di bawahnya.
import {THREE} from './inti.js'         // alat dasar 3D

const LAMA=950                          // lama satu huruf terbang, dalam milidetik
let pernah=false                        // benar kalau namanya sudah pernah diantar, jadi tidak perlu menunggu kereta lagi
export class NamaDiantar{               // pengantar huruf nama
  constructor(D,S){                     // dijalankan saat halaman dimuat
    this.D=D;                           // dunia 3D
    this.S=S;                           // catatan keadaan, isinya antara lain letak kereta
    this.l=[];                          // huruf yang masih menunggu kereta
    this.k=new THREE.Vector3()          // penampung letak kepala kereta
  }                                     // akhir dari: dijalankan saat halaman dimuat
  siap(ruang){                          // menyembunyikan semua huruf sebelum kereta datang
    this.l=[...ruang.querySelectorAll('h1 .timbul .hrf')].map((e,i)=>{ // untuk tiap huruf nama
      e.style.transition='none';        // matikan gerakan biasa dulu
      e.style.visibility='hidden';      // sembunyikan
      const r=e.getBoundingClientRect(); // letak hurufnya di layar
      return {e,x:r.left+r.width/2,putar:i%2?16:-16} // catat hurufnya, letak kanan kirinya, dan arah miringnya
    })                                  // akhir dari: untuk tiap huruf nama
  }                                     // akhir dari: menyembunyikan semua huruf sebelum kereta datang
  lepas(h){                             // menampilkan lagi satu huruf
    h.e.style.visibility='';            // tidak sembunyi lagi
    h.e.style.transition=''             // gerakan biasa menyala lagi
  }                                     // akhir dari: menampilkan lagi satu huruf
  terbang(h,x,y){                       // menerbangkan satu huruf dari titik x dan y di atap kereta
    this.lepas(h);                      // tampilkan hurufnya
    const r=h.e.getBoundingClientRect(), // tempat akhir hurufnya
      dx=x-r.left-r.width/2,            // jarak kanan kiri dari kereta ke tempatnya
      dy=y-r.top-r.height/2             // jarak atas bawah dari kereta ke tempatnya
    h.e.animate([                       // urutan gerakannya
      // ↓ mulai kecil dan miring di atap kereta
      {transform:`translate(${dx}px,${dy}px) rotate(${h.putar}deg) scale(.2)`,opacity:0,easing:'cubic-bezier(.2,.85,.3,1)'},
      {opacity:1,offset:.12},           // cepat terlihat
      // ↓ lewat sedikit di atas tempatnya
      {transform:`translate(0,${-r.height*.06}px) rotate(0deg) scale(1)`,offset:.74,easing:'ease-in-out'},
      {transform:'none',opacity:1}      // turun pelan dan berhenti di tempatnya
    ],{duration:LAMA})                  // lamanya
  }                                     // akhir dari: menerbangkan satu huruf dari titik x dan y di atap kereta
  langkah(tenang){                      // dijalankan tiap bingkai gambar
    const S=this.S                      // keadaan sekarang
    if(!this.D.permukaan)return;        // halaman lain tidak punya nama besar
    if(!this.ruang?.isConnected)this.ruang=document.querySelector('.ruang.pembuka'); // ruang landing page
    const st=this.ruang?.dataset.ada    // keadaan teksnya: belum, ada, atau lewat
    if(st!==this.ada){                  // hanya kalau keadaannya berubah
      this.ada=st;                      // catat
      this.l.forEach(h=>this.lepas(h)); // huruf yang masih menunggu ditampilkan saja
      this.l=[];                        // kosongkan antrean
      const bisa=!tenang&&!pernah&&S.datang<1; // benar kalau web baru dibuka dan namanya belum pernah diantar
      // ↓ beri tahu gaya.css sebelum tulisannya muncul: jabatan dan isi menunggu nama selesai
      this.ruang?.toggleAttribute('data-antar',bisa&&st!=='lewat');
      if(st==='ada'&&bisa){pernah=true;this.siap(this.ruang)} // tunggu kereta, cukup sekali
    }                                   // akhir dari: hanya kalau keadaannya berubah
    if(!this.l.length||!S.kepala)return; // tidak ada yang menunggu
    this.k.copy(S.kepala).project(this.D.cam); // letak kepala kereta seperti yang terlihat di layar
    const x=(this.k.x+1)/2*S.w,y=(1-this.k.y)/2*S.h // ubah jadi piksel
    this.l=this.l.filter(h=>{           // periksa tiap huruf yang menunggu
      if(x<h.x&&S.datang<3)return true; // kereta belum sampai di bawahnya, tunggu lagi
      if(x<h.x)this.lepas(h)            // sudah 3 detik tapi kereta belum lewat, tampilkan saja
      else this.terbang(h,x,y);         // kereta lewat, terbangkan
      return false                      // keluar dari antrean
    })                                  // akhir dari: periksa tiap huruf yang menunggu
  }                                     // akhir dari: dijalankan tiap bingkai gambar
}                                       // akhir dari: pengantar huruf nama
