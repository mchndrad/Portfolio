// BERKAS INI: judul 3D dan gerakannya. Nama besar di landing page bukan di sini, lihat nama.js
// Huruf timbul: tiap huruf di judul adalah benda 3D sungguhan yang keluar dari dinding tanah.
// Tempat dan ukurannya mengikuti tulisan biasa di halaman, jadi tetap rapi di semua layar.
import {THREE,GLIF,GAYA,HURUF_ID,UKURAN,JUDUL,acak,clamp,TINGGI} from './inti.js' // alat dasar 3D dan data font
import {bentukGlif} from './alat.js' // pembuat bentuk huruf
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js' // penggabung titik supaya permukaannya halus

const simpan=new Map()                   // simpanan bentuk huruf supaya tidak dibuat dua kali
function geometri(c){                    // membuat bentuk 3D satu huruf
  const k=HURUF_ID+c;                    // nama simpanannya
  if(simpan.has(k))return simpan.get(k); // pakai yang tersimpan kalau ada
  const g=GLIF?.[c];                     // data bentuk hurufnya
  let q=null                             // hasilnya, awalnya kosong
  if(g&&g.d.length){                     // kalau hurufnya punya bentuk
    const G=GAYA,b=G.lebar??.05,t=G.tinggi??.085,sg=G.sudut??6; // gaya dari huruf.js: lebar tepi, tinggi tepi, kehalusan
    // ↓ jadikan huruf datar menjadi tebal dengan tepi melengkung
    q=new THREE.ExtrudeGeometry(bentukGlif(g.d,1),{depth:G.tebal??.1,bevelEnabled:true,bevelSize:b,bevelOffset:-b*.8,bevelThickness:t,bevelSegments:sg,curveSegments:G.datar?4:9})
    // huruf bulat dihaluskan, huruf papan dan batu dibiarkan bersudut
    if(sg>3){                      // untuk huruf yang tepinya halus
      q.deleteAttribute('uv');     // buang data gambar tempel
      q.deleteAttribute('normal'); // buang arah cahaya yang lama
      q=mergeVertices(q,1e-4);     // satukan titik yang berhimpit
      q.computeVertexNormals()     // hitung ulang arah cahaya supaya mulus
    }                              // akhir dari: untuk huruf yang tepinya halus
    q.computeBoundingBox();        // ukur besar hurufnya
    const m=q.boundingBox,x=(m.min.x+m.max.x)/2,y=(m.min.y+m.max.y)/2; // titik tengahnya
    q.translate(-x,-y,t);          // pindahkan titik tengah ke 0
    q.userData={x,y}               // ingat geserannya
  }                                // akhir dari: kalau hurufnya punya bentuk
  simpan.set(k,q);                 // simpan
  return q                         // kembalikan hasilnya
}                                  // akhir dari: membuat bentuk 3D satu huruf

// warna atas dan bawah dicampur halus, seperti tanah liat yang kena lampu
const bahanGradasi=(atas,bawah)=>{ // bahan huruf dengan dua warna, atas dan bawah
  // ↓ kekasaran, logam, dan permukaan bersudut dari huruf.js
  const m=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:GAYA.kilap??.42,metalness:GAYA.logam??0,flatShading:!!GAYA.datar});
  const u={atas:{value:new THREE.Color(atas)},bawah:{value:new THREE.Color(bawah)}} // kedua warnanya
  m.onBeforeCompile=s=>{         // sisipkan warna itu ke program kartu grafis
    Object.assign(s.uniforms,u); // kirim warnanya
    // ↓ catat tinggi tiap titik huruf
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vT;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvT=position.y;'); // tinggi diambil dari posisinya
    // ↓ terima tinggi dan kedua warna
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vT; uniform vec3 atas; uniform vec3 bawah;')
      // ↓ campur dari warna bawah ke warna atas
      .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mix(bawah,atas,smoothstep(-.42,.36,vT));')
      // ↓ tambah sedikit terang supaya tetap jelas di tempat gelap
      .replace('#include <opaque_fragment>','outgoingLight=outgoingLight*.8+diffuseColor.rgb*.3;\n#include <opaque_fragment>')
  }                                                       // akhir dari: sisipkan warna itu ke program kartu grafis
  m.customProgramCacheKey=()=>'gradasi'+(GAYA.datar?1:0); // nama program supaya bisa dipakai ulang
  return m                                                // kembalikan bahannya
}                                                         // akhir dari: bahan huruf dengan dua warna, atas dan bawah

