// BERKAS INI: adegan 3D tiap ruang di halaman Beranda
// Adegan untuk landing page
import {THREE,clamp,lerp,ss,eo,eio,eback,HURUF,JUDUL} from '../inti.js' // alat dasar 3D dan rumus gerakan
// ↓ alat pembuat benda, seperti mobil, laptop, dan tokoh
import {Cetak,fotoRelief,mobil,gerbong,pohon,label,teks,logo,chandra,tokoh,laptop,monitor,bingkai,papan,konveyor,mbah,kedip,perisai,ponsel,layar,palem} from '../alat.js'
import {SX,SW} from '../dunia.js'            // letak dan lebar lorong lift
import {BERANDA} from '../../isi/beranda.js' // teks Beranda, dipakai untuk papan nama di ruang 3D
import {HALAMAN} from '../../isi/umum.js'    // daftar halaman, dipakai untuk tombol lift
export const O='#c0755f',                    // warna tema: merah bata. Dipakai di semua ruang
  Y='#d9b87c',                               // warna tema: kuning emas
  C='#f5efdf',                               // warna tema: krem
  H='#2b4a50',                               // warna tema: hijau kebiruan tua
  B='#5f8f92',                               // warna tema: biru kehijauan
  G2='#93b0a8',                              // warna tema: hijau lembut
  K='#94695a',                               // warna tema: cokelat kayu
  U='#8a7391',                               // warna tema: ungu lembut
  M='#d9a9a0'                                // warna tema: merah muda lembut
// ↓ 0 sebelum tab k dibuka, jadi 1 setelah sampai
const sudah=(f,k,l=.7)=>ss(k-l,k-.08,f)      // 0 sebelum babak k, 1 setelah sampai