export const TANAH_LIAT={           // warna cadangan kalau font tidak punya warna sendiri
  beranda:['#fff3d6','#dba85f'],    // bawah tanah di Beranda: atas lalu bawah
  proyek:['#fff3d6','#dba85f'],     // halaman Proyek: atas lalu bawah
  pengalaman:['#ffeed8','#d9966a'], // halaman Pengalaman: atas lalu bawah
  kontak:['#fff3d6','#d9ab64']      // halaman Kontak: atas lalu bawah
}                                   // akhir dari: warna cadangan kalau font tidak punya warna sendiri

export class JudulTimbul{     // semua judul 3D di satu halaman
  constructor(D,S,hal){       // dijalankan saat halaman dimuat
    this.D=D;                 // dunia 3D
    this.S=S;                 // catatan keadaan
    this.hal=hal;             // nama halaman
    this.g=new THREE.Group(); // wadah semua huruf
    D.sc.add(this.g);         // masukkan ke panggung
    this.l=[];                // daftar judul
    this.b={};                // simpanan bahan
    const R=acak(5)           // pembuat angka acak
    // serpihan batu yang rontok waktu huruf keluar dari dinding
    this.n=46; // jumlah serpihan batu
    // ↓ data tiap serpihan: sisa waktu, letak, kecepatan, putaran, besar
    this.pc=[...Array(this.n)].map(()=>({u:0,p:new THREE.Vector3(),v:new THREE.Vector3(),q:new THREE.Euler(R()*6,R()*6,R()*6),s:0}));
    // ↓ bentuk dan warna serpihan
    this.im=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:hal==='pengalaman'?'#a08478':'#7fa0a3',roughness:.9,flatShading:true}),this.n);
    this.im.frustumCulled=false; // selalu digambar
    this.im.visible=false;       // sembunyi dulu
    this.ip=0;                   // giliran serpihan berikutnya
    D.sc.add(this.im);           // masukkan ke panggung
    this._o=new THREE.Object3D() // alat bantu hitung letak
  }                              // akhir dari: dijalankan saat halaman dimuat
  // ↓ memilih warna judul untuk halaman k. Diubah di huruf.js, bagian tanah
  bahan(k){ return this.b[k]??=bahanGradasi(...GAYA.tanah||TANAH_LIAT[k]) }
  // baca letak huruf dari halaman, lalu taruh huruf 3D persis di tempatnya
  susun(seksi){                                            // menyusun huruf 3D tepat di atas teks judulnya
    const D=this.D,S=this.S,lama=this.l;                   // dunia, keadaan, dan susunan lama
    this.l=[];                                             // kosongkan daftar
    this.g.clear();                                        // kosongkan wadah
    lama.forEach(q=>{                                      // buang bayangan lama
      q.by?.material.map.dispose();                        // buang gambarnya
      q.by?.geometry.dispose();                            // buang bentuknya
      q.by?.material.dispose()                             // buang bahannya
    });                                                    // akhir dari: buang bayangan lama
    const ukur=document.createElement('canvas').getContext('2d'); // kuas untuk mengukur huruf
    ukur.font=`100px ${JUDUL}`;                            // pakai font judul
    const um=ukur.measureText('H'),naik=(um.fontBoundingBoxAscent-um.fontBoundingBoxDescent)/200 // tinggi garis dasar huruf
    seksi.forEach((q,i)=>{                                 // untuk tiap ruang
      const el=[...q.el.querySelectorAll('.timbul .hrf')]; // semua huruf timbul di judulnya
      if(!el.length||(D.permukaan&&i===0))return;          // lewati kalau tidak ada, atau kalau ini nama besar (lihat nama.js)
      const o=q.l.getBoundingClientRect(),                 // letak ruang di layar
        dulu=lama.find(w=>w.i===i),                        // susunan lama ruang ini
        huruf=[];                                          // daftar huruf baru
      let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9                    // batas kiri, atas, kanan, dan bawah judul
      el.forEach((e,n)=>{                                  // untuk tiap huruf
        const c=e.textContent,geo=geometri(c);             // hurufnya dan bentuk 3D-nya
        if(!geo)return;                                    // lewati spasi
        const r=e.getBoundingClientRect(),                 // letak huruf di layar
          fs=parseFloat(getComputedStyle(e).fontSize),     // ukuran hurufnya
          px=r.left-o.left,                                // jarak dari kiri
          py=r.top-o.top+r.height/2+naik*fs,               // tinggi garis dasarnya
          em=fs*UKURAN,                                    // ukuran 3D-nya
          u=geo.userData,                                  // geseran titik tengahnya
          pc=D.keDunia(i,px+u.x*em,py-u.y*em),             // letaknya di dunia 3D
          sk=em/S.h*TINGGI                                 // besarnya di dunia 3D
        const m=new THREE.Mesh(geo,this.bahan(this.hal));  // buat hurufnya dengan warna yang sesuai
        m.position.copy(pc);                               // taruh di tempatnya
        this.g.add(m);                                     // masukkan ke wadah
        const d=dulu?.huruf.length===el.length?dulu.huruf[n]:null; // lanjutkan dari keadaan lama kalau jumlah hurufnya sama
        // ↓ catat semua data huruf ini
        huruf.push({m,x:pc.x,y:pc.y,sk,c,px,py,fs,p:d?d.p:0,v:0,t:d?d.t:0,tunda:0,d:0,r:Math.sin(n*12.9)*.5});
        x0=Math.min(x0,px);            // perbarui batas kiri
        x1=Math.max(x1,px+r.width);    // perbarui batas kanan
        y0=Math.min(y0,r.top-o.top);   // perbarui batas atas
        y1=Math.max(y1,r.bottom-o.top) // perbarui batas bawah
      })                               // akhir dari: untuk tiap huruf
      if(!huruf.length)return          // berhenti kalau tidak ada huruf
      // bayangan lembut di dinding
      // ↓ siapkan kanvas untuk bayangan lembut
      const pd=huruf[0].fs*.5,sc=Math.min(1,900/(x1-x0+pd*2)),k=document.createElement('canvas');
      k.width=Math.ceil((x1-x0+pd*2)*sc);  // lebar kanvas
      k.height=Math.ceil((y1-y0+pd*2)*sc); // tinggi kanvas
      const x=k.getContext('2d');          // kuasnya
      x.scale(sc,sc);                      // sesuaikan besarnya
      x.font=`${huruf[0].fs}px ${JUDUL}`;  // font bayangan
      x.fillStyle='#000';                  // warna dasar
      x.shadowColor='rgba(8,20,26,.95)';   // warna bayangan
      x.shadowBlur=huruf[0].fs*.2*sc;      // seberapa buram bayangannya
      x.shadowOffsetX=5000*sc;             // hanya bayangannya yang terlihat
      for(let u=0;u<2;u++)huruf.forEach(h=>x.fillText(h.c,h.px-x0+pd-5000,h.py-y0+pd)) // gambar dua kali supaya lebih pekat
      const tx=new THREE.CanvasTexture(k); // jadikan gambar tempel
      tx.colorSpace=THREE.SRGBColorSpace;  // warna mengikuti layar biasa
      const a=D.keDunia(i,x0-pd,y0-pd),b=D.keDunia(i,x1+pd,y1+pd); // sudut kiri atas dan kanan bawah bayangan
      // ↓ bidang bayangan, awalnya tidak terlihat
      const by=new THREE.Mesh(new THREE.PlaneGeometry(b.x-a.x,a.y-b.y),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,opacity:0}));
      by.position.set((a.x+b.x)/2+huruf[0].sk*.045,(a.y+b.y)/2-huruf[0].sk*.1,.022); // letaknya sedikit di kanan bawah huruf
      by.renderOrder=2;                    // digambar setelah tanah
      this.g.add(by)                       // masukkan ke wadah
      this.l.push({                        // catat judul ini
        i,                                 // nomor ruang
        huruf,                             // daftar hurufnya
        by,                                // bayangannya
        kiri:by.position.x-(b.x-a.x)/2,    // tepi kiri bayangan
        lebar:b.x-a.x,                     // lebar bayangan
        byy:by.position.y,                 // tinggi letak bayangan
        satu:huruf.every(h=>Math.abs(h.py-huruf[0].py)<huruf[0].fs*.3), // benar kalau judulnya hanya satu baris
        ada:dulu?.ada,                     // keadaan terakhirnya
        q                                  // data ruangnya
      })                                   // akhir dari: catat judul ini
    })                                     // akhir dari: untuk tiap ruang
  }                                        // akhir dari: menyusun huruf 3D tepat di atas teks judulnya
  langkah(dt,tenang){                      // menggerakkan judul tiap bingkai gambar
    const S=this.S,P=S.ptr,t=S.t;          // keadaan, kursor, dan waktu
    if(!this.l.length)return;              // berhenti kalau tidak ada judul
    this.D.siapLekat();                    // siapkan hitungan letak
    const o=this._l??=new THREE.Vector3(); // penampung letak huruf
    const w=this._w??=new THREE.Vector3(); // penampung letak kursor
    const jari=P.aktif>0&&!S.tegak;        // benar kalau kursor aktif dan bukan di HP
    if(jari){ const m=this.D.mata(); w.set(P.x*S.L/2,m+P.y*TINGGI/2,0) } // letak kursor di dunia 3D
    for(const q of this.l){                // untuk tiap judul
      const st=q.q.el.dataset.ada, dekat=Math.abs(S.P-q.i)<1.1; // keadaan teksnya, dan benar kalau ruangnya dekat
      let tampak=0                         // jumlah huruf yang sudah terlihat
      if(st!==q.ada){                      // kalau keadaannya berubah
        q.ada=st;                          // catat
        const n=q.huruf.length;            // jumlah huruf
        q.huruf.forEach((h,k)=>{           // untuk tiap huruf
          h.t=st==='ada'?1:0;              // 1 berarti muncul, 0 berarti hilang
          // ↓ waktu tunggu supaya muncul satu per satu
          h.tunda=tenang?0:st==='ada'?.05+k*Math.min(.036,.5/n):k*Math.min(.012,.16/n);
          h.lewat=st==='lewat'                             // menghilang ke arah mana
        });                                                // akhir dari: untuk tiap huruf
        if(st==='ada'&&!tenang)q.rontok=true               // judul bawah tanah menjatuhkan serpihan batu
      }                                                    // akhir dari: kalau keadaannya berubah
      for(const h of q.huruf){                             // untuk tiap huruf
        if(tenang){h.p=h.t;h.v=0}else{                     // gerakan dikurangi: langsung tampil
          if(h.tunda>0)h.tunda-=dt; else if(dt>0){         // tunggu gilirannya
            const n=Math.max(1,Math.ceil(dt/.017)),e=dt/n; // bagi gerakan jadi langkah kecil supaya halus
            for(let a=0;a<n;a++){                          // untuk tiap langkah
              // ↓ bergerak seperti pegas, angka besar berarti lebih cepat
              if(h.t)h.v+=((1-h.p)*165-h.v*14.5)*e;else h.v+=((0-h.p)*210-h.v*29)*e;
              h.p+=h.v*e                                     // perbarui letaknya
            }                                                // akhir dari: untuk tiap langkah
          }                                                  // akhir dari: tunggu gilirannya
        }                                                    // akhir dari: gerakan dikurangi
        const p=h.p,m=h.m;                                   // kemajuan huruf dan bendanya
        m.visible=dekat&&p>.015;                             // sembunyikan yang belum muncul atau jauh
        if(!m.visible)continue;                              // yang tersembunyi tidak perlu dihitung
        tampak+=clamp(p)                                     // tambah hitungan huruf yang terlihat
        let dz=0,rx=0,ry=0;                                  // gerakan karena kursor
        if(jari&&p>.5){                                      // kalau kursor ada
          const ax=w.x-h.x,ay=w.y-h.y,g=Math.exp(-(ax*ax+ay*ay)/(h.sk*h.sk*1.5)); // jarak kursor ke huruf ini
          h.d+=(g-h.d)*(1-Math.exp(-dt*9));                  // makin dekat makin terpengaruh
          rx=-ay/h.sk*.34*h.d;                               // miring atas bawah
          ry=ax/h.sk*.34*h.d                                 // miring kanan kiri
        } else h.d*=Math.exp(-dt*6);                         // kembali normal kalau kursor pergi
        dz=h.d*.34*h.sk                                      // maju ke arah pengunjung
        this.D.lekat(h.x,h.y,o,h.sk*((GAYA.tebal??.1)+(GAYA.tinggi??.085)*2)*.9); // tempelkan ke letak teksnya
        const s=h.sk, idle=tenang?0:Math.sin(t*1.25+h.x*1.7)*.012*s // besar huruf dan gerakan mengambang yang halus
        m.position.set(o.x,o.y+(1-p)*(h.lewat?.5:-.5)*s,-(1-p)*.5*s+dz+idle); // keluar dari dalam tanah
        m.rotation.set(rx+(1-p)*(h.lewat?1:-1)*.9,ry+(1-p)*h.r*.8,0); // berputar sedikit saat keluar
        m.scale.setScalar(s*(.72+.28*Math.min(1.06,p)))      // membesar dari 0,72 ke ukuran penuh
        if(q.rontok&&h.t&&p>.35&&!h.jatuh){                  // saat huruf hampir keluar
          h.jatuh=true;                                      // cukup sekali
          if((q.huruf.indexOf(h)%2)===0)this.lempar(h)       // serpihan jatuh dari setiap huruf kedua
        }                                                    // akhir dari: saat huruf hampir keluar
        if(!h.t)h.jatuh=false                                // siap jatuh lagi lain kali
      }                                                      // akhir dari: untuk tiap huruf
      const u=clamp(tampak/q.huruf.length);                  // seberapa banyak huruf yang sudah tampil
      let r=1,op=u;                                          // lebar dan pekat bayangan
      if(q.satu&&st==='ada'){ r=clamp(u,.02);op=clamp(u*4) } // bayangan memanjang dari kiri
      q.by.visible=dekat&&tampak>.01;                        // tampil hanya kalau ada huruf
      if(q.by.visible){                                      // kalau tampil
        this.D.lekat(q.kiri+q.lebar*r/2,q.byy,o);            // tempelkan ke letak teksnya
        q.by.position.set(o.x,o.y,.022);                     // taruh di tempatnya
        q.by.scale.x=r;                                      // lebarnya
        q.by.material.map.repeat.x=r                         // sesuaikan gambarnya
      }                                                      // akhir dari: kalau tampil
      q.by.material.opacity=op*.62                           // pekat bayangan 0,62
    }                                                        // akhir dari: untuk tiap judul
    // serpihan
    let ada=false;                                         // ada serpihan yang masih jatuh atau tidak
    for(let i=0;i<this.n;i++){                             // untuk tiap serpihan
      const c=this.pc[i];                                  // datanya
      if(c.u>0){                                           // kalau masih punya waktu
        ada=true;                                          // tandai ada
        c.u-=dt;                                           // kurangi waktunya
        c.v.y-=9*dt;                                       // tertarik ke bawah
        c.p.addScaledVector(c.v,dt);                       // pindahkan
        c.q.x+=dt*4;                                       // putar ke depan
        c.q.y+=dt*3                                        // putar ke samping
      }                                                    // akhir dari: kalau masih punya waktu
      this._o.position.copy(c.p);                          // pasang letaknya
      this._o.rotation.copy(c.q);                          // pasang putarannya
      this._o.scale.setScalar(c.u>0?c.s*clamp(c.u*2.2):0); // mengecil lalu hilang
      this._o.updateMatrix();                              // hitung hasilnya
      this.im.setMatrixAt(i,this._o.matrix)                // kirim ke kartu grafis
    }                                                      // akhir dari: untuk tiap serpihan
    this.im.visible=ada;                                   // tampilkan hanya kalau ada yang jatuh
    this.im.instanceMatrix.needsUpdate=true                // perbarui gambarnya
  }                                                        // akhir dari: menggerakkan judul tiap bingkai gambar
  lempar(h){                                               // melempar 3 serpihan dari sebuah huruf
    for(let k=0;k<3;k++){                                  // ulangi 3 kali
      const c=this.pc[this.ip++%this.n];                   // ambil serpihan berikutnya
      c.u=.95+Math.random()*.4;                            // lama jatuhnya, sekitar satu detik
      c.s=h.sk*(.035+Math.random()*.045);                  // besarnya acak
      c.p.set(h.x+(Math.random()-.5)*h.sk*.6,h.y-h.sk*.25*Math.random(),.12); // mulai dari dekat huruf
      c.v.set((Math.random()-.5)*1.6,.7+Math.random()*1.1,1.1+Math.random()*1.2) // kecepatan acak ke segala arah
    }                                                      // akhir dari: ulangi 3 kali
  }                                                        // akhir dari: melempar 3 serpihan dari sebuah huruf
}                                                          // akhir dari: semua judul 3D di satu halaman