// 0. permukaan tambang
export const permukaan={                   // ruang 0: permukaan tambang dengan nama besar
  polos:true,                              // tanpa dinding dan tiang
  terang:0,                                // tanpa lampu ruang
  buat({g,c,n,mat,R,A,teg,S}){             // membangun isi ruang ini
    const lb=teg?16:46, px=teg?0:2.6       // lebar pemandangan
    c.kotak(60,.3,9,'#a3b9a0',0,-.15,-4.6) // rumput: balok hijau: lebar 60, tinggi 0,3, tebal 9. Letak: turun 0,15, mundur 4,6
      // ↓ jalan raya: balok abu abu gelap: lebar 60, tinggi 0,05, tebal 1. Letak: naik 0,01, mundur 0,74
      .kotak(60,.05,1.0,'#47525a',0,.01,-.74)
      // ↓ dasar rel: balok cokelat: lebar 60, tinggi 0,06, tebal 0,95. Letak: naik 0,015, mundur 1,95
      .kotak(60,.06,.95,'#93846c',0,.015,-1.95)
    // ↓ garis putih di jalan: balok krem: lebar 0,36, tinggi 0,055, tebal 0,045. Letak: kanan kiri x, naik 0,015, mundur 0,74
    for(let x=-lb/2;x<lb/2;x+=.8)c.kotak(.36,.055,.045,'#f5efdf',x,.015,-.74);
    // ↓ bantalan kayu rel, berulang ke samping: balok cokelat: lebar 0,09, tinggi 0,07, tebal 0,7. Letak: kanan kiri x, naik 0,05, mundur 1,95
    for(let x=-lb/2;x<lb/2;x+=.3)c.kotak(.09,.07,.7,'#6b5142',x,.05,-1.95);
    // ↓ dua batang rel: balok abu abu terang: lebar 60, tinggi 0,05, tebal 0,05. Letak: naik 0,11, depan belakang z
    for(const z of[-1.75,-2.15])c.kotak(60,.05,.05,'#d5dcdb',0,.11,z)
    // gedung jauh di dua lapis
    const gd=['#f2ede0','#d8c8a4','#c08a76','#9bb5ad','#efe9da','#cfc3a8'] // enam pilihan warna gedung
    for(let l=0;l<2;l++)for(let i=0,k=teg?13:26;i<k;i++){ // dua lapis gedung, jauh dan dekat
      const x=(i/(k-1)-.5)*(teg?14:36)+(R()-.5)*.4+(teg?0:5); // letak gedung, sedikit acak
      if(!teg&&x<-3.2)continue;                           // di laptop jangan ada gedung di belakang teks
      // ↓ tinggi, lebar, jarak, dan warna gedung
      const h=(l?.7:1.5)+R()*(l?1.7:2.6),w=.55+R()*.6,z=l?-6.2-R():-8.6-R(),w1=l?gd[(i*7+l)%6]:'#b9ccc5';
      // ↓ badan gedung: balok sesuai pilihan: lebar w, tinggi h, tebal 0,7. Letak: kanan kiri x, tinggi h/2, depan belakang z
      c.kotak(w,h,.7,w1,x,h/2,z);
      if(!l)continue; // gedung lapis jauh tidak perlu jendela
      // ↓ jendela, sebagian menyala kuning
      for(let a=0;a<Math.floor(h/.32)-1;a++)for(let b=0;b<3;b++)if(R()>.2)c.kotak(w*.16,.13,.02,R()>.6?'#e0bf83':'#48707a',x+(b-1)*w*.28,.28+a*.32,z+.36);
      // ↓ antena atau kotak di atap
      if(R()>.55)c.kotak(.05,.42,.05,'#48707a',x,h+.2,z); else if(R()>.5)c.bulat(w*.5,.18,.4,.04,'#d5dcdb',x,h+.09,z)
    }                                              // akhir dari: dua lapis gedung, jauh dan dekat
    for(let i=0,k=teg?8:17;i<k;i++){               // deretan pohon, 8 di HP dan 17 di laptop
      const x=(i/(k-1)-.5)*(teg?8:24)+(R()-.5)*.6+(teg?0:4.6); // letak pohon, sedikit acak
      if(!teg&&x<-3.4)continue;                    // di laptop jangan ada pohon di belakang teks
      pohon(c,x,0,-3.4-R()*1.6,.8+R()*.5,i%3?'#86a289':'#9fb898') // satu pohon dengan besar acak
    }                                              // akhir dari: deretan pohon, 8 di HP dan 17 di laptop
    for(const x of teg?[-2.5,1.6]:[-2.6,1.4,6.8]){ // lampu jalan
      // ↓ tiang dan lengannya: 2 potongan: tabung biru kehijauan tua, balok biru kehijauan tua
      c.sil(.025,1.05,H,x,.52,-1.33,0,0,.03,8).kotak(.3,.04,.05,H,x+.13,1.05,-1.33);
      // ↓ bola lampunya: bola krem: jari jari 0,06. Letak: kanan kiri x+.26, naik 1, mundur 1,33
      n.bola(.06,'#fff0c0',x+.26,1.0,-1.33)
    } // akhir dari: lampu jalan
    // menara lift
    // ↓ empat kaki menara yang miring: balok merah bata: lebar 0,08, tinggi 2,1, tebal 0,08. Letak: kanan kiri SX+a*.36, naik 1,03, depan belakang z
    for(const a of[-1,1])for(const z of[-1.0,-.3])c.kotak(.08,2.1,.08,O,SX+a*.36,1.03,z,0,0,a*.13);
    // ↓ palang menara: 2 potongan: balok merah bata, balok merah bata
    for(const y of[.5,1.1,1.65])c.kotak(.76,.055,.055,O,SX,y,-.3).kotak(.76,.055,.055,O,SX,y,-1.0);
    // ↓ lantai atas menara: balok merah bata: lebar 0,8, tinggi 0,08, tebal 0,95. Letak: kanan kiri SX, naik 2,08, mundur 0,65
    c.kotak(.8,.08,.95,O,SX,2.08,-.65)
    // ↓ roda katrol di puncak menara: 3 potongan: cincin cokelat tua, balok cokelat muda, balok cokelat muda, lalu digabung jadi satu benda
    const roda=new Cetak().cincin(.32,.05,'#4a3830',0,0,0).kotak(.62,.055,.055,Y).kotak(.055,.62,.055,Y).jadi(mat);
    roda.position.set(SX,2.38,-.65); // letak roda: kanan kiri SX, naik 2,38, mundur 0,65
    g.add(roda)                      // pasang roda ke ruang
    // tumpukan hasil tambang dan peti
    for(let i=0;i<34;i++){        // 34 batu hasil tambang
      const a=R()*6.28,r=R()*.55; // arah dan jarak batu dari tengah tumpukan
      // ↓ makin ke tengah makin tinggi: batu sesuai pilihan: besar .09+R()*.07. Letak: kanan kiri dihitung, tinggi dihitung, depan belakang dihitung
      c.batu(.09+R()*.07,[Y,B,C,'#7f9b98'][i%4],SX-1.25+Math.cos(a)*r,.06+(.55-r)*.75*R(),-.55-Math.abs(Math.sin(a))*r*.5+.05,R()*6)
    } // akhir dari: 34 batu hasil tambang
    // foto berdiri di balik kota
    // ↓ foto saya dibuat timbul: tinggi 5,5 di HP dan 5,15 di laptop, tebal timbul 0,62
    const tf=teg?5.5:5.15,foto=fotoRelief(A,tf,.62);
    foto.position.set(teg?-.25:.15,-.04,-2.75);    // letak foto. Angka pertama kanan kiri, kedua tinggi, ketiga depan belakang
    foto.castShadow=true;                          // foto punya bayangan
    g.add(foto)                                    // pasang foto ke ruang
    const ker=new THREE.Group(), ng=5;             // kereta dengan 5 gerbong
    for(let i=0;i<ng;i++){                         // untuk tiap gerbong
      const m=gerbong(O,'#f5efdf',i==0).jadi(mat); // gerbong pertama jadi kepala kereta
      m.position.x=-i*1.2;                         // jarak antar gerbong 1,2
      ker.add(m)                                   // sambungkan ke kereta
    }                                              // akhir dari: untuk tiap gerbong
    ker.position.set(0,.12,-1.95);                 // letak ker: naik 0,12, mundur 1,95
    const kiri=teg?-6.5:-12,                       // ujung kiri rel
      kepala=new THREE.Vector3();                  // penampung letak kepala kereta
    let awal=kiri,ngebut=0                         // tempat mulai dan jarak ngebutnya, dihitung saat web dibuka
    g.add(ker)                                     // pasang ker ke ruang
    // ↓ lima kendaraan: jenis dan dua warnanya. Tambah di sini kalau mau lebih ramai
    const mb=[['mobil',Y,C],['angkot',B,C],['truk',C,O],['mobil',C,B],['bus',O,C]].map((a,i)=>{
      const m=mobil(a[1],a[2],a[0]).jadi(mat); // buat kendaraannya
      m.scale.setScalar(.84);                  // besar m: 0,84 kali ukuran asli
      g.add(m);                                // pasang m ke ruang
      return {m,x:i*(teg?2.7:5.6),v:i%2?-.85-.1*i:1.0+.12*i,z:i%2?-.98:-.5} // letak awal, kecepatan, dan jalurnya
    })                                         // akhir dari: lima kendaraan
    const aw=[...Array(teg?5:9)].map((_,i)=>{  // awan: 5 di HP, 9 di laptop
      const q=new Cetak();                     // penampung potongan awan
      // ↓ gumpalan awan: bola putih: jari jari .24+R()*.22. Letak: kanan kiri (k-2)*.3, tinggi R()*.14
      for(let k=0;k<5;k++)q.bola(.24+R()*.22,'#ffffff',(k-2)*.3,R()*.14,0,.78,9);
      const m=q.jadi(new THREE.MeshBasicMaterial({color:'#e4ebe6'}),false); // gabungkan jadi satu awan tanpa bayangan
      m.position.set((i-3)*3.3,teg?6.2+R()*4:4.6+R()*2.4,-10.5); // sebar awan di langit
      g.add(m); // pasang m ke ruang
      return m  // kembalikan bendanya
    })          // akhir dari: awan
    // helikopter kecil
    const he=new THREE.Group();      // wadah helikopter
    he.add(new Cetak()               // benda baru yang disusun dari potongan di bawah ini
      .bulat(.62,.4,.38,.16,O,0,0,0) // badan: balok bersudut bulat merah bata: lebar 0,62, tinggi 0,4, tebal 0,38
      // ↓ kaca depan: balok bersudut bulat biru kehijauan tua: lebar 0,3, tinggi 0,24, tebal 0,36. Letak: kanan 0,2, naik 0,04
      .bulat(.3,.24,.36,.08,'#33454d',.2,.04,0)
      .kotak(.7,.08,.08,O,-.58,.08,0) // ekor: balok merah bata: lebar 0,7, tinggi 0,08, tebal 0,08. Letak: kiri 0,58, naik 0,08
      // ↓ sirip ekor: balok merah bata: lebar 0,12, tinggi 0,26, tebal 0,03. Letak: kiri 0,92, naik 0,18
      .kotak(.12,.26,.03,O,-.92,.18,0)
      // ↓ kaki pendarat depan: balok biru kehijauan tua: lebar 0,62, tinggi 0,03, tebal 0,03. Letak: turun 0,28, maju 0,16
      .kotak(.62,.03,.03,H,0,-.28,.16)
      // ↓ kaki pendarat belakang: balok biru kehijauan tua: lebar 0,62, tinggi 0,03, tebal 0,03. Letak: turun 0,28, mundur 0,16
      .kotak(.62,.03,.03,H,0,-.28,-.16)
      // ↓ penyangga kaki: balok biru kehijauan tua: lebar 0,03, tinggi 0,12, tebal 0,03. Letak: kanan 0,12, turun 0,22, maju 0,14
      .kotak(.03,.12,.03,H,.12,-.22,.14)
      // ↓ penyangga kaki: balok biru kehijauan tua: lebar 0,03, tinggi 0,12, tebal 0,03. Letak: kiri 0,12, turun 0,22, maju 0,14
      .kotak(.03,.12,.03,H,-.12,-.22,.14)
      // ↓ tiang baling baling: balok biru kehijauan tua: lebar 0,03, tinggi 0,12, tebal 0,03. Letak: naik 0,25
      .kotak(.03,.12,.03,H,0,.25,0)
      .jadi(mat)); // gabungkan semua potongan jadi satu benda
    // ↓ baling baling: 2 potongan: balok biru kehijauan tua, balok biru kehijauan tua, lalu digabung jadi satu benda
    const bl=new Cetak().kotak(1.3,.02,.07,H).kotak(.07,.02,1.3,H).jadi(mat);
    bl.position.y=.32;                 // letak atas bawah bl: 0,32
    he.add(bl);                        // pasang bl ke he
    g.add(he)                          // pasang he ke ruang
    return {langkah({t,p,loncat}){     // gerakan di ruang ini, dijalankan tiap bingkai gambar
      // kereta: waktu web dibuka ia masuk ngebut dari kiri sambil membawa huruf nama, lalu berputar terus
      const w=Math.max(0,S.datang-.2);           // berapa detik sejak kereta berangkat, 0,2 detik setelah pintu mulai terbuka
      if(w<.05){                                 // hitung sekali di awal, mengikuti lebar layar
        const sk=g.parent.scale.x;               // besar ruang
        // ↓ tempat mulai: di luar tepi kiri layar, tapi tidak lebih jauh dari ujung rel
        awal=Math.max(kiri,g.worldToLocal(new THREE.Vector3(-S.L*.6,0,0)).x-.7);
        ngebut=(teg?.8:.42)*S.L*1.9/sk           // jarak yang ditempuh sambil ngebut, sampai melewati huruf terakhir
      }                                          // akhir dari: hitung sekali di awal
      // ↓ makin lama makin pelan sampai 1,7 per detik, dan muncul lagi dari ujung setelah sampai ujung
      ker.position.x=kiri+(awal-kiri+w*1.7+ngebut*(1-Math.exp(-w/1.05)))%(teg?17:36);
      if(w<4){                                   // hanya selama pembukaan
        ker.updateWorldMatrix(true,false);       // perbarui letak keretanya
        ker.localToWorld(kepala.set(.5,.8,.1));  // letak atap di kepala kereta
        S.kepala=kepala                          // dipakai huruf nama untuk tahu gilirannya, lihat nama.js
      }                                          // akhir dari: hanya selama pembukaan
      mb.forEach(q=>{                  // untuk tiap kendaraan
        const u=teg?14:30;             // panjang jalannya
        let x=((q.x+t*q.v)%u+u)%u-u/2; // letak sekarang, kembali ke awal setelah sampai ujung
        q.m.position.set(x+(teg?0:2),.03+Math.abs(Math.sin(t*9+q.x))*.012,q.z); // jalan sambil sedikit bergetar
        q.m.rotation.y=q.v<0?Math.PI:0 // menghadap ke arah jalannya
      })                               // akhir dari: untuk tiap kendaraan
      aw.forEach((a,i)=>{a.position.x=((i*3.3+t*(.1+i*.014)+8)%26)-(teg?13:9)}); // awan bergerak pelan dengan kecepatan berbeda
      roda.rotation.z=-p*9-t*.15       // roda katrol berputar saat digulir
      const hx=teg?1.7:5.6;            // letak dasar helikopter
      // ↓ helikopter melayang bolak balik
      he.position.set(hx+Math.sin(t*.35)*(teg?1.1:1.7),(teg?5.3:4.0)+Math.sin(t*.8)*.18,-4.2);
      he.rotation.y=Math.cos(t*.35)>0?0:Math.PI; // menghadap ke arah terbangnya
      he.rotation.z=.06*Math.sin(t*.8);          // badannya miring sedikit
      bl.rotation.y=t*22                         // baling baling berputar cepat
      foto.position.y=-.04+loncat*Math.abs(Math.sin(loncat*7))*.25; // foto melompat kecil saat diklik
      foto.rotation.y=S.ptr.x*.16;               // foto menoleh mengikuti kursor
      foto.rotation.x=-S.ptr.y*.05               // foto mengangguk mengikuti kursor
    }}                                           // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                              // akhir dari: membangun isi ruang ini
}                                                // akhir dari: ruang 0

// 1. ruang kerja
export const tentang={   // ruang 1: ruang kerja, untuk bagian "Tentang saya"
  dind:'#c4cfc4',        // warna dinding: abu abu terang
  lant:'#a5806c',        // warna lantai: cokelat
  buat({g,c,n,mat,R,S}){ // membangun isi ruang ini
    // rak buku di belakang
    for(let b=0;b<3;b++){ // tiga papan rak
      const y=1.55+b*.78; // tinggi papan rak
      // ↓ papan rak: balok merah bata: lebar 2,3, tinggi 0,06, tebal 0,4. Letak: kiri 1,55, tinggi y, mundur 2,62
      c.kotak(2.3,.06,.4,K,-1.55,y,-2.62);
      let u=-2.62;                        // mulai menaruh buku dari kiri
      while(u<-.55){                      // sampai papan rak penuh
        const w=.06+R()*.08,h=.36+R()*.2; // tebal dan tinggi buku, acak
        // ↓ taruh satu buku, sesekali miring
        if(R()>.1)c.kotak(w,h,.28,[C,B,O,'#ffffff',H,Y][Math.floor(R()*6)],u+w/2,y+.03+h/2,-2.6,0,0,R()>.93?.14:0);
        u+=w+.012 // geser ke buku berikutnya
      }           // akhir dari: sampai papan rak penuh
    }             // akhir dari: tiga papan rak
    // meja
    // ↓ daun meja: balok bersudut bulat cokelat: lebar 3,1, tinggi 0,12, tebal 1,15. Letak: kanan 0,35, naik 1,12, mundur 1,25
    c.bulat(3.1,.12,1.15,.04,'#b98868',.35,1.12,-1.25);
    // ↓ empat kaki meja: balok merah bata: lebar 0,1, tinggi 1,1, tebal 0,1. Letak: kanan kiri x, naik 0,55, depan belakang z
    for(const x of[-1.05,1.75])for(const z of[-.8,-1.7])c.kotak(.1,1.1,.1,K,x,.55,z);
    // ↓ laci: balok bersudut bulat cokelat: lebar 0,9, tinggi 0,8, tebal 0,9. Letak: kanan 1,35, naik 0,62, mundur 1,25
    c.bulat(.9,.8,.9,.04,'#a87a5e',1.35,.62,-1.25)
      // ↓ gagang laci: balok cokelat muda: lebar 0,3, tinggi 0,04, tebal 0,03. Letak: kanan 1,35, naik 0,78, mundur 0,79
      .kotak(.3,.04,.03,Y,1.35,.78,-.79)
      // ↓ gagang laci: balok cokelat muda: lebar 0,3, tinggi 0,04, tebal 0,03. Letak: kanan 1,35, naik 0,48, mundur 0,79
      .kotak(.3,.04,.03,Y,1.35,.48,-.79)
    // ↓ cangkir: tabung merah bata: jari jari 0,11, panjang 0,2. Letak: kanan 1,5, naik 1,28, mundur 0,95
    c.sil(.11,.2,O,1.5,1.28,-.95,0,0,.09,16)
      // ↓ gagang cangkir: cincin merah bata: jari jari 0,07, tebal 0,02. Letak: kanan 1,62, naik 1,29, mundur 0,95
      .cincin(.07,.02,O,1.62,1.29,-.95)
      // ↓ buku putih di meja: balok bersudut bulat putih: lebar 0,62, tinggi 0,05, tebal 0,42. Letak: kiri 0,75, naik 1,21, mundur 0,98
      .bulat(.62,.05,.42,.02,'#ffffff',-.75,1.21,-.98,.2)
      // ↓ buku kuning di meja: balok bersudut bulat cokelat muda: lebar 0,6, tinggi 0,05, tebal 0,42. Letak: kiri 0,76, naik 1,26, mundur 0,98
      .bulat(.6,.05,.42,.02,Y,-.76,1.26,-.98,-.05)
    // tanaman
    // ↓ pot tanaman: tabung merah bata: jari jari 0,24, panjang 0,42. Letak: kanan 2,55, naik 0,21, mundur 1,6
    c.sil(.24,.42,O,2.55,.21,-1.6,0,0,.18,18);
    for(let i=0;i<9;i++){ // 9 daun
      const a=i/9*6.28;   // arah daun
      // ↓ daun: bola sesuai pilihan yang dibentuk khusus. Letak: kanan kiri dihitung, tinggi .7+i%3*.2, depan belakang dihitung
      c.tambah(new THREE.SphereGeometry(.2,8,6),i%2?'#7f9b82':'#93b08e',2.55+Math.cos(a)*.24,.7+i%3*.2,-1.6+Math.sin(a)*.2,Math.sin(a)*.5,0,-Math.cos(a)*.6,.42,1.7,.3)
    } // akhir dari: 9 daun
    // peta dan catatan di dinding
    // ↓ bingkai peta: balok bersudut bulat krem: lebar 1,5, tinggi 1,05, tebal 0,05. Letak: kanan 1,35, naik 3,15, mundur 2,8
    c.bulat(1.5,1.05,.05,.02,C,1.35,3.15,-2.8);
    const pt=papan(1.36,.9,420,(x,w,h)=>{ // gambar peta
      x.fillStyle='#dfe7df';              // warna isi: hijau muda
      x.fillRect(0,0,w,h);                // kotak berwarna: kiri, atas, lebar, tinggi
      x.strokeStyle='#9fb8b2';            // warna garis: biru kehijauan
      x.lineWidth=5;                      // tebal garis
      for(let i=0;i<7;i++){               // 7 garis jalan
        x.beginPath();                    // mulai garis baru
        x.moveTo(0,h*(.1+i*.15));         // mulai garis dari titik ini
        x.bezierCurveTo(w*.3,h*(i*.15),w*.6,h*(.25+i*.13),w,h*(.05+i*.16)); // garis lengkung ke titik ini
        x.stroke()                        // gambar garisnya
      }                                   // akhir dari: 7 garis jalan
      x.fillStyle=O;                      // warna isi: merah bata
      x.beginPath();                      // kepala penanda lokasi
      x.arc(w*.55,h*.42,26,0,7);          // lingkaran penanda
      x.fill();                           // isi warnanya
      x.beginPath();                      // ujung bawah penanda
      x.moveTo(w*.55-23,h*.42+12);        // sisi kiri penanda
      x.lineTo(w*.55,h*.42+62);           // ujung lancip penanda
      x.lineTo(w*.55+23,h*.42+12);        // sisi kanan penanda
      x.fill();                           // isi warnanya
      x.fillStyle='#fff';                 // warna isi: putih
      x.beginPath();                      // mulai bentuk baru
      x.arc(w*.55,h*.42,10,0,7);          // titik putih di tengah penanda
      x.fill();                           // isi warnanya
      x.fillStyle=H;                      // warna isi: biru kehijauan tua
      x.font=`400 44px ${JUDUL}`;         // tebal, ukuran, dan jenis huruf
      x.textAlign='center';               // tulisan rata tengah
      x.fillText('Bekasi',w*.55,h*.86)    // tulisan di peta. Ganti kalau pindah kota
    });                                   // akhir dari: gambar peta
    pt.lukis(1);                          // gambar papannya sekali
    pt.position.set(1.35,3.15,-2.77);     // letak pt: kanan 1,35, naik 3,15, mundur 2,77
    g.add(pt)                             // pasang pt ke ruang
    const o=chandra(mat);                 // orang bernama Chandra
    o.scale.setScalar(1.3);               // besar o: 1,3 kali ukuran asli
    o.position.set(.2,.5,-2.02);          // letak o: kanan 0,2, naik 0,5, mundur 2,02
    g.add(o)                              // pasang o ke ruang
    const lt=laptop(mat,null,.72);        // laptop di meja
    const bl=logo('react',.4,'#9fc3bd');  // logo React di punggung laptop
    bl.rotation.y=Math.PI;                // logo menghadap ke belakang
    bl.position.set(0,.5,-.036);          // letak bl: naik 0,5, mundur 0,036
    lt.children[1].add(bl);               // tempel logo di tutup laptop
    lt.position.set(.25,1.18,-1.2);       // letak lt: kanan 0,25, naik 1,18, mundur 1,2
    lt.rotation.y=Math.PI;                // laptop menghadap ke orangnya
    g.add(lt)                             // pasang lt ke ruang
    // balok data keluar dari laptop lalu menjadi grafik
    const bq=[...Array(12)].map((_,i)=>{ // 12 balok data yang keluar dari laptop
      // ↓ satu balok data: balok bersudut bulat sesuai pilihan: lebar 0,2, tinggi 0,2, tebal 0,2, lalu digabung jadi satu benda
      const m=new Cetak().bulat(.2,.2,.2,.04,[O,Y,B,C][i%4]).jadi(mat);
      g.add(m);               // pasang m ke ruang
      return m                // kembalikan bendanya
    }),                       // akhir dari: 12 balok data yang keluar dari laptop
      bt=[0,1,2,3,4].map(i=>{ // lima batang grafik
        // ↓ satu batang: balok bersudut bulat sesuai pilihan: lebar 0,26, tinggi 1, tebal 0,26. Letak: naik 0,5, lalu digabung jadi satu benda
        const m=new Cetak().bulat(.26,1,.26,.05,[B,G2,Y,O,H][i],0,.5,0).jadi(mat);
        m.position.set(-2.55+i*.34,.02,-.75);    // letak m: kanan kiri -2.55+i*.34, naik 0,02, mundur 0,75
        g.add(m);                                // pasang m ke ruang
        return m                                 // kembalikan bendanya
      })                                         // akhir dari: lima batang grafik
    return {langkah({t,m}){                      // gerakan di ruang ini, dijalankan tiap bingkai gambar
      o.position.y=.5+Math.sin(t*1.8)*.012;      // orangnya bernapas naik turun
      o.tangan.forEach((q,i)=>{                  // kedua tangan
        q.rotation.x=-1.05+Math.sin(t*9+i*2)*.1; // tangan mengetik
        q.rotation.z=(i?-1:1)*-.12               // siku sedikit ke dalam
      });                                        // akhir dari: kedua tangan
      o.rotation.y=S.ptr.x*.25                   // badan menoleh mengikuti kursor
      bq.forEach((q,i)=>{                        // untuk tiap balok data
        const u=((t*.16+i/12)%1);                // kemajuan balok dari laptop ke grafik
        // ↓ melayang dari laptop ke grafik
        q.position.set(lerp(-.62,-1.95,eio(u))+Math.sin(i*3+t)*.09,1.55+Math.sin(u*Math.PI)*1.3-u*.95,lerp(-.95,-.7,u));
        q.rotation.set(t+i,t*.7+i,0);                 // sambil berputar
        q.scale.setScalar(Math.sin(u*Math.PI)*m+.001) // muncul lalu mengecil
      });                                             // akhir dari: untuk tiap balok data
      // ↓ batang grafik tumbuh lalu bergerak halus
      bt.forEach((q,i)=>q.scale.y=Math.max(.02,(.45+i*.2+Math.sin(t*1.3+i)*.09)*eback((m-.1*i)/.6)))
    }} // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }    // akhir dari: membangun isi ruang ini
}      // akhir dari: ruang 1

// perjalanan: empat undakan dari sekolah sampai AI. Isinya muncul satu satu waktu Chandra naik
export const perjalanan={    // ruang 2: empat undakan perjalanan dari web ke data
  dind:'#c2c8b4',            // warna dinding: hijau muda
  lant:'#8d7560',            // warna lantai: cokelat
  buat({g,c,n,mat,nyala,R}){ // membangun isi ruang ini
    // ↓ letak, tinggi, dan warna keempat undakan
    const X=[-2.28,-.76,.76,2.28], T=[.45,1.0,1.55,2.1], w=['#a8846a','#9c7862','#8f6d5a','#836352']
    X.forEach((x,i)=>{ // untuk tiap undakan
      // ↓ badan dan papan atas undakan: 2 potongan: balok bersudut bulat sesuai pilihan, balok bersudut bulat cokelat muda
      c.bulat(1.5,T[i],1.9,.04,w[i],x,T[i]/2,-1.62).bulat(1.54,.1,1.98,.03,'#c79f74',x,T[i],-1.62);
      // ↓ garis papan kayu: balok cokelat: lebar 0,012, tinggi 0,012, tebal 1,96. Letak: kanan kiri x-.56+k*.37, tinggi T[i]+.052, mundur 1,62
      for(let k=0;k<4;k++)c.kotak(.012,.012,1.96,'#94694a',x-.56+k*.37,T[i]+.052,-1.62);
      // ↓ kerikil di tanah undakan: batu sesuai pilihan: besar .05+R()*.05. Letak: kanan kiri x-.6+R()*1.2, tinggi dihitung, mundur 0,67
      for(let k=0;k<5;k++)c.batu(.05+R()*.05,['#c9b28f','#8a705c'][k%2],x-.6+R()*1.2,.12+R()*(T[i]-.3),-.67,R()*6,.6,.5)
    })                                                  // akhir dari: untuk tiap undakan
    const th=['2020','2023','2025','2026'].map((q,i)=>{ // tahun di tiap undakan. Ganti angkanya kalau tahunnya berubah
      const p=new THREE.Group(),                        // wadah papan tahun
        // ↓ papan saat tidak aktif: balok bersudut bulat krem: lebar 0,92, tinggi 0,36, tebal 0,08, lalu digabung jadi satu benda
        a=new Cetak().bulat(.92,.36,.08,.05,C).jadi(mat),
        // ↓ papan saat aktif: balok bersudut bulat merah bata: lebar 0,98, tinggi 0,4, tebal 0,08, lalu digabung jadi satu benda
        b=new Cetak().bulat(.98,.4,.08,.05,O).jadi(mat),
        l=teks(q,.76,.28,H),             // tulisan tahun warna gelap
        l2=teks(q,.76,.28,'#ffffff');    // tulisan tahun warna putih
      l.position.z=.05;                  // letak depan belakang l: 0,05
      l2.position.z=.052;                // letak depan belakang l2: 0,052
      p.add(a,b,l,l2);                   // pasang a, b, l, l2 ke p
      p.position.set(X[i],T[i]-.24,-.6); // letak p: kanan kiri X[i], tinggi T[i]-.24, mundur 0,6
      g.add(p);                          // pasang p ke ruang
      p.k=[a,b,l,l2];                    // simpan semua bagian papan
      return p                           // kembalikan bendanya
    })                                   // akhir dari: tahun di tiap undakan
    // undakan 1: meja sekolah, buku, dan bola dunia
    // ↓ wadah undakan 1 dan daun mejanya: balok bersudut bulat cokelat: lebar 1,05, tinggi 0,07, tebal 0,6. Letak: naik 0,5
    const s0=new THREE.Group(), q0=new Cetak().bulat(1.05,.07,.6,.03,'#b98868',0,.5,0);
    // ↓ kaki meja: balok merah bata: lebar 0,06, tinggi 0,5, tebal 0,06. Letak: kanan kiri x, naik 0,25, depan belakang z
    for(const x of[-.44,.44])for(const z of[-.22,.22])q0.kotak(.06,.5,.06,K,x,.25,z);
    // ↓ buku 1: balok bersudut bulat merah bata: lebar 0,42, tinggi 0,09, tebal 0,32. Letak: kiri 0,26, naik 0,58
    q0.bulat(.42,.09,.32,.02,O,-.26,.58,0,.1)
      // ↓ buku 2: balok bersudut bulat krem: lebar 0,4, tinggi 0,08, tebal 0,3. Letak: kiri 0,26, naik 0,665
      .bulat(.4,.08,.3,.02,C,-.26,.665,0,-.08)
      // ↓ buku 3: balok bersudut bulat biru kehijauan: lebar 0,38, tinggi 0,09, tebal 0,3. Letak: kiri 0,25, naik 0,75
      .bulat(.38,.09,.3,.02,B,-.25,.75,0,.05)
      // ↓ kaki bola dunia: tabung merah bata: jari jari 0,1, panjang 0,04. Letak: kanan 0,27, naik 0,555
      .sil(.1,.04,K,.27,.555,0,0,0,.13,16)
      // ↓ tiang bola dunia: tabung merah bata: jari jari 0,02, panjang 0,12. Letak: kanan 0,27, naik 0,62
      .sil(.02,.12,K,.27,.62,0,0,0,.02,8)
      // ↓ cincin bola dunia: cincin cokelat muda: jari jari 0,2, tebal 0,018. Letak: kanan 0,27, naik 0,86
      .cincin(.2,.018,Y,.27,.86,0,0,0,.4);
    s0.add(q0.jadi(mat));                    // gabungkan semua potongan jadi satu benda lalu pasang
    const bumi=new Cetak()                   // bola dunia
      .bola(.175,'#7fa9ad',0,0,0,1,20)       // lautnya: bola biru kehijauan: jari jari 0,175
      .bola(.09,'#8fae83',.1,.06,.11,.8,8)   // daratan: bola hijau: jari jari 0,09. Letak: kanan 0,1, naik 0,06, maju 0,11
      .bola(.08,'#8fae83',-.12,-.03,.1,.8,8) // daratan: bola hijau: jari jari 0,08. Letak: kiri 0,12, turun 0,03, maju 0,1
      .bola(.08,'#8fae83',.02,.05,-.14,.8,8) // daratan: bola hijau: jari jari 0,08. Letak: kanan 0,02, naik 0,05, mundur 0,14
      .jadi(mat);                            // gabungkan semua potongan jadi satu benda
    bumi.position.set(.27,.86,0);            // letak bumi: kanan 0,27, naik 0,86
    s0.add(bumi)                             // pasang bumi ke s0
    // undakan 2: monitor dengan website travel dan bus kecil
    // ↓ wadah undakan 2 dan monitor berisi gambar web MinoTour
    const s1=new THREE.Group(), mo=monitor(mat,'mt-landing',1.12,.68,H);
    mo.position.set(0,.96,-.1);          // letak mo: naik 0,96, mundur 0,1
    s1.add(mo);                          // pasang mo ke s1
    const bs=mobil(Y,C,'bus').jadi(mat); // bus kecil di depan monitor
    bs.scale.setScalar(.42);             // besar bs: 0,42 kali ukuran asli
    bs.position.set(0,.03,.42);          // letak bs: naik 0,03, maju 0,42
    s1.add(bs)                           // pasang bs ke s1
    // undakan 3: grafik batang dan kotak suara
    const s2=new THREE.Group(),         // wadah undakan 3
      bt=[.42,.68,.55,1.0].map((h,i)=>{ // empat batang grafik dengan tingginya
        // ↓ satu batang: balok bersudut bulat sesuai pilihan: lebar 0,2, tinggi 1, tebal 0,2. Letak: naik 0,5, lalu digabung jadi satu benda
        const m=new Cetak().bulat(.2,1,.2,.04,[B,Y,G2,O][i],0,.5,0).jadi(mat);
        m.position.set(-.42+i*.27,.03,0); // letak m: kanan kiri -.42+i*.27, naik 0,03
        m.h=h;                            // ingat tingginya
        s2.add(m);                        // pasang m ke s2
        return m                          // kembalikan bendanya
      })                                  // akhir dari: empat batang grafik dengan tingginya
    // undakan 4: Mbah AI
    const s3=new THREE.Group(), mb=mbah(mat,nyala); // wadah undakan 4 dan robot Mbah AI
    mb.scale.setScalar(.6);                         // besar mb: 0,6 kali ukuran asli
    s3.add(mb);                                     // pasang mb ke s3
    const bn=[0,1,2,3,4].map(i=>{                   // lima bintang kecil di sekeliling Mbah
      // ↓ satu bintang: batu bersudut sesuai pilihan yang dibentuk khusus, lalu digabung jadi satu benda
      const m=new Cetak().tambah(new THREE.OctahedronGeometry(.07),[Y,C,'#9fd0c2'][i%3],0,0,0).jadi(nyala,false);
      s3.add(m);             // pasang m ke s3
      return m               // kembalikan bendanya
    })                       // akhir dari: lima bintang kecil di sekeliling Mbah
    const isi=[s0,s1,s2,s3]; // isi keempat undakan
    isi.forEach((q,i)=>{q.position.set(X[i]+.24,T[i]+.05,-2.0);g.add(q)}) // taruh tiap isi di undakannya
    // untaian lampu dari undakan pertama sampai atap
    for(let i=0;i<=13;i++){ // 14 lampu kecil
      const u=i/13,x=lerp(-2.95,2.95,u),y=lerp(2.75,3.95,u)-Math.sin(u*Math.PI*3)**2*.22; // letak lampu, kabelnya melengkung
      if(i<13){             // kabel ke lampu berikutnya
        const v=(i+1)/13,x2=lerp(-2.95,2.95,v),y2=lerp(2.75,3.95,v)-Math.sin(v*Math.PI*3)**2*.22; // letak lampu berikutnya
        // ↓ kabel: pipa biru kehijauan tua: tebal 0,012, mengikuti titik titiknya
        c.pipa([[x,y,-2.55],[(x+x2)/2,(y+y2)/2-.02,-2.55],[x2,y2,-2.55]],.012,H,6,false,5)
      } // akhir dari: kabel ke lampu berikutnya
      // ↓ bola lampu: bola krem: jari jari 0,055. Letak: kanan kiri x, tinggi y-.07, mundur 2,52
      n.bola(.055,'#ffe2a0',x,y-.07,-2.52,1,8)
    }                            // akhir dari: 14 lampu kecil
    const o=chandra(mat);        // orang bernama Chandra
    o.scale.setScalar(.82);      // besar o: 0,82 kali ukuran asli
    g.add(o);                    // pasang o ke ruang
    let lf=0                     // posisi tab sebelumnya
    return {langkah({t,m,f,dt}){ // gerakan di ruang ini, dijalankan tiap bingkai gambar
      // ↓ undakan sekarang, kemajuan ke undakan berikutnya, dan kecepatannya
      const k=Math.min(2,Math.floor(f)),u=f-k,laju=Math.min(1,Math.abs(f-lf)/Math.max(dt,.001)*1.6);
      lf=f                                             // ingat posisinya
      const lx=lerp(X[k],X[k+1],u),                    // letak orang dari kiri ke kanan
        ly=lerp(T[k],T[k+1],ss(.3,.62,u))+Math.sin(clamp((u-.22)/.5)*Math.PI)*.22 // tinggi orang, melompat saat naik undakan
      o.position.set(lx-.44,ly+.05+Math.abs(Math.sin(t*11))*.035*laju,-1.02); // pindahkan orangnya
      o.rotation.y=lerp(-.25,.95,laju);                // menghadap samping saat berjalan
      o.tangan.forEach((q,i)=>{                        // kedua tangan
        q.rotation.x=Math.sin(t*11+i*Math.PI)*.8*laju; // tangan berayun saat berjalan
        q.rotation.z=(i?1:-1)*(.16+(i&&laju<.1?Math.max(0,Math.sin(t*1.1))*1.5:0)) // melambai saat berhenti
      })                                               // akhir dari: kedua tangan
      isi.forEach((q,i)=>{                             // isi undakan muncul satu per satu
        const e=i===0?m:eback(sudah(f,i,.45)*1.05)*m;  // seberapa muncul
        q.scale.setScalar(Math.max(.001,e));           // membesar saat muncul
        q.visible=e>.01                                // sembunyikan kalau belum muncul
      });                                              // akhir dari: isi undakan muncul satu per satu
      th.forEach((q,i)=>{                              // papan tahun
        const a=i===Math.round(f);                     // benar kalau ini tahun yang sedang dibuka
        q.k[0].visible=q.k[2].visible=!a;              // tampilan biasa
        q.k[1].visible=q.k[3].visible=a;               // tampilan aktif
        const s=lerp(q.scale.x,a?1.1:1,.15);           // yang aktif sedikit lebih besar
        q.scale.setScalar(s)                           // besar q, berubah mengikuti gerakan
      })                                               // akhir dari: papan tahun
      bumi.rotation.y=t*.7;                            // bola dunia berputar
      bs.position.x=Math.sin(t*.8)*.3;                 // bus bolak balik
      bs.rotation.y=Math.cos(t*.8)>0?0:Math.PI;        // bus menghadap ke arah jalannya
      // ↓ batang grafik tumbuh saat sampai di sana
      bt.forEach((q,i)=>q.scale.y=q.h*(1+Math.sin(t*1.6+i)*.06)*(.25+.75*sudah(f,2,.3)));
      mb.rotation.y=Math.sin(t*.8)*.22;            // Mbah menoleh kanan kiri
      mb.position.y=Math.abs(Math.sin(t*1.7))*.03; // Mbah melompat kecil
      bn.forEach((q,i)=>{                          // bintang mengelilingi Mbah
        const a=t*.8+i*1.257;                      // arah bintang
        q.position.set(Math.cos(a)*.6,.75+Math.sin(t*1.4+i)*.35,Math.sin(a)*.35); // letak bintang
        q.rotation.set(t,t*1.3,0)                  // bintang berputar
      })                                           // akhir dari: bintang mengelilingi Mbah
    }}                                             // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                // akhir dari: membangun isi ruang ini
}                                                  // akhir dari: ruang 2

// 2. mesin olah data, empat tahap
export const cara={                      // ruang 3: mesin olah data, untuk bagian "Cara saya bekerja"
  dind:'#cdb596',                        // warna dinding: cokelat muda
  lant:'#8c6a5b',                        // warna lantai: cokelat
  lampu:[-2.3,-.77,.77,2.3],             // letak lampu gantung dari kiri ke kanan
  buat({g,c,n,mat,nyala,R,t}){           // membangun isi ruang ini
    const X=[-2.3,-.77,.77,2.3], yk=.62; // letak keempat mesin dan tinggi ban berjalan
    konveyor(c,-3.0,3.0,yk,-1.0,.72)     // ban berjalan
    // 1 bor
    // ↓ tumpukan batu mentah: batu sesuai pilihan: besar .16+R()*.2. Letak: kanan kiri -2.95+R()*.5, tinggi 1.0+R()*1.3, depan belakang -1.7+R()*.5
    for(let i=0;i<26;i++)c.batu(.16+R()*.2,['#8d7a66','#a08d76','#75675a'][i%3],-2.95+R()*.5,1.0+R()*1.3,-1.7+R()*.5,R()*6)
    // ↓ badan mesin bor: 2 potongan: balok bersudut bulat merah bata, balok bersudut bulat biru kehijauan tua
    c.bulat(.5,1.9,.5,.06,O,-2.0,1.6,-1.95).bulat(.8,.3,.6,.08,H,-2.1,2.55,-1.9);
    const bor=new THREE.Group();      // mata bor
    bor.add(new Cetak()               // benda baru yang disusun dari potongan di bawah ini
      .sil(.2,.5,Y,0,.45,0,0,0,.2,18) // pangkal bor: tabung cokelat muda: jari jari 0,2, panjang 0,5. Letak: naik 0,45
      // ↓ ujung bor yang lancip: kerucut abu abu terang: jari jari 0,2, tinggi 0,6. Letak: turun 0,1
      .kerucut(.2,.6,'#cfd4d2',0,-.1,0,14,Math.PI)
      .cincin(.17,.03,H,0,.02,0,Math.PI/2) // ulir bor: cincin biru kehijauan tua: jari jari 0,17, tebal 0,03. Letak: naik 0,02
      .cincin(.1,.03,H,0,-.16,0,Math.PI/2) // ulir bor: cincin biru kehijauan tua: jari jari 0,1, tebal 0,03. Letak: turun 0,16
      .jadi(mat));                         // gabungkan semua potongan jadi satu benda
    bor.position.set(-2.3,1.9,-1.15);      // letak bor: kiri 2,3, naik 1,9, mundur 1,15
    g.add(bor)                             // pasang bor ke ruang
    // 2 ayakan
    // ↓ wadah ayakan dan alasnya: balok bersudut bulat biru kehijauan: lebar 1,05, tinggi 0,1, tebal 0,9. Letak: naik 0,18
    const ay=new THREE.Group(),qa=new Cetak().bulat(1.05,.1,.9,.03,B,0,.18,0);
    // ↓ sisi kiri dan kanan ayakan: balok bersudut bulat biru kehijauan tua: lebar 0,07, tinggi 0,36, tebal 0,9. Letak: kanan kiri x, naik 0,28
    for(const x of[-.5,.5])qa.bulat(.07,.36,.9,.02,H,x,.28,0);
    // ↓ sisi belakang dan depan ayakan: 2 potongan: balok bersudut bulat biru kehijauan tua, balok bersudut bulat biru kehijauan tua
    qa.bulat(1.05,.36,.07,.02,H,0,.28,-.44).bulat(1.05,.18,.07,.02,H,0,.2,.44);
    for(let i=-4;i<5;i++)qa.kotak(.02,.03,.86,C,i*.11,.24,0); // 9 kawat saringan
    ay.add(qa.jadi(mat));             // gabungkan semua potongan jadi satu benda lalu pasang
    ay.position.set(X[1],1.55,-1.05); // letak ay: kanan kiri X[1], naik 1,55, mundur 1,05
    g.add(ay);                        // pasang ay ke ruang
    // ↓ empat tiang penyangga ayakan
    for(const x of[-.46,.46]){c.sil(.035,.75,H,X[1]+x,1.2,-1.45,0,0,.035,8).sil(.035,.75,H,X[1]+x,1.2,-.68,0,0,.035,8)}
    const kr=[...Array(9)].map((_,i)=>{ // 9 kerikil yang jatuh dari ayakan
      // ↓ satu kerikil: batu sesuai pilihan: besar 0,09, lalu digabung jadi satu benda
      const m=new Cetak().batu(.09,['#8d7a66',Y,'#75675a'][i%3],0,0,0,i).jadi(mat);
      g.add(m); // pasang m ke ruang
      return m  // kembalikan bendanya
    })          // akhir dari: 9 kerikil yang jatuh dari ayakan
    // 3 tungku
    // ↓ badan tungku: balok bersudut bulat merah bata: lebar 1,16, tinggi 1,75, tebal 0,95. Letak: kanan kiri X[2], naik 1,62, mundur 1,55
    c.bulat(1.16,1.75,.95,.14,'#a8604e',X[2],1.62,-1.55)
      // ↓ leher tungku: balok bersudut bulat merah bata: lebar 0,5, tinggi 0,55, tebal 0,5. Letak: kanan kiri X[2], naik 2,75, mundur 1,6
      .bulat(.5,.55,.5,.08,'#8f4f40',X[2],2.75,-1.6)
      // ↓ cerobong: tabung merah bata: jari jari 0,16, panjang 1,2. Letak: kanan kiri X[2], naik 3,4, mundur 1,6
      .sil(.16,1.2,'#8f4f40',X[2],3.4,-1.6,0,0,.16,16);
    // ↓ api: balok bersudut bulat cokelat muda: lebar 0,72, tinggi 0,62, tebal 0,1. Letak: kanan kiri X[2], naik 1,45, mundur 1,07, lalu digabung jadi satu benda
    const api=new Cetak().bulat(.72,.62,.1,.2,'#ffc27a',X[2],1.45,-1.07).jadi(nyala,false);
    g.add(api); // pasang api ke ruang
    // ↓ bingkai lubang api: cincin biru kehijauan tua: jari jari 0,42, tebal 0,06. Letak: kanan kiri X[2], naik 1,45, mundur 1,05
    c.cincin(.42,.06,H,X[2],1.45,-1.05);
    const lp=new THREE.PointLight('#ff9d5c',4,3.4,1.6); // cahaya api
    lp.position.set(X[2],1.4,-.4);                      // letak lp: kanan kiri X[2], naik 1,4, mundur 0,4
    g.add(lp)                                           // pasang lp ke ruang
    // 4 poles
    // ↓ kepala dan tiang mesin poles: 2 potongan: balok bersudut bulat biru kehijauan tua, balok bersudut bulat biru kehijauan tua
    c.bulat(.9,.16,.8,.04,H,X[3],2.6,-1.5).bulat(.14,1.9,.14,.03,H,X[3]+.38,1.62,-1.7);
    const pl=new Cetak()                      // roda poles
      .sil(.34,.2,C,0,0,0,Math.PI/2,0,.34,26) // roda: tabung krem: jari jari 0,34, panjang 0,2
      .cincin(.34,.05,O,0,0,.1)               // tepi roda: cincin merah bata: jari jari 0,34, tebal 0,05. Letak: maju 0,1
      .kotak(.5,.06,.05,O,0,0,.11) // jari jari roda: balok merah bata: lebar 0,5, tinggi 0,06, tebal 0,05. Letak: maju 0,11
      .kotak(.06,.5,.05,O,0,0,.11) // jari jari roda: balok merah bata: lebar 0,06, tinggi 0,5, tebal 0,05. Letak: maju 0,11
      .jadi(mat);                             // gabungkan semua potongan jadi satu benda
    pl.position.set(X[3],1.75,-1.35);         // letak pl: kanan kiri X[3], naik 1,75, mundur 1,35
    g.add(pl)                                 // pasang pl ke ruang
    // papan nama tiap tahap
    const nm=BERANDA.cara.langkah.map((q,i)=>{ // papan nama di atas tiap mesin
      const gg=new THREE.Group();              // wadah benda
      // ↓ papan saat tidak aktif: balok bersudut bulat krem: lebar 1,1, tinggi 0,42, tebal 0,1, lalu digabung jadi satu benda
      const p0=new Cetak().bulat(1.1,.42,.1,.05,C).jadi(mat),
        // ↓ papan saat aktif: balok bersudut bulat merah bata: lebar 1,14, tinggi 0,46, tebal 0,1, lalu digabung jadi satu benda
        p1=new Cetak().bulat(1.14,.46,.1,.05,O).jadi(mat);
      gg.add(p0,p1);                              // pasang p0, p1 ke gg
      const l=teks(t(q.nama),.98,.34,H);          // nama tahap warna gelap
      l.position.z=.06;                           // letak depan belakang l: 0,06
      const l2=teks(t(q.nama),.98,.34,'#ffffff'); // nama tahap warna putih
      l2.position.z=.062;                         // letak depan belakang l2: 0,062
      gg.add(l,l2);                               // pasang l, l2 ke gg
      gg.position.set(X[i],3.52,-1.0);            // letak gg: kanan kiri X[i], naik 3,52, mundur 1
      g.add(gg);                                  // pasang gg ke ruang
      gg.p=[p0,p1,l,l2];                          // simpan semua bagian papan
      c.sil(.015,.75,H,X[i]-.4,4.1,-1.0,0,0,.015,6).sil(.015,.75,H,X[i]+.4,4.1,-1.0,0,0,.015,6); // dua tali gantungan papan
      return gg                                   // kembalikan bendanya
    })                                            // akhir dari: papan nama di atas tiap mesin
    // barang di ban: batu, balok bersih, cair, permata
    const bt=new Cetak()                  // barang tahap 1: batu mentah
      .batu(.19,'#8d7a66',0,.14,0,1,.9)   // potongan batu: batu cokelat: besar 0,19. Letak: naik 0,14
      .batu(.1,Y,.1,.2,.09,2)             // potongan batu: batu cokelat muda: besar 0,1. Letak: kanan 0,1, naik 0,2, maju 0,09
      .batu(.09,'#75675a',-.12,.2,.06,3), // potongan batu: batu cokelat: besar 0,09. Letak: kiri 0,12, naik 0,2, maju 0,06
      // ↓ barang tahap 2, balok bersih: 2 potongan: balok bersudut bulat cokelat muda, balok bersudut bulat krem
      b1=new Cetak().bulat(.3,.3,.3,.05,Y,0,.15,0).bulat(.31,.08,.31,.02,C,0,.15,0),
      // ↓ barang tahap 3, cairan panas: balok bersudut bulat cokelat muda: lebar 0,32, tinggi 0,3, tebal 0,32. Letak: naik 0,15
      b2=new Cetak().bulat(.32,.3,.32,.1,'#ffb36b',0,.15,0),
      // ↓ barang tahap 4, permata: batu bersudut hijau muda yang dibentuk khusus. Letak: naik 0,25
      b3=new Cetak().tambah(new THREE.OctahedronGeometry(.23),'#cfe3d9',0,.25,0,0,.4,0,1,1.15,1)
    const G4=[bt,b1].map(q=>q.jadi(mat)); // jadikan benda biasa
    // ↓ yang panas menyala, permatanya mengilap
    G4.push(b2.jadi(nyala,false),b3.jadi(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.15,emissive:'#4f8f86',emissiveIntensity:.35})))
    const br=[...Array(9)].map(()=>{                    // 9 barang di ban berjalan
      const q=new THREE.Group();                        // wadah benda
      G4.forEach(m=>{const k=m.clone();q.add(k)});      // tiap barang menyimpan keempat bentuknya
      g.add(q);                                         // pasang q ke ruang
      return q                                          // kembalikan bendanya
    })                                                  // akhir dari: 9 barang di ban berjalan
    const pk=chandra(mat,{helm:Y});                     // orang yang berjalan antar mesin
    pk.scale.setScalar(.8);                             // besar pk: 0,8 kali ukuran asli
    pk.position.set(-1.55,.02,-.35);                    // letak pk: kiri 1,55, naik 0,02, mundur 0,35
    g.add(pk)                                           // pasang pk ke ruang
    return {langkah({t,m,f,p}){                         // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const k=Math.round(f);                            // tahap yang sedang dibuka
      nm.forEach((q,i)=>{                               // papan nama
        const a=i===k;                                  // benar kalau ini tahap yang dibuka
        q.p[0].visible=q.p[2].visible=!a;               // tampilan biasa
        q.p[1].visible=q.p[3].visible=a;                // tampilan aktif
        const s=a?1.12:1;                               // yang aktif sedikit lebih besar
        q.scale.lerp(new THREE.Vector3(s,s,s),.15);     // berubah besar secara halus
        q.rotation.z=Math.sin(t*1.6+i)*.025             // papan berayun sedikit
      })                                                // akhir dari: papan nama
      const cp=i=>k===i?1.9:1;                          // mesin yang aktif bekerja 1,9 kali lebih cepat
      bor.rotation.y=t*9*cp(0);                         // bor berputar
      bor.position.y=1.62+Math.abs(Math.sin(t*2.2*cp(0)))*.3; // bor naik turun
      ay.position.x=X[1]+Math.sin(t*16)*.045*cp(1);     // ayakan bergetar
      ay.rotation.z=Math.sin(t*16)*.02;                 // ayakan miring kanan kiri
      kr.forEach((q,i)=>{                               // kerikil jatuh
        const u=(t*.8+i/9)%1;                           // kemajuan jatuhnya
        q.position.set(X[1]+Math.sin(i*2.4)*.36,lerp(2.7,.85,u*u),-1.05+Math.cos(i*3)*.2); // letak kerikil
        q.rotation.set(t*4+i,t*3,0);                    // sambil berputar
        q.scale.setScalar(u<.95?1:.01)                  // hilang saat sampai bawah
      })                                                // akhir dari: kerikil jatuh
      const nyl=.8+.2*Math.sin(t*7)+.1*Math.sin(t*17);  // nyala api yang tidak tetap
      api.scale.set(1,nyl,1);                           // tinggi api ikut nyalanya
      api.position.y=1.45*(1-nyl);                      // dasar api tetap di tempatnya
      lp.intensity=(2.6+nyl*2)*cp(2);                   // terang cahaya ikut nyala api
      pl.rotation.z=-t*7*cp(3)                          // roda poles berputar
      br.forEach((q,i)=>{                               // barang di ban berjalan
        const u=(t*.055+i/9)%1,x=lerp(-3.0,3.0,u);      // letak barang di ban
        q.position.set(x,yk+.07,-1.0);                  // taruh di atas ban
        const s=x<X[1]?0:x<X[2]?1:x<X[2]+.75?2:3;       // bentuk barang tergantung sudah lewat mesin mana
        q.children.forEach((w,j)=>w.visible=j===s);     // tampilkan bentuk yang sesuai
        q.rotation.y=s===3?t*1.6:.2*i;                  // permata berputar
        q.scale.setScalar(ss(0,.05,u)*ss(1,.95,u)+.001) // muncul dan hilang di ujung ban
      })                                                // akhir dari: barang di ban berjalan
      pk.position.x+=((X[k]+.02)-pk.position.x)*.05;    // orang berjalan ke mesin yang aktif
      pk.position.y=.02+Math.abs(Math.sin(t*7))*.03*clamp(Math.abs(X[k]-pk.position.x)*3); // badannya naik turun saat berjalan
      pk.tangan[1].rotation.x=-2.2+Math.sin(t*4)*.3;    // tangannya menunjuk
      pk.rotation.y=.3                                  // badan agak menyamping
    }}                                                  // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                     // akhir dari: membangun isi ruang ini
}                                                       // akhir dari: ruang 3

// 3. gua kristal berisi logo alat
export const keahlian={    // ruang 4: gua kristal berisi logo alat, untuk bagian "Keahlian"
  dind:'#5d7f86',          // warna dinding: biru kehijauan
  lant:'#41626a',          // warna lantai: biru kehijauan tua
  polos:true,              // tanpa tiang kayu di dinding
  lampu:[],                // tanpa lampu gantung
  terang:10,               // kekuatan lampu ruang
  cahaya:'#fbe3b4',        // warna cahaya lampu: krem
  buat({g,c,n,mat,R}){     // membangun isi ruang ini
    const kr=new Cetak(),w=['#a9c9bf','#d2b179','#c08a76','#e9e3d3','#8fb3b5']; // penampung kristal dan lima pilihan warnanya
    for(let i=0;i<64;i++){ // 64 kristal dari lantai
      const a=R(),x=lerp(-3,3,a),h=.35+R()*(.7+2.0*Math.abs(a-.5)); // letak dan tinggi kristal, di pinggir lebih tinggi
      // ↓ satu kristal yang tumbuh ke atas: tabung sesuai pilihan yang dibentuk khusus. Letak: kanan kiri x, tinggi h/2-.05, depan belakang -2.75+R()*1.0
      kr.tambah(new THREE.CylinderGeometry(.01,.11+h*.07,h,6),w[i%5],x,h/2-.05,-2.75+R()*1.0,(R()-.5)*.5,R()*3,(R()-.5)*.7)
    }                                     // akhir dari: 64 kristal dari lantai
    for(let i=0;i<30;i++){                // 30 kristal dari langit langit
      const x=lerp(-3,3,R()),h=.3+R()*.9; // letak dan panjang kristal
      // ↓ satu kristal yang menggantung: tabung sesuai pilihan yang dibentuk khusus. Letak: kanan kiri x, tinggi 4.5-h/2+.06, depan belakang -2.7+R()*1.4
      kr.tambah(new THREE.CylinderGeometry(.09+R()*.05,.01,h,5),w[i%5],x,4.5-h/2+.06,-2.7+R()*1.4,(R()-.5)*.3,0,(R()-.5)*.3)
    } // akhir dari: 30 kristal dari langit langit
    // ↓ bahan kristal yang berpendar
    const km=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.2,emissive:'#3f7f82',emissiveIntensity:.35});
    g.add(kr.jadi(km)) // gabungkan semua kristal lalu pasang
    // ↓ logo yang melayang. Tambah nama logo di sini kalau ada alat baru
    const L=['python','pandas','scikitlearn','streamlit','googlegemini','react','nextdotjs','django','tailwindcss','flutter','firebase','mysql'],
      // ↓ warna keping dan warna logo, urutannya sama dengan daftar di atas
      wr=[[C,H],[O,'#fff'],[Y,H],[C,O],[B,'#fff'],[C,B],[H,C],[G2,H],[C,B],[Y,H],[O,'#fff'],[C,H]]
    const kp=L.map((q,i)=>{       // untuk tiap logo
      const gg=new THREE.Group(); // wadah benda
      // ↓ keping segi enam: tabung sesuai pilihan yang dibentuk khusus, lalu digabung jadi satu benda
      gg.add(new Cetak().tambah(new THREE.CylinderGeometry(.5,.5,.2,6),wr[i][0],0,0,0,Math.PI/2,0,0).jadi(mat));
      gg.children[0].rotation.z=Math.PI/6*0; // tanpa putaran tambahan
      const l=logo(q,.6,wr[i][1]);           // logo di sisi depan
      l.position.z=.106;                     // letak depan belakang l: 0,106
      gg.add(l);                             // pasang l ke gg
      const l2=logo(q,.6,wr[i][1]);          // logo di sisi belakang
      l2.position.z=-.106;                   // letak depan belakang l2: -0,106
      l2.rotation.y=Math.PI;                 // menghadap ke belakang
      gg.add(l2);                            // pasang l2 ke gg
      g.add(gg);                             // pasang gg ke ruang
      return gg                              // kembalikan bendanya
    })                                       // akhir dari: untuk tiap logo
    const o=chandra(mat,{helm:Y});           // orang bernama Chandra memakai helm
    o.scale.setScalar(.85);                  // besar o: 0,85 kali ukuran asli
    o.position.set(-2.5,.02,-.75);           // letak o: kiri 2,5, naik 0,02, mundur 0,75
    g.add(o);                                // pasang o ke ruang
    const bl=new Cetak()                     // beliung di tangan
      .sil(.03,.9,K,0,.1,0)                  // gagangnya: tabung merah bata: jari jari 0,03, panjang 0,9. Letak: naik 0,1
      // ↓ mata beliung: cincin abu abu terang yang dibentuk khusus. Letak: naik 0,18
      .tambah(new THREE.TorusGeometry(.42,.045,6,14,1.9),'#cfd4d2',0,.18,0,0,0,.62)
      .jadi(mat);                      // gabungkan semua potongan jadi satu benda
    bl.position.set(0,-.42,.05);       // letak beliung di tangan
    o.tangan[1].add(bl)                // pegang dengan tangan kanan
    return {langkah({t,m,loncat}){     // gerakan di ruang ini, dijalankan tiap bingkai gambar
      kp.forEach((q,i)=>{              // untuk tiap keping logo
        const b=Math.floor(i/4),k=i%4; // baris dan urutan keping
        const e=eback((m*1.5-i*.06));  // muncul bergantian
        // ↓ letak keping, sambil mengambang
        q.position.set((k-1.5)*1.28+(b%2?.32:-.1)+.35,3.55-b*1.13+Math.sin(t*1.2+i*1.3)*.06,-1.15+Math.cos(t*.7+i)*.08);
        q.rotation.y=(1-clamp(e))*4+Math.sin(t*.8+i*.9)*.32+loncat*6.28*ss(1,0,loncat); // berputar saat muncul dan saat diklik
        q.scale.setScalar(Math.max(.001,e))         // membesar saat muncul
      });                                           // akhir dari: untuk tiap keping logo
      km.emissiveIntensity=.3+.18*Math.sin(t*1.5);  // kristal berpendar terang redup
      o.tangan[1].rotation.x=-1.4+Math.sin(t*3)*.6; // orangnya mengayunkan beliung
      o.rotation.y=.35                              // badan agak menyamping
    }}                                              // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                 // akhir dari: membangun isi ruang ini
}                                                   // akhir dari: ruang 4

// 4. tiga lori proyek pilihan
export function loriKosong(mat,w=O){       // membuat lori kosong dengan warna w
  const g=new THREE.Group(),c=new Cetak(); // wadah benda dan penampung potongannya
  // ↓ bak lori: balok bersudut bulat sesuai pilihan: lebar 1,12, tinggi 0,5, tebal 0,8. Letak: naik 0,5
  c.bulat(1.12,.5,.8,.08,w,0,.5,0)
    // ↓ bibir bak: balok bersudut bulat biru kehijauan tua: lebar 1,22, tinggi 0,1, tebal 0,9. Letak: naik 0,74
    .bulat(1.22,.1,.9,.04,H,0,.74,0)
    // ↓ bagian dalam bak: balok bersudut bulat cokelat tua: lebar 0,96, tinggi 0,05, tebal 0,66. Letak: naik 0,77
    .bulat(.96,.05,.66,.02,'#3a2d27',0,.77,0)
    // ↓ rangka bawah: balok bersudut bulat biru kehijauan tua: lebar 0,9, tinggi 0,1, tebal 0,5. Letak: naik 0,24
    .bulat(.9,.1,.5,.03,H,0,.24,0);
  // ↓ empat roda lori
  for(const x of[-.34,.34])for(const z of[-.32,.32])c.sil(.15,.08,'#2a2422',x,.15,z,Math.PI/2,0,.15,14).sil(.06,.1,Y,x,.15,z,Math.PI/2,0,.06,8);
  g.add(c.jadi(mat));                   // gabungkan semua potongan jadi satu benda lalu pasang
  return g                              // kembalikan bendanya
}                                       // akhir dari: membuat lori kosong dengan warna w
export function rel(c,x0,x1,y,z,l=.64){ // membuat rel dari x0 sampai x1
  // ↓ bantalan kayu: balok cokelat: lebar 0,1, tinggi 0,05, tebal l+.22. Letak: kanan kiri x, tinggi y+.02, depan belakang z
  for(let x=x0;x<=x1;x+=.27)c.kotak(.1,.05,l+.22,'#7a5a47',x,y+.02,z);
  // ↓ dua batang rel: balok abu abu terang: lebar x1-x0+.1, tinggi 0,06, tebal 0,05. Letak: kanan kiri (x0+x1)/2, tinggi y+.075, depan belakang z+s*l/2
  for(const s of[-1,1])c.kotak(x1-x0+.1,.06,.05,'#d5dcdb',(x0+x1)/2,y+.075,z+s*l/2)
}                            // akhir dari: membuat rel dari x0 sampai x1
export const pilihan={       // ruang 5: tiga lori, untuk bagian "Proyek pilihan"
  dind:'#b9a08c',            // warna dinding: cokelat muda
  lant:'#86685a',            // warna lantai: cokelat
  buat({g,c,n,mat,nyala,R}){ // membangun isi ruang ini
    rel(c,-3.1,3.1,0,-.95);  // rel depan
    rel(c,-3.1,3.1,0,-2.2)   // rel belakang
    // mulut terowongan
    for(const x of[-1.9,0,1.9]){ // tiga mulut terowongan
      // ↓ lengkungan gelap: tabung abu abu gelap yang dibentuk khusus. Letak: kanan kiri x, naik 1,35, mundur 2,84
      c.tambah(new THREE.CylinderGeometry(.74,.74,.08,28,1,false,-Math.PI/2,Math.PI),'#3c3230',x,1.35,-2.84,Math.PI/2,0,0)
        // ↓ lubang gelap: balok abu abu gelap: lebar 1,48, tinggi 1,35, tebal 0,08. Letak: kanan kiri x, naik 0,68, mundur 2,84
        .kotak(1.48,1.35,.08,'#3c3230',x,.68,-2.84);
      // ↓ tiang di kanan dan kiri terowongan: balok bersudut bulat merah bata: lebar 0,16, tinggi 1,5, tebal 0,18. Letak: kanan kiri x+s*.8, naik 0,75, mundur 2,76
      for(const s of[-1,1])c.bulat(.16,1.5,.18,.03,K,x+s*.8,.75,-2.76);
      // ↓ lengkungan kayu: cincin merah bata: jari jari 0,8, tebal 0,09. Letak: kanan kiri x, naik 1,42, mundur 2,78
      c.cincin(.8,.09,K,x,1.42,-2.78,0,0,Math.PI)
    }                                             // akhir dari: tiga mulut terowongan
    const w=[C,B,Y], L=[0,1,2].map(i=>{           // tiga lori utama
      const q=loriKosong(mat,[O,H,'#7f9b82'][i]); // lori dengan warna masing masing
      g.add(q);                                   // pasang q ke ruang
      return q                                    // kembalikan bendanya
    });                                           // akhir dari: tiga lori utama
    const mb=mbah(mat,nyala);                     // lori 1 membawa Mbah AI
    mb.scale.setScalar(.82);                      // besar mb: 0,82 kali ukuran asli
    mb.position.y=.72;                            // letak atas bawah mb: 0,72
    L[0].add(mb)                                  // naikkan ke lori 1
    const ps=new THREE.Group();                   // lori 2 membawa perisai
    ps.add(new THREE.Mesh(perisai(1.25,.18),new THREE.MeshStandardMaterial({color:B,roughness:.5}))); // perisai
    const ck=new Cetak()                          // tanda centang
      // ↓ garis centang: balok bersudut bulat krem: lebar 0,14, tinggi 0,4, tebal 0,12. Letak: kiri 0,17, turun 0,06, maju 0,14
      .bulat(.14,.4,.12,.04,C,-.17,-.06,.14,0,0,.75)
      // ↓ garis centang: balok bersudut bulat krem: lebar 0,14, tinggi 0,74, tebal 0,12. Letak: kanan 0,13, naik 0,05, maju 0,14
      .bulat(.14,.74,.12,.04,C,.13,.05,.14,0,0,-.6)
      .jadi(mat);                        // gabungkan semua potongan jadi satu benda
    ps.add(ck);                          // pasang ck ke ps
    ps.position.y=1.68;                  // letak atas bawah ps: 1,68
    L[1].add(ps)                         // naikkan ke lori 2
    const bs=mobil(Y,C,'bus').jadi(mat); // lori 3 membawa bus dan grafik
    bs.scale.setScalar(.92);             // besar bs: 0,92 kali ukuran asli
    bs.position.y=.8;                    // letak atas bawah bs: 0,8
    bs.rotation.y=.35;                   // putar ke samping: bs
    L[2].add(bs);                        // naikkan ke lori 3
    const pn=[0,1,2].map(i=>{            // tiga batang grafik
      // ↓ satu batang: balok bersudut bulat sesuai pilihan: lebar 0,2, tinggi 1, tebal 0,2. Letak: naik 0,5, lalu digabung jadi satu benda
      const m=new Cetak().bulat(.2,1,.2,.04,[O,B,G2][i],0,.5,0).jadi(mat);
      m.position.set(-.35+i*.34,1.36,-.05); // letak m: kanan kiri -.35+i*.34, naik 1,36, mundur 0,05
      L[2].add(m);                          // pasang m ke L[2]
      return m                              // kembalikan bendanya
    })                                      // akhir dari: tiga batang grafik
    const kc=[0,1].map(i=>{                 // dua lori kecil di rel belakang
      const q=loriKosong(mat,[K,B][i]);     // lori kecil
      const k=new Cetak();                  // muatan batu
      // ↓ 14 batu muatan: batu sesuai pilihan: besar .12+R()*.06. Letak: kanan kiri (R()-.5)*.8, tinggi .86+R()*.16, depan belakang (R()-.5)*.5
      for(let a=0;a<14;a++)k.batu(.12+R()*.06,[Y,C,G2][a%3],(R()-.5)*.8,.86+R()*.16,(R()-.5)*.5,R()*6);
      q.add(k.jadi(mat));                              // gabungkan semua potongan jadi satu benda lalu pasang
      q.scale.setScalar(.62);                          // besar q: 0,62 kali ukuran asli
      g.add(q);                                        // pasang q ke ruang
      return q                                         // kembalikan bendanya
    })                                                 // akhir dari: dua lori kecil di rel belakang
    return {langkah({t,m}){                            // gerakan di ruang ini, dijalankan tiap bingkai gambar
      L.forEach((q,i)=>{                               // lori utama datang bergantian
        const e=eo((m-.12*(2-i))/.75),x=(i-1)*2.0;     // kemajuan datang dan letak akhirnya
        q.position.set(lerp(-6.5,x,e),0,-.95);         // meluncur dari kiri
        q.rotation.z=(1-e)*.05+Math.sin(t*1.7+i)*.008; // bergoyang sedikit
        q.visible=q.position.x>-3.6                    // sembunyi sebelum masuk ruang
      });                                              // akhir dari: lori utama datang bergantian
      mb.rotation.y=Math.sin(t*.9)*.3;                 // Mbah menoleh kanan kiri
      mb.tangan[1].rotation.z=-.35-Math.max(0,Math.sin(t*1.4))*1.5; // Mbah melambai
      kedip(mb.mata,t);                                // Mbah berkedip
      ps.rotation.y=Math.sin(t*.9)*.45;                // perisai berputar bolak balik
      ps.position.y=1.68+Math.sin(t*1.5)*.05;          // perisai mengambang
      pn.forEach((q,i)=>q.scale.y=Math.max(.03,([.95,.9,.68][i]+Math.sin(t*2+i)*.05)*m)); // batang grafik tumbuh
      kc.forEach((q,i)=>{                              // lori kecil di belakang
        const u=((t*.09+i*.5)%1);                      // kemajuan jalannya
        q.position.set(lerp(3.6,-3.6,u),0,-2.2);       // berjalan dari kanan ke kiri
        q.visible=Math.abs(q.position.x)<3.05          // sembunyi di luar ruang
      })                                               // akhir dari: lori kecil di belakang
    }}                                                 // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                    // akhir dari: membangun isi ruang ini
}                                                      // akhir dari: ruang 5

// 5. pendidikan dan sertifikat
export const belajar={                          // ruang 6: tempat belajar, untuk bagian "Pendidikan"
  dind:'#c9bfd0',                               // warna dinding: ungu muda
  lant:'#7d6a84',                               // warna lantai: abu abu
  kayu:'#8a7391',                               // warna tiang kayu: abu abu
  buat({g,c,n,mat,R,t}){                        // membangun isi ruang ini
    const D=BERANDA.belajar.pigura, w=[O,B,Y,H] // teks pigura dari isi/beranda.js dan warna bingkainya
    const fr=D.map((q,i)=>{                     // untuk tiap pigura
      const gg=new THREE.Group();               // wadah benda
      // ↓ bingkai pigura: balok bersudut bulat sesuai pilihan: lebar 1,42, tinggi 1,06, tebal 0,08, lalu digabung jadi satu benda
      gg.add(new Cetak().bulat(1.42,1.06,.08,.03,w[i]).jadi(mat));
      const l=papan(1.26,.9,420,(x,W,Hh)=>{ // kertas pigura
        x.fillStyle=C;                      // warna isi: krem
        x.fillRect(0,0,W,Hh);               // kotak berwarna: kiri, atas, lebar, tinggi
        x.strokeStyle=w[i];                 // warna garis tepi sesuai piguranya
        x.lineWidth=6;                      // tebal garis
        x.strokeRect(16,16,W-32,Hh-32);     // garis kotak: kiri, atas, lebar, tinggi
        x.fillStyle=H;                      // warna isi: biru kehijauan tua
        x.textAlign='center';               // tulisan rata tengah
        x.font=`400 84px ${JUDUL}`;         // tebal, ukuran, dan jenis huruf
        x.fillText(q[0],W/2,128);           // baris pertama pigura
        x.font=`700 34px ${HURUF}`;         // tebal, ukuran, dan jenis huruf
        x.fillText(q[1],W/2,186,W-60);      // baris kedua pigura
        x.fillStyle='#c9bda3';              // warna isi: cokelat muda
        x.fillRect(W*.22,214,W*.56,9);      // garis hiasan: kotak berwarna: kiri, atas, lebar, tinggi
        x.fillRect(W*.3,236,W*.4,9);        // garis hiasan: kotak berwarna: kiri, atas, lebar, tinggi
        x.fillStyle=w[i];                   // warna cap sesuai piguranya
        x.beginPath();                      // mulai bentuk baru
        x.arc(W-66,Hh-60,22,0,7);           // lingkaran: letak tengah dan jari jarinya
        x.fill()                            // isi warnanya
      });                                   // akhir dari: kertas pigura
      l.lukis(1);                           // gambar papannya sekali
      l.position.z=.045;                    // letak depan belakang l: 0,045
      gg.add(l);                            // pasang l ke gg
      gg.position.set((i%2?.95:-.75)+(i>1?-.05:0)-.25*(i%2?0:1),i<2?3.25:1.95,-2.7); // dua baris dua kolom
      g.add(gg);                            // pasang gg ke ruang
      return gg                             // kembalikan bendanya
    })                                      // akhir dari: untuk tiap pigura
    // tumpuk buku dan toga
    const bk=[[1.5,.24,O],[1.36,.2,C],[1.45,.22,B],[1.2,.18,Y]]; // empat buku besar: lebar, tebal, warna
    let y=.0;           // tinggi tumpukan
    bk.forEach((b,i)=>{ // untuk tiap buku
      // ↓ sampul buku: balok bersudut bulat sesuai pilihan: lebar b[0], tinggi b[1], tebal 1. Letak: kiri 2,1, tinggi y+b[1]/2, mundur 1,1
      c.bulat(b[0],b[1],1.0,.04,b[2],-2.1,y+b[1]/2,-1.1,(i%2?.1:-.08))
        // ↓ halaman buku: balok bersudut bulat krem: lebar b[0]*.96, tinggi b[1]*.62, tebal 0,98. Letak: kiri 2,06, tinggi y+b[1]/2, mundur 1,07
        .bulat(b[0]*.96,b[1]*.62,.98,.02,'#efe8d6',-2.06,y+b[1]/2,-1.07,(i%2?.1:-.08));
      y+=b[1]                   // tambah tinggi tumpukan
    });                         // akhir dari: untuk tiap buku
    const tg=new THREE.Group(); // topi wisuda
    tg.add(new Cetak()          // benda baru yang disusun dari potongan di bawah ini
      // ↓ bagian kepala topi: tabung biru kehijauan tua: jari jari 0,42, panjang 0,3. Letak: naik 0,15
      .sil(.42,.3,H,0,.15,0,0,0,.4,24)
      // ↓ papan atas topi: balok biru kehijauan tua: lebar 1,25, tinggi 0,06, tebal 1,25. Letak: naik 0,34
      .kotak(1.25,.06,1.25,H,0,.34,0,Math.PI/4)
      .bola(.05,Y,0,.4,0) // kancing topi: bola cokelat muda: jari jari 0,05. Letak: naik 0,4
      // ↓ tali topi: tabung cokelat muda: jari jari 0,012, panjang 0,62. Letak: kanan 0,3, naik 0,39, maju 0,3
      .sil(.012,.62,Y,.3,.39,.3,Math.PI/2,-.0,.012,6)
      // ↓ rumbai topi: tabung cokelat muda: jari jari 0,05, panjang 0,24. Letak: kanan 0,52, naik 0,22, maju 0,52
      .sil(.05,.24,Y,.52,.22,.52,0,0,.07,8)
      .jadi(mat));                    // gabungkan semua potongan jadi satu benda
    tg.position.set(-2.1,y+.02,-1.1); // letak tg: kiri 2,1, tinggi y+.02, mundur 1,1
    g.add(tg)                         // pasang tg ke ruang
    // gulungan ijazah dan lampu meja
    const gu=new Cetak()                               // gulungan ijazah
      .sil(.13,1.0,'#ffffff',0,0,0,0,Math.PI/2,.13,18) // gulungan kertas: tabung putih: jari jari 0,13, panjang 1
      .sil(.14,.16,O,0,0,0,0,Math.PI/2,.14,18)         // pita gulungan: tabung merah bata: jari jari 0,14, panjang 0,16
      .jadi(mat);                                      // gabungkan semua potongan jadi satu benda
    gu.position.set(-.3,.16,-.75);                     // letak gu: kiri 0,3, naik 0,16, mundur 0,75
    gu.rotation.y=.35;                                 // putar ke samping: gu
    g.add(gu)                                          // pasang gu ke ruang
    const o=chandra(mat);                              // orang bernama Chandra
    o.scale.setScalar(1.12);                           // besar o: 1,12 kali ukuran asli
    o.position.set(1.55,.02,-1.2);                     // letak o: kanan 1,55, naik 0,02, mundur 1,2
    g.add(o);                                          // pasang o ke ruang
    const bu=new Cetak()                               // buku yang dibaca
      // ↓ sampul buku: balok bersudut bulat merah bata: lebar 0,46, tinggi 0,05, tebal 0,36. Letak: kiri 0,24
      .bulat(.46,.05,.36,.02,O,-.24,0,0,0,0,.18)
      // ↓ sampul buku: balok bersudut bulat merah bata: lebar 0,46, tinggi 0,05, tebal 0,36. Letak: kanan 0,24
      .bulat(.46,.05,.36,.02,O,.24,0,0,0,0,-.18)
      // ↓ halaman buku: balok bersudut bulat putih: lebar 0,42, tinggi 0,03, tebal 0,32. Letak: kiri 0,23, naik 0,035
      .bulat(.42,.03,.32,.01,'#ffffff',-.23,.035,0,0,0,.18)
      // ↓ halaman buku: balok bersudut bulat putih: lebar 0,42, tinggi 0,03, tebal 0,32. Letak: kanan 0,23, naik 0,035
      .bulat(.42,.03,.32,.01,'#ffffff',.23,.035,0,0,0,-.18)
      .jadi(mat);                              // gabungkan semua potongan jadi satu benda
    bu.position.set(0,.92,.5);                 // letak bu: naik 0,92, maju 0,5
    bu.rotation.x=.5;                          // miring ke depan atau belakang: bu
    o.add(bu);                                 // dipegang orangnya
    for(const q of o.tangan)q.rotation.x=-1.05 // kedua tangan memegang buku
    // ↓ simbol matematika yang melayang dari buku. Ganti hurufnya kalau mau simbol lain
    const hr=[...'Σπ∫xR²'].map((s,i)=>{const l=teks(s,.7,.7,'#ffffff');g.add(l);return l})
    return {langkah({t,m}){                                // gerakan di ruang ini, dijalankan tiap bingkai gambar
      fr.forEach((q,i)=>{                                  // untuk tiap pigura
        const e=eback((m*1.35-.13*i));                     // muncul bergantian
        q.rotation.y=(1-clamp(e))*-1.6;                    // berputar saat muncul
        q.rotation.z=Math.sin(t*.9+i*1.7)*.018;            // bergoyang sedikit
        q.scale.setScalar(Math.max(.001,e))                // membesar saat muncul
      });                                                  // akhir dari: untuk tiap pigura
      tg.position.y=y+.02+Math.max(0,Math.sin(t*1.3))*.32; // topi wisuda melompat
      tg.rotation.y=t*.6;                                  // topi wisuda berputar
      o.position.y=.02+Math.sin(t*1.7)*.012;               // orangnya bernapas naik turun
      o.rotation.y=-.3+Math.sin(t*.5)*.08                  // menoleh pelan
      hr.forEach((q,i)=>{                                  // untuk tiap simbol
        const u=(t*.12+i/6)%1;                             // kemajuan naiknya
        q.position.set(2.42+Math.sin(i*2.1+u*4)*.26,1.45+u*2.5,-.6); // naik dari buku
        q.scale.setScalar(Math.sin(u*Math.PI)*.8*m+.001);  // muncul lalu mengecil
        q.material.opacity=.85                             // sedikit tembus pandang
      })                                                   // akhir dari: untuk tiap simbol
    }}                                                     // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                        // akhir dari: membangun isi ruang ini
}                                                          // akhir dari: ruang 6

// 6. memilih lantai
export const lantai={          // ruang 7: tombol lift, untuk memilih halaman berikutnya
  dind:'#a9bfb6',              // warna dinding: hijau muda
  lant:'#5f7f7a',              // warna lantai: biru kehijauan
  buat({g,c,n,mat,nyala,R,t}){ // membangun isi ruang ini
    // panel tombol besar
    // ↓ panel tombol: 2 potongan: balok bersudut bulat biru kehijauan tua, balok bersudut bulat biru kehijauan tua
    c.bulat(2.35,3.5,.22,.12,H,-1.55,2.05,-2.2).bulat(2.1,3.25,.05,.08,'#38606a',-1.55,2.05,-2.08);
    const w=[O,Y,B], nm=HALAMAN.slice(1)  // warna tombol dan nama halamannya
    const tb=nm.map((q,i)=>{              // untuk tiap halaman
      const gg=new THREE.Group();         // wadah benda
      gg.add(new Cetak()                  // benda baru yang disusun dari potongan di bawah ini
        .tambah(new THREE.CylinderGeometry(.3,.3,.16,30),C,0,0,0,Math.PI/2) // badan tombol: tabung krem yang dibentuk khusus
        .cincin(.3,.04,'#d5dcdb',0,0,.06) // tepi tombol: cincin abu abu terang: jari jari 0,3, tebal 0,04. Letak: maju 0,06
        .jadi(mat));                      // gabungkan semua potongan jadi satu benda
      // ↓ lingkaran yang menyala
      const ny=new THREE.Mesh(new THREE.CircleGeometry(.25,30),new THREE.MeshBasicMaterial({color:w[i],transparent:true}));
      ny.position.z=.09;                      // letak depan belakang ny: 0,09
      gg.add(ny);                             // pasang ny ke gg
      const pa=label('',{                     // gambar panah di tombol
        w:.3,                                 // lebar
        h:.3,                                 // tinggi
        px:96,                                // ketajaman gambar
        gambar:(x,W)=>{                       // gambar panahnya
          x.strokeStyle='#fff';               // warna garis: putih
          x.lineWidth=12;                     // tebal garis
          x.lineCap=x.lineJoin='round';       // ujung garis membulat
          x.beginPath();                      // mulai bentuk baru
          x.moveTo(W*.26,W*.4);               // garis panah ke bawah
          x.lineTo(W*.5,W*.64);               // garis panah ke bawah
          x.lineTo(W*.74,W*.4);               // garis panah ke bawah
          x.stroke()                          // gambar garisnya
        }                                     // akhir dari: gambar panahnya
      });                                     // akhir dari: gambar panah di tombol
      pa.position.z=.1;                       // letak depan belakang pa: 0,1
      gg.add(pa);                             // pasang pa ke gg
      const l=papan(1.55,.42,500,(x,w,h)=>{   // nama halaman di samping tombol
        x.fillStyle=C;                        // warna isi: krem
        x.font=`400 70px ${JUDUL}`;           // tebal, ukuran, dan jenis huruf
        x.textBaseline='middle';              // tulisan di tengah tinggi
        x.fillText(t(q.nama),4,h*.54)         // tulis nama halamannya sesuai bahasa
      });                                     // akhir dari: nama halaman di samping tombol
      l.lukis(1);                             // gambar papannya sekali
      l.position.set(1.18,0,.02);             // letak l: kanan 1,18, maju 0,02
      gg.add(l);                              // pasang l ke gg
      gg.position.set(-2.32,3.02-i*.98,-2.0); // letak gg: kiri 2,32, tinggi 3.02-i*.98, mundur 2
      g.add(gg);                              // pasang gg ke ruang
      gg.ny=ny;                               // simpan lampunya supaya bisa dinyalakan
      return gg                               // kembalikan bendanya
    })                                        // akhir dari: untuk tiap halaman
    // maket tiga lantai
    const mx=1.55;            // letak maket gedung
    for(let i=0;i<3;i++){     // tiga lantai maket
      const y=.35+(2-i)*1.22; // tinggi lantai
      // ↓ lantai: balok bersudut bulat sesuai pilihan: lebar 1,9, tinggi 0,12, tebal 1,5. Letak: kanan kiri mx, tinggi y, mundur 1,5
      c.bulat(1.9,.12,1.5,.04,w[i],mx,y,-1.5)
        // ↓ dinding belakang, warna muda dari warna lantainya
        .kotak(1.9,1.1,.08,new THREE.Color(w[i]).lerp(new THREE.Color('#ffffff'),.55).getStyle(),mx,y+.6,-2.2)
    } // akhir dari: tiga lantai maket
    // ↓ atap maket: balok bersudut bulat biru kehijauan tua: lebar 1,9, tinggi 0,12, tebal 1,5. Letak: kanan kiri mx, naik 4, mundur 1,5
    c.bulat(1.9,.12,1.5,.04,H,mx,4.0,-1.5)
      // ↓ tiang maket: balok merah bata: lebar 0,09, tinggi 3,7, tebal 0,09. Letak: kanan kiri mx-.9, naik 2,15, mundur 0,82
      .kotak(.09,3.7,.09,K,mx-.9,2.15,-.82)
      // ↓ tiang maket: balok merah bata: lebar 0,09, tinggi 3,7, tebal 0,09. Letak: kanan kiri mx+.55, naik 2,15, mundur 0,82
      .kotak(.09,3.7,.09,K,mx+.55,2.15,-.82);
    // ↓ rel lift maket: 2 potongan: balok cokelat muda, balok cokelat muda
    for(const z of[-.85,-1.5])c.kotak(.04,3.7,.04,Y,mx+.93,2.2,z).kotak(.04,3.7,.04,Y,mx+1.32,2.2,z)
    const l1=laptop(mat,'mbah-landing',.42);     // laptop kecil di lantai Proyek
    l1.position.set(mx-.5,.35+2*1.22+.07,-1.35); // letak l1: kanan kiri mx-.5, tinggi .35+2*1.22+.07, mundur 1,35
    l1.rotation.y=.3;                            // putar ke samping: l1
    g.add(l1);                                   // pasang l1 ke ruang
    // ↓ perisai kecil di lantai Proyek
    const ps=new THREE.Mesh(perisai(.5,.1),new THREE.MeshStandardMaterial({color:B,roughness:.5}));
    ps.position.set(mx+.3,3.25,-1.4);   // letak ps: kanan kiri mx+.3, naik 3,25, mundur 1,4
    g.add(ps)                           // pasang ps ke ruang
    const pl=new Cetak()                // piala di lantai Pengalaman
      .sil(.13,.2,Y,0,.1,0,0,0,.18,16)  // kaki piala: tabung cokelat muda: jari jari 0,13, panjang 0,2. Letak: naik 0,1
      .sil(.04,.2,Y,0,.28,0,0,0,.04,8)  // leher piala: tabung cokelat muda: jari jari 0,04, panjang 0,2. Letak: naik 0,28
      .bola(.2,Y,0,.48,0,.9,16)         // mangkuk piala: bola cokelat muda: jari jari 0,2. Letak: naik 0,48
      .cincin(.1,.025,Y,-.2,.52,0)      // gagang piala: cincin cokelat muda: jari jari 0,1, tebal 0,025. Letak: kiri 0,2, naik 0,52
      .cincin(.1,.025,Y,.2,.52,0)       // gagang piala: cincin cokelat muda: jari jari 0,1, tebal 0,025. Letak: kanan 0,2, naik 0,52
      .jadi(mat);                       // gabungkan semua potongan jadi satu benda
    pl.position.set(mx-.45,1.63,-1.35); // letak pl: kanan kiri mx-.45, naik 1,63, mundur 1,35
    g.add(pl);                          // pasang pl ke ruang
    // ↓ koper dan gagangnya: 2 potongan: balok bersudut bulat merah bata, cincin merah bata, lalu digabung jadi satu benda
    const kp=new Cetak().bulat(.42,.3,.16,.05,K,.15,1.8,-1.35).cincin(.09,.02,K,.15,1.98,-1.35).jadi(mat);
    kp.position.x=mx;                                   // letak kanan kiri kp
    g.add(kp)                                           // pasang kp ke ruang
    const ik=['gmail','linkedin','github'].map((q,i)=>{ // tiga koin kontak di lantai Kontak
      const gg=new THREE.Group();                       // wadah benda
      // ↓ satu koin: tabung sesuai pilihan yang dibentuk khusus, lalu digabung jadi satu benda
      gg.add(new Cetak().tambah(new THREE.CylinderGeometry(.21,.21,.07,24),[O,C,Y][i],0,0,0,Math.PI/2).jadi(mat));
      const l=logo(q,.28,[ '#fff',H,H][i]);   // logo di koin
      l.position.z=.038;                      // letak depan belakang l: 0,038
      gg.add(l);                              // pasang l ke gg
      gg.position.set(mx-.62+i*.47,.72,-1.3); // letak gg: kanan kiri mx-.62+i*.47, naik 0,72, mundur 1,3
      g.add(gg);                              // pasang gg ke ruang
      return gg                               // kembalikan bendanya
    })                                        // akhir dari: tiga koin kontak di lantai Kontak
    const li=new Cetak()                      // lift kecil berisi orang
      .kotak(.36,.04,.5,O,0,0,0)              // lantai lift: balok merah bata: lebar 0,36, tinggi 0,04, tebal 0,5
      .kotak(.36,.04,.5,O,0,.62,0)            // atap lift: balok merah bata: lebar 0,36, tinggi 0,04, tebal 0,5. Letak: naik 0,62
      // ↓ tiang lift: balok cokelat muda: lebar 0,03, tinggi 0,62, tebal 0,03. Letak: kiri 0,16, naik 0,31, maju 0,23
      .kotak(.03,.62,.03,Y,-.16,.31,.23)
      // ↓ tiang lift: balok cokelat muda: lebar 0,03, tinggi 0,62, tebal 0,03. Letak: kanan 0,16, naik 0,31, maju 0,23
      .kotak(.03,.62,.03,Y,.16,.31,.23)
      .bola(.09,'#d9a077',0,.38,0) // kepala orang: bola cokelat muda: jari jari 0,09. Letak: naik 0,38
      .bola(.1,Y,0,.42,0,.7)       // helm orang: bola cokelat muda: jari jari 0,1. Letak: naik 0,42
      // ↓ badan orang: balok bersudut bulat krem: lebar 0,2, tinggi 0,26, tebal 0,16. Letak: naik 0,16
      .bulat(.2,.26,.16,.05,C,0,.16,0)
      .jadi(mat);                                            // gabungkan semua potongan jadi satu benda
    li.position.set(mx+1.13,.4,-1.17);                       // letak li: kanan kiri mx+1.13, naik 0,4, mundur 1,17
    g.add(li)                                                // pasang li ke ruang
    return {langkah({t,m}){                                  // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const u=(t*.22)%3,k=Math.floor(u),fr=u-k;              // lantai yang sedang dituju lift
      const y=[2.8,1.58,.36];                                // tinggi ketiga lantai
      const a=y[k],b=y[(k+1)%3];                             // lantai asal dan lantai tujuan
      li.position.y=lerp(a,b,eio(clamp((fr-.45)/.5)));       // lift berhenti sebentar lalu pindah
      const kk=fr>.7?(k+1)%3:k;                              // tombol yang menyala
      tb.forEach((q,i)=>{                                    // untuk tiap tombol
        const on=i===kk;                                     // benar kalau tombol ini menyala
        q.ny.material.opacity=on?1:.55;                      // terang tombol
        const s=on?1.1:1;                                    // yang menyala sedikit lebih besar
        q.scale.lerp(new THREE.Vector3(s,s,s),.15);          // berubah besar secara halus
        q.position.x=lerp(-4,-2.32,eo((m-.1*i)/.8));         // masuk dari kiri
        q.visible=m>.05*i                                    // sembunyi sebelum masuk
      });                                                    // akhir dari: untuk tiap tombol
      ps.rotation.y=t*.9;                                    // perisai berputar
      pl.rotation.y=t*.8;                                    // piala berputar
      ik.forEach((q,i)=>{q.rotation.y=Math.sin(t*1.2+i)*.5}) // koin bergoyang kanan kiri
    }}                                                       // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                          // akhir dari: membangun isi ruang ini
}                                                            // akhir dari: ruang 7
