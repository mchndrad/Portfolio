// BERKAS INI: pembuat benda 3D yang dipakai berulang: orang, laptop, HP, mobil, pohon, papan

// ↓ alat dasar 3D, rumus, dan data gambar
import {THREE,kanvas,acak,lerp,clamp,gambarProyek,gambarIkon,JALUR,JUDUL,GLIF,muatGambar} from './inti.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js' // penggabung bentuk dari Three.js
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js' // kotak bersudut bulat dari Three.js
const _m=new THREE.Matrix4(),       // wadah hitungan yang dipakai ulang supaya ringan
  _e=new THREE.Euler(),             // wadah arah
  _q=new THREE.Quaternion(),        // wadah putaran
  _p=new THREE.Vector3(),           // wadah letak
  _s=new THREE.Vector3(),           // wadah besar
  _c=new THREE.Color()              // wadah warna
const simpan=new Map(),             // tempat menyimpan bentuk yang sudah pernah dibuat
  ambil=(k,f)=>{                    // ambil bentuk dari simpanan, atau buat kalau belum ada
    let g=simpan.get(k);            // cari di simpanan
    if(!g){                         // kalau belum ada
      g=f();                        // buat bentuknya
      g=g.index?g.toNonIndexed():g; // samakan jenis datanya supaya bisa digabung
      for(const n in g.attributes)if(n!=='position'&&n!=='normal')g.deleteAttribute(n); // buang data yang tidak dipakai
      simpan.set(k,g)               // masukkan ke simpanan
    }                               // akhir dari: kalau belum ada
    return g                        // kembalikan bentuknya
}                                   // akhir dari: tempat menyimpan bentuk yang sudah pernah dibuat
// ↓ bahan standar: roughness makin besar makin tidak mengilap
export const bahan=(o={})=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:0,...o})
// kumpulkan banyak bentuk jadi satu mesh supaya ringan
export class Cetak{        // Cetak = alat untuk menyusun banyak bentuk jadi satu benda
  constructor(){this.g=[]} // mulai dengan penampung kosong
  // ↓ tambah bentuk: geo, warna, letak x y z, putaran rx ry rz, besar sx sy sz
  tambah(geo,warna,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){
    const g=geo.clone(); // salin bentuknya
    // ↓ atur letak, putaran, dan besarnya
    g.applyMatrix4(_m.compose(_p.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s.set(sx,sy,sz)));
    _c.set(warna);                                          // baca warnanya
    const n=g.attributes.position.count,a=new Float32Array(n*3); // jumlah titik dan tempat warnanya
    for(let i=0;i<n;i++){a[i*3]=_c.r;a[i*3+1]=_c.g;a[i*3+2]=_c.b} // isi warna di semua titik
    g.setAttribute('color',new THREE.BufferAttribute(a,3)); // pasang warnanya ke bentuk
    this.g.push(g);                                         // masukkan ke penampung
    return this                                             // supaya bisa disambung terus dengan titik
  }                                                         // akhir dari: tambah bentuk
  // ↓ kotak: lebar, tinggi, tebal, warna, letak x y z, putaran
  kotak(w,h,d,c,x=0,y=0,z=0,ry=0,rx=0,rz=0){ return this.tambah(ambil('k',()=>new THREE.BoxGeometry(1,1,1)),c,x,y,z,rx,ry,rz,w,h,d) }
  bulat(w,h,d,r,c,x=0,y=0,z=0,ry=0,rx=0,rz=0){ // kotak bersudut bulat: lebar, tinggi, tebal, bulat sudut, warna, letak, putaran
    // ↓ ambil bentuknya lalu tambahkan
    return this.tambah(ambil(`b${w.toFixed(2)},${h.toFixed(2)},${d.toFixed(2)},${r}`,()=>new RoundedBoxGeometry(w,h,d,2,r)),c,x,y,z,rx,ry,rz)
  } // akhir dari: kotak bersudut bulat
  // ↓ tabung: jari jari bawah, tinggi, warna, letak, putaran, jari jari atas, kehalusan
  sil(r,h,c,x=0,y=0,z=0,rx=0,rz=0,r2=r,n=18){
    // ↓ ambil bentuknya lalu tambahkan
    return this.tambah(ambil(`s${(r2/r).toFixed(2)},${n}`,()=>new THREE.CylinderGeometry(1,r2/r,1,n)),c,x,y,z,rx,0,rz,r,h,r)
  }                                // akhir dari: tabung
  bola(r,c,x=0,y=0,z=0,sy=1,n=14){ // bola: jari jari, warna, letak, gepeng (sy), kehalusan
    // ↓ ambil bentuknya lalu tambahkan
    return this.tambah(ambil('o'+n,()=>new THREE.SphereGeometry(1,n,Math.ceil(n*.7))),c,x,y,z,0,0,0,r,r*sy,r)
  }                               // akhir dari: bola
  batu(r,c,x,y,z,ry=0,sy=1,sz=1){ // batu bersegi: jari jari, warna, letak, putaran, gepeng
    // ↓ ambil bentuknya lalu tambahkan
    return this.tambah(ambil('ic',()=>new THREE.IcosahedronGeometry(1,0)),c,x,y,z,ry*.7,ry,ry*.3,r,r*sy,r*sz)
  } // akhir dari: batu bersegi
  // ↓ kerucut: jari jari, tinggi, warna, letak, kehalusan, putaran
  kerucut(r,h,c,x,y,z,n=14,rx=0,rz=0){ return this.tambah(ambil('c'+n,()=>new THREE.ConeGeometry(1,1,n)),c,x,y,z,rx,0,rz,r,h,r) }
  cincin(r,t,c,x,y,z,rx=0,ry=0,busur=Math.PI*2,rz=0){ // cincin: jari jari, tebal, warna, letak, putaran, panjang busur
    // ↓ buat cincinnya lalu tambahkan
    return this.tambah(new THREE.TorusGeometry(r,t,8,Math.max(10,Math.round(26*busur/6.28)),busur),c,x,y,z,rx,ry,rz)
  }                                       // akhir dari: cincin
  pipa(titik,r,c,seg=60,tutup=false,n=7){ // pipa yang mengikuti titik titik: titik, jari jari, warna, kehalusan
    // ↓ buat pipanya lalu tambahkan
    return this.tambah(new THREE.TubeGeometry(titik.isCurve?titik:new THREE.CatmullRomCurve3(titik.map(p=>new THREE.Vector3(...p)),tutup),seg,r,n,tutup),c)
  }                                       // akhir dari: pipa yang mengikuti titik titik
  jadi(mat,bayang=true){                  // jadi = gabungkan semuanya jadi satu benda. bayang = punya bayangan atau tidak
    const l=this.g.map(g=>{               // untuk tiap bentuk di penampung
      const o=g.index?g.toNonIndexed():g; // samakan jenis datanya
      // ↓ buang data yang tidak dipakai
      for(const n in o.attributes)if(!['position','normal','color'].includes(n))o.deleteAttribute(n);
      return o                                      // kembalikan bentuknya
    });                                             // akhir dari: untuk tiap bentuk di penampung
    const m=new THREE.Mesh(mergeGeometries(l),mat); // gabungkan jadi satu benda
    l.forEach(g=>g.dispose());                      // kosongkan memori bentuk lamanya
    this.g=[];                                      // kosongkan penampung
    m.castShadow=m.receiveShadow=bayang;            // atur bayangannya
    return m                                        // kembalikan bendanya
  }                                                 // akhir dari: jadi = gabungkan semuanya jadi satu benda
}                                                   // akhir dari: Cetak = alat untuk menyusun banyak bentuk jadi satu
// ↓ bidang bertulisan: w lebar, h tinggi, bg warna latar, fg warna tulisan, isi besar tulisan
export function label(teks,{w=1,h=.5,bg=null,fg='#111',font=JUDUL,berat=700,isi=.72,px=256,gambar=null,r=0}={}){
  const H=Math.round(px*h/w),[c,x]=kanvas(px,H); // kanvas untuk menggambar
  if(bg){                                        // kalau ada warna latar
    x.fillStyle=bg;                              // warna latarnya
    x.beginPath();                               // mulai bentuk baru
    x.roundRect(0,0,px,H,r*px);                  // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
    x.fill()                                     // isi warnanya
  }                                              // akhir dari: kalau ada warna latar
  x.fillStyle=fg;                                // warna isi: hitam
  if(gambar)gambar(x,px,H); else {               // kalau ada gambar sendiri, pakai itu
    x.textAlign='center';                        // tulisan rata tengah
    x.textBaseline='middle';                     // tulisan di tengah tinggi
    let u=H*isi;                                 // besar tulisan
    x.font=`${berat} ${u}px ${font}`;            // pasang hurufnya
    const lb=x.measureText(teks).width;          // ukur lebar tulisannya
    if(lb>px*.88){u*=px*.88/lb;x.font=`${berat} ${u}px ${font}`} // kalau kepanjangan, kecilkan
    x.fillText(teks,px/2,H/2+u*.05)              // tulis di tengah
  }                                              // akhir dari: kalau ada gambar sendiri, pakai itu
  const t=new THREE.CanvasTexture(c);            // jadikan kanvas itu gambar untuk benda 3D
  t.colorSpace=THREE.SRGBColorSpace;             // supaya warnanya tepat
  t.anisotropy=8;                                // tetap tajam dilihat dari samping
  // ↓ bidang datar dengan gambar itu
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:!bg||r>0,depthWrite:!!bg&&!r}));
  return m // kembalikan bidangnya
}          // akhir dari: bidang bertulisan
// foto dengan kedalaman asli, bukan bidang datar
export function fotoRelief(A,tinggi,tebal=.55,o={}){ // foto timbul: tinggi = tinggi foto, tebal = seberapa menonjol
  // ↓ bidang dengan banyak titik, 950 x 1181 = ukuran foto
  const w=tinggi*950/1181,g=new THREE.PlaneGeometry(w,tinggi,72,90),[,x]=kanvas(73,91);
  x.drawImage(A.dalam,0,0,73,91);                            // gambar data kedalaman fotonya
  const d=x.getImageData(0,0,73,91).data,p=g.attributes.position; // baca data kedalamannya
  for(let i=0;i<p.count;i++)p.setZ(i,(d[i*4]/255-.4)*tebal); // majukan titik sesuai kedalamannya
  g.translate(0,tinggi/2,0);                                 // dasar foto di tinggi nol
  g.computeVertexNormals()                                   // hitung arah cahayanya
  const {img,...oo}=o;                                       // pisahkan gambar dari pilihan lainnya
  const t=new THREE.Texture(img||A.foto);                    // gambar fotonya
  t.colorSpace=THREE.SRGBColorSpace;                         // supaya warnanya tepat
  t.anisotropy=8;                                            // tetap tajam dilihat dari samping
  t.needsUpdate=true                                         // pasang gambarnya
  // ↓ benda foto, bagian kosongnya tembus pandang
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.04,toneMapped:false,...oo}));
  // ↓ supaya bayangannya mengikuti bentuk orang
  m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:t,alphaTest:.5});
  return m // kembalikan fotonya
}          // akhir dari: foto timbul
// ↓ kendaraan: w1 warna utama, w2 warna kedua, jenis bus, angkot, truk, atau mobil
export function mobil(w1,w2='#ffffff',jenis='mobil'){
  const c=new Cetak(), k='#20242b' // penampung dan warna ban
  if(jenis==='bus'){               // kalau bus
    // ↓ badan bus: balok bersudut bulat sesuai pilihan: lebar 1,5, tinggi 0,62, tebal 0,52. Letak: naik 0,5
    c.bulat(1.5,.62,.52,.09,w1,0,.5,0)
      .kotak(1.36,.24,.54,'#2b3542',0,.6,0) // jendela bus: balok biru tua: lebar 1,36, tinggi 0,24, tebal 0,54. Letak: naik 0,6
      .kotak(1.52,.06,.54,w2,0,.3,0)        // garis bawah bus: balok putih: lebar 1,52, tinggi 0,06, tebal 0,54. Letak: naik 0,3
  }                                         // akhir dari: kalau bus
    else if(jenis==='angkot'){              // kalau angkot
      // ↓ badan, jendela, dan garis angkot: 3 potongan: balok bersudut bulat sesuai pilihan, balok biru tua, balok putih
      c.bulat(.95,.5,.5,.1,w1,0,.42,0).kotak(.86,.2,.52,'#2b3542',.0,.52,0).kotak(.97,.07,.52,w2,0,.27,0)
    }                          // akhir dari: kalau angkot
      else if(jenis==='truk'){ // kalau truk
        // ↓ kepala truk: balok bersudut bulat sesuai pilihan: lebar 0,4, tinggi 0,5, tebal 0,5. Letak: kanan 0,52, naik 0,42
        c.bulat(.4,.5,.5,.08,w1,.52,.42,0)
          // ↓ jendela truk: balok biru tua: lebar 0,2, tinggi 0,2, tebal 0,52. Letak: kanan 0,64, naik 0,5
          .kotak(.2,.2,.52,'#2b3542',.64,.5,0)
          // ↓ bak truk: balok bersudut bulat putih: lebar 0,95, tinggi 0,56, tebal 0,54. Letak: kiri 0,2, naik 0,5
          .bulat(.95,.56,.54,.04,w2,-.2,.5,0)
      }        // akhir dari: kalau truk
        else { // selain itu mobil biasa
          // ↓ badan mobil: balok bersudut bulat sesuai pilihan: lebar 0,95, tinggi 0,26, tebal 0,46. Letak: naik 0,27
          c.bulat(.95,.26,.46,.09,w1,0,.27,0)
            // ↓ atap mobil: balok bersudut bulat putih: lebar 0,52, tinggi 0,26, tebal 0,4. Letak: kiri 0,05, naik 0,47
            .bulat(.52,.26,.4,.09,w2,-.05,.47,0)
            // ↓ jendela mobil: balok biru tua: lebar 0,44, tinggi 0,14, tebal 0,42. Letak: kiri 0,05, naik 0,48
            .kotak(.44,.14,.42,'#2b3542',-.05,.48,0)
  }                                                // akhir dari: kalau bus
  const L=jenis==='bus'?.5:jenis==='truk'?.44:.29; // jarak roda dari tengah
  // ↓ empat roda dan tutup rodanya
  for(const x of[-L,L])for(const z of[-.21,.21])c.sil(.115,.09,k,x,.12,z,Math.PI/2,0,.115,12).sil(.055,.1,'#cfd4da',x,.12,z,Math.PI/2,0,.055,8)
  return c // kembalikan kendaraannya
}          // akhir dari: kendaraan
// ↓ orang kecil: letak, warna baju, warna kulit, besar, warna rambut
export function orang(c,x,y,z,baju='#fff',kulit='#d99b6f',s=1,rambut='#1b1a1e'){
  return c.sil(.055*s,.2*s,'#22304a',x,y+.1*s,z,0,0,.06*s,8) // kaki
    .sil(.075*s,.2*s,baju,x,y+.29*s,z,0,0,.09*s,10)          // badan
    .bola(.075*s,kulit,x,y+.46*s,z)                          // kepala
    .bola(.078*s,rambut,x,y+.49*s,z-.012*s,.75)              // rambut
}                                                            // akhir dari: orang kecil
export function pohon(c,x,y,z,s=1,d='#2f8f6b',b='#7a4b35'){  // pohon: letak, besar, warna daun, warna batang
  return c.sil(.05*s,.4*s,b,x,y+.2*s,z,0,0,.07*s,8)          // batang
    .bola(.28*s,d,x,y+.58*s,z,1.05,10)                       // daun utama
    .bola(.2*s,d,x+.16*s,y+.44*s,z+.08*s,1,9)                // daun kanan
    .bola(.18*s,d,x-.17*s,y+.46*s,z+.03*s,1,9)               // daun kiri
}                                                            // akhir dari: pohon
export function gerbong(w1,w2,kepala=false){                 // gerbong kereta: w1 warna garis, w2 warna badan, kepala = gerbong depan
  const c=new Cetak();                                       // penampung potongan benda
  // ↓ badan gerbong: balok bersudut bulat putih: lebar 1,12, tinggi 0,52, tebal 0,46. Letak: naik 0,42
  c.bulat(1.12,.52,.46,.08,w2,0,.42,0)
    .kotak(1.0,.18,.48,'#25303f',0,.5,0) // jendela gerbong: balok biru tua: lebar 1, tinggi 0,18, tebal 0,48. Letak: naik 0,5
    // ↓ garis bawah gerbong: balok sesuai pilihan: lebar 1,13, tinggi 0,09, tebal 0,48. Letak: naik 0,27
    .kotak(1.13,.09,.48,w1,0,.27,0)
    // ↓ kotak di atap gerbong: balok abu abu: lebar 0,9, tinggi 0,05, tebal 0,3. Letak: naik 0,7
    .kotak(.9,.05,.3,'#aab2ba',0,.7,0);
  for(const x of[-.3,.3])c.kotak(.16,.34,.485,w1,x,.4,0).kotak(.12,.16,.49,'#25303f',x,.48,0); // dua pintu dan jendelanya
  // ↓ moncong gerbong depan: balok bersudut bulat sesuai pilihan: lebar 0,2, tinggi 0,5, tebal 0,45. Letak: kanan 0,55, naik 0,42
  if(kepala)c.bulat(.2,.5,.45,.08,w1,.55,.42,0)
    // ↓ kaca depan: balok biru tua: lebar 0,05, tinggi 0,2, tebal 0,36. Letak: kanan 0,64, naik 0,5
    .kotak(.05,.2,.36,'#25303f',.64,.5,0)
    .bola(.035,'#fff6c8',.655,.3,.14)   // lampu depan: bola krem: jari jari 0,035. Letak: kanan 0,655, naik 0,3, maju 0,14
    .bola(.035,'#fff6c8',.655,.3,-.14); // lampu depan: bola krem: jari jari 0,035. Letak: kanan 0,655, naik 0,3, mundur 0,14
  for(const x of[-.36,.36])for(const z of[-.17,.17])c.sil(.085,.07,'#1c2026',x,.09,z,Math.PI/2,0,.085,10); // roda gerbong
  return c                              // kembalikan gerbongnya
}                                       // akhir dari: gerbong kereta
// ↓ cahaya ruang: langit, tanah, i = terang rata, mata = warna sinar, im = kuat sinar, pos = arah
export function matahari(sc,{langit='#ffffff',tanah='#8899aa',i=1.5,mata='#fff3dc',im=2.6,pos=[-5,9,9],ukur=7,peta=1536}={}){
  const h=new THREE.HemisphereLight(langit,tanah,i);        // cahaya rata dari langit dan tanah
  sc.add(h);                                                // pasang ke dunia 3D
  const d=new THREE.DirectionalLight(mata,im);              // sinar utama seperti matahari
  d.castShadow=true;                                        // sinar ini membuat bayangan
  d.shadow.mapSize.set(peta,peta);                          // ketajaman bayangan
  const c=d.shadow.camera;                                  // daerah yang punya bayangan
  c.left=-ukur;                                             // batas kiri
  c.right=ukur;                                             // batas kanan
  c.top=ukur;                                               // batas atas
  c.bottom=-ukur;                                           // batas bawah
  c.near=1;                                                 // jarak terdekat
  c.far=40;                                                 // jarak terjauh
  d.shadow.bias=-.0006;                                     // cegah garis garis pada bayangan
  d.shadow.normalBias=.025;                                 // cegah garis garis pada bayangan
  d.shadow.radius=4;                                        // kelembutan tepi bayangan
  sc.add(d,d.target)                                        // pasang ke dunia 3D
  return {h,d,ikut(x,y,z=0){                                // ikut = pindahkan sinar mengikuti lift
    d.position.set(x+pos[0]*1.6,y+pos[1]*1.6,z+pos[2]*1.6); // letak sinarnya
    d.target.position.set(x,y,z)                            // arah sinarnya
  }}                                                        // akhir dari: ikut = pindahkan sinar mengikuti lift
}                                                           // akhir dari: cahaya ruang
const _a=new THREE.Vector3(),_b=new THREE.Vector3()         // wadah hitungan yang dipakai ulang
export function taruhDiJalur(o,k,u,atas=0){ // menaruh benda di jalur: o benda, k jalur, u letak 0 sampai 1, atas = naik sedikit
  u=((u%1)+1)%1;                                            // jaga angkanya tetap 0 sampai 1
  k.getPointAt(u,_a);                                       // letak di jalur
  k.getTangentAt(u,_b);                                     // arah jalurnya
  o.position.copy(_a);                                      // pindahkan bendanya
  o.position.y+=atas;                                       // naikkan sedikit
  o.rotation.set(0,Math.atan2(-_b.z,_b.x),0);               // hadapkan ke arah jalur
  o.rotation.z=Math.atan2(_b.y,Math.hypot(_b.x,_b.z));      // miringkan mengikuti tanjakan
  o.rotation.order='YZX'                                    // urutan putaran
}                                                           // akhir dari: menaruh benda di jalur
export {mergeGeometries,RoundedBoxGeometry}                 // supaya bisa dipakai berkas lain
// balok bertulisan
// ↓ balok bertulisan di depan dan belakang: teks, lebar, tinggi, tebal, warna latar, warna tulisan
export function balokKata(teks,w,h,d,bg,fg,font,mat,{berat=700,isi=.66,r=.06}={}){
  const g=new THREE.Group(); // wadah balok
  // ↓ badan balok: balok bersudut bulat sesuai pilihan: lebar w, tinggi h, tebal d, lalu digabung jadi satu benda
  g.add(new Cetak().bulat(w,h,d,r,bg).jadi(mat));
  for(const s of[1,-1]){         // sisi depan dan belakang
    const l=label(teks,{w:w*.94,h:h*.94,fg,font,berat,isi,px:Math.round(Math.min(640,300*w/h*.6+160))}); // tulisannya
    l.position.z=s*(d/2+.006);   // letak tulisan di permukaan
    if(s<0)l.rotation.y=Math.PI; // balik tulisan di sisi belakang
    g.add(l)                     // pasang ke balok
  }                              // akhir dari: sisi depan dan belakang
  return g                       // kembalikan baloknya
}                                // akhir dari: balok bertulisan di depan dan belakang
// model kecil untuk empat proyek lain: koin, ponsel, bunga, kain batik. p = [utama, terang, gelap, aksen]
export function barang(i,p,font,mat){      // membuat satu barang kecil: i = 0 koin, 1 ponsel, 2 bunga, 3 kain batik
  const g=new THREE.Group(),c=new Cetak(); // wadah dan penampung bentuk
  const [U,T,D,K]=p                        // empat warna: utama, terang, gelap, aksen
  if(i===0){                               // kalau koin
    for(let k=0;k<5;k++)c.sil(.34,.09,k%2?U:K,Math.sin(k*2)*.025,.05+k*.095,Math.cos(k*2)*.02,0,0,.34,30); // tumpukan lima koin
    // ↓ koin yang berdiri: 2 potongan: tabung merah bata yang dibentuk khusus, cincin sesuai pilihan
    c.tambah(new THREE.CylinderGeometry(.36,.36,.1,36),K,.0,.92,0,Math.PI/2).cincin(.33,.03,T,0,.92,.03);
    g.add(c.jadi(mat));         // gabungkan lalu pasang
    const l=label('Rp',{w:.46,h:.4,fg:D,font,berat:800,isi:.9}); // tulisan Rp di koin
    l.position.set(0,.92,.062); // letak tulisannya
    g.add(l)                    // pasang ke wadah
  }                             // akhir dari: kalau koin
    else if(i===1){             // kalau ponsel
      // ↓ badan ponsel: balok bersudut bulat sesuai pilihan: lebar 0,62, tinggi 1,18, tebal 0,1. Letak: naik 0,62
      c.bulat(.62,1.18,.1,.09,D,0,.62,0,0,-.08);
      g.add(c.jadi(mat));                          // gabungkan lalu pasang
      const l=label('',{                           // layar ponsel
        w:.52,                                     // lebar
        h:1.04,                                    // tinggi
        bg:T,                                      // warna latar layar
        r:.09,                                     // bulat sudut layar
        px:260,                                    // ketajaman gambar
        gambar:(x,w,h)=>{                          // isi layarnya
          x.fillStyle=U;                           // warna isi: abu abu
          x.beginPath();                           // mulai bentuk baru
          x.roundRect(w*.1,h*.08,w*.8,h*.1,w*.05); // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
          x.fill();                                // isi warnanya
          gambarProyek(x,1,w/2,h*.42,w*.62,U,'#ffffff',font); // gambar kecil di layar
          x.fillStyle=K;                           // warna isi: merah bata
          for(let s=0;s<3;s++){                    // tiga baris obrolan
            x.beginPath();                         // mulai bentuk baru
            x.roundRect(w*.14,h*(.68+s*.09),w*[.72,.5,.6][s],h*.05,6); // satu baris obrolan
            x.fill()                               // isi warnanya
          }                                        // akhir dari: tiga baris obrolan
        }                                          // akhir dari: isi layarnya
      });                                          // akhir dari: layar ponsel
      l.position.set(0,.625,.056);                 // letak layar
      l.rotation.x=-.08;                           // layar sedikit miring
      g.add(l)                                     // pasang ke wadah
    }                                              // akhir dari: kalau ponsel
      else if(i===2){                              // kalau bunga
        c.sil(.2,.3,U,0,.15,0,0,0,.27,24)          // pot: tabung abu abu: jari jari 0,2, panjang 0,3. Letak: naik 0,15
          .sil(.29,.07,T,0,.31,0,0,0,.29,24)       // bibir pot: tabung sesuai pilihan: jari jari 0,29, panjang 0,07. Letak: naik 0,31
          .sil(.022,.62,D,0,.62,0,0,0,.022,8)      // tangkai: tabung sesuai pilihan: jari jari 0,022, panjang 0,62. Letak: naik 0,62
          // ↓ daun: bola sesuai pilihan yang dibentuk khusus. Letak: kanan 0,13, naik 0,56
          .tambah(new THREE.SphereGeometry(.13,10,8),D,.13,.56,0,0,0,.6,1.3,.35,.7)
          // ↓ daun: bola sesuai pilihan yang dibentuk khusus. Letak: kiri 0,13, naik 0,48
          .tambah(new THREE.SphereGeometry(.13,10,8),D,-.13,.48,0,0,0,-.6,1.3,.35,.7);
        for(let k=0;k<8;k++){ // 8 kelopak
          const a=k/8*6.283;  // arah kelopak
          // ↓ satu kelopak: bola sesuai pilihan yang dibentuk khusus. Letak: kanan kiri Math.cos(a)*.22, tinggi dihitung, maju 0,02
          c.tambah(new THREE.SphereGeometry(.15,12,8),k%2?U:T,Math.cos(a)*.22,.98+Math.sin(a)*.22,.02,0,0,a,1.15,.62,.4)
        }                                               // akhir dari: 8 kelopak
        c.bola(.12,K,0,.98,.05,1);                      // tengah bunga: bola merah bata: jari jari 0,12. Letak: naik 0,98, maju 0,05
        g.add(c.jadi(mat))                              // gabungkan lalu pasang
      }                                                 // akhir dari: kalau bunga
        else {                                          // selain itu kain batik
          const l=label('',{                            // kain bergambar
            w:.9,                                       // lebar
            h:1.12,                                     // tinggi
            bg:U,                                       // warna dasar kain
            px:300,                                     // ketajaman gambar
            gambar:(x,w,h)=>{                           // gambar motifnya
              const s=w/3;                              // ukuran satu motif
              for(let a=0;a<4;a++)for(let b=0;b<5;b++){ // ulangi motif 4 kali 5
                const X=a*s,Y=b*s;                      // letak motif
                x.fillStyle=T;                          // warna isi
                // ↓ empat kelopak: letak dan arahnya
                for(const [dx,dy,q] of[[.25,.25,.785],[.75,.25,-.785],[.25,.75,-.785],[.75,.75,.785]]){
                  x.beginPath();      // mulai bentuk baru
                  x.ellipse(X+dx*s-s*.5+s*.0,Y+dy*s-s*.5,s*.27,s*.13,q,0,7); // satu kelopak
                  x.fill()            // isi warnanya
                }                     // akhir dari: empat kelopak
                x.fillStyle=K;        // warna isi: merah bata
                x.beginPath();        // mulai bentuk baru
                x.arc(X,Y,s*.06,0,7); // titik tengah motif
                x.fill()              // isi warnanya
              }                       // akhir dari: ulangi motif 4 kali 5
            }                         // akhir dari: gambar motifnya
          });                         // akhir dari: kain bergambar
          const n=new THREE.PlaneGeometry(.9,1.12,24,1),a=n.attributes.position; // bidang kain dengan banyak titik
          for(let k=0;k<a.count;k++)a.setZ(k,Math.sin(a.getX(k)*11)*.045); // buat kainnya bergelombang
          n.computeVertexNormals();   // hitung arah cahayanya
          l.geometry.dispose();       // kosongkan bentuk lamanya
          l.geometry=n;               // pakai bentuk yang bergelombang
          const m=l.material;         // bahan lamanya
          // ↓ bahan yang terkena cahaya dan terlihat dari dua sisi
          l.material=new THREE.MeshStandardMaterial({map:m.map,side:2,roughness:.85});
          m.dispose();       // kosongkan bahan lamanya
          l.castShadow=true; // kain punya bayangan
          l.position.y=.6;   // tinggi kain
          g.add(l);          // pasang ke wadah
          // ↓ palang gantungan: tabung sesuai pilihan: jari jari 0,035, panjang 1,12. Letak: naik 1,18
          c.sil(.035,1.12,D,0,1.18,0,0,Math.PI/2,.035,12)
            .bola(.055,K,-.57,1.18,0) // ujung palang: bola merah bata: jari jari 0,055. Letak: kiri 0,57, naik 1,18
            .bola(.055,K,.57,1.18,0)  // ujung palang: bola merah bata: jari jari 0,055. Letak: kanan 0,57, naik 1,18
            // ↓ tiang: tabung sesuai pilihan: jari jari 0,028, panjang 1,2. Letak: kiri 0,5, naik 0,6, mundur 0,05
            .sil(.028,1.2,D,-.5,.6,-.05)
            // ↓ tiang: tabung sesuai pilihan: jari jari 0,028, panjang 1,2. Letak: kanan 0,5, naik 0,6, mundur 0,05
            .sil(.028,1.2,D,.5,.6,-.05)
            // ↓ kaki tiang: balok sesuai pilihan: lebar 0,3, tinggi 0,05, tebal 0,3. Letak: kiri 0,5, naik 0,025, mundur 0,05
            .kotak(.3,.05,.3,D,-.5,.025,-.05)
            // ↓ kaki tiang: balok sesuai pilihan: lebar 0,3, tinggi 0,05, tebal 0,3. Letak: kanan 0,5, naik 0,025, mundur 0,05
            .kotak(.3,.05,.3,D,.5,.025,-.05);
          g.add(c.jadi(mat))              // gabungkan lalu pasang
  }                                       // akhir dari: kalau koin
  return g                                // kembalikan barangnya
}                                         // akhir dari: membuat satu barang kecil
export const jajar=(i,n,l)=>(i-(n-1)/2)*l // menghitung letak benda ke i dari n benda yang berjajar dengan jarak l
// garis luar huruf menjadi bentuk yang bisa ditebalkan
export function bentukGlif(d,u=1){ // mengubah garis huruf jadi bentuk: d data garis, u besar huruf
  const sp=new THREE.ShapePath();  // wadah garis
  for(const [a,p] of d){           // untuk tiap perintah garis
    const q=p.map(v=>v*u);         // ubah ukurannya
    // ↓ pindah, garis lurus, atau garis lengkung
    if(a==='moveTo')sp.moveTo(q[0],q[1]); else if(a==='lineTo')sp.lineTo(q[0],q[1]); else if(a==='qCurveTo'){
      for(let i=0;i<q.length-2;i+=2){               // untuk tiap lengkungan
        const cx=q[i],cy=q[i+1];                    // titik tarikan
        let ex=q[i+2],ey=q[i+3];                    // titik akhir
        if(i<q.length-4){ex=(cx+ex)/2;ey=(cy+ey)/2} // titik akhir di antara dua tarikan
        sp.quadraticCurveTo(cx,cy,ex,ey)            // gambar lengkungannya
      }                                             // akhir dari: untuk tiap lengkungan
    } else if(a==='curveTo')sp.bezierCurveTo(...q)  // lengkungan jenis lain
  }                                                 // akhir dari: untuk tiap perintah garis
  return sp.toShapes(false)                         // kembalikan sebagai bentuk
}                                                   // akhir dari: mengubah garis huruf jadi bentuk
// ↓ membuat tulisan 3D: teks, u besar, tebal, bevel = bulat tepinya, rapat = jarak huruf
export function hurufGeo(teks,u,tebal,bevel=.02,rapat=0){
  const tinggi=Math.max(...(GLIF['3']?.d||[]).flatMap(([,p])=>p.filter((_,i)=>i%2)),.6); // tinggi angka 3 jadi patokan
  u*=.72/tinggi;             // samakan tinggi semua jenis huruf
  const l=[];                // penampung huruf
  let x=0;                   // letak huruf berikutnya
  for(const c of teks){      // untuk tiap huruf
    const g=GLIF[c];         // ambil bentuk hurufnya
    if(!g){x+=.3*u;continue} // kalau spasi, geser saja
    // ↓ tebalkan bentuknya
    const e=new THREE.ExtrudeGeometry(bentukGlif(g.d,u),{depth:tebal,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,curveSegments:7});
    e.translate(x,0,-tebal/2); // taruh di tempatnya
    l.push(e);                 // masukkan ke penampung
    x+=(g.w+rapat)*u           // geser untuk huruf berikutnya
  }                            // akhir dari: untuk tiap huruf
  const m=mergeGeometries(l.map(g=>{g.deleteAttribute('uv');return g})); // gabungkan semua huruf
  m.translate(-x/2,0,0);       // geser supaya rata tengah
  m.userData.w=x;              // simpan lebarnya
  return m                     // kembalikan tulisannya
}                              // akhir dari: membuat tulisan 3D

// ---------- tambahan untuk web ini ----------
const muat=new THREE.TextureLoader() // alat pemuat gambar
export const GB=n=>`${import.meta.env.BASE_URL}gambar/${n}.webp` // alamat gambar di folder public/gambar
// bidang bergambar, dipakai untuk layar laptop, HP, poster, dan bingkai
// ↓ layar bergambar: nama gambar, lebar, tinggi, r = bulat sudut, redup = terangnya
export function layar(nama,w,h,{r=.03,redup=1}={}){
  const s=new THREE.Shape(),x=-w/2,y=-h/2;        // bentuk layar dan sudut kiri bawahnya
  s.moveTo(x+r,y);                                // mulai dari kiri bawah
  s.lineTo(x+w-r,y);                              // garis bawah
  s.quadraticCurveTo(x+w,y,x+w,y+r);              // sudut kanan bawah
  s.lineTo(x+w,y+h-r);                            // garis kanan
  s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);          // sudut kanan atas
  s.lineTo(x+r,y+h);                              // garis atas
  s.quadraticCurveTo(x,y+h,x,y+h-r);              // sudut kiri atas
  s.lineTo(x,y+r);                                // garis kiri
  s.quadraticCurveTo(x,y,x+r,y)                   // sudut kiri bawah
  const g=new THREE.ShapeGeometry(s,5),p=g.attributes.position,u=g.attributes.uv; // jadikan bidang
  for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)-x)/w,(p.getY(i)-y)/h) // atur supaya gambar pas di bidang
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#e9e3d3'})) // warna sementara sebelum gambarnya dimuat
  m.ganti=q=>{                                    // ganti = mengganti gambar layar
    const isi=t=>{                                // setelah gambarnya dimuat
      t.colorSpace=THREE.SRGBColorSpace;          // supaya warnanya tepat
      t.anisotropy=8;                             // tetap tajam dilihat dari samping
      const a=t.image.width/t.image.height,b=w/h; // bandingkan bentuk gambar dan layar
      // ↓ potong bagian yang lebih, seperti foto profil
      if(a>b){t.repeat.set(b/a,1);t.offset.set((1-b/a)/2,0)}else{t.repeat.set(1,a/b);t.offset.set(0,1-a/b)}
      m.material.map=t;                  // pasang gambarnya
      m.material.color.setScalar(redup); // terangnya
      m.material.needsUpdate=true        // perbarui bahannya
    };                                   // akhir dari: setelah gambarnya dimuat
    // ↓ muat dari nama berkas, kalau gagal biarkan warna polos
    if(typeof q==='string')muat.load(GB(q),isi,undefined,()=>{}); else {
      q.colorSpace=THREE.SRGBColorSpace; // supaya warnanya tepat
      m.material.map=q;                  // pasang gambarnya langsung
      m.material.color.setScalar(redup); // terangnya
      m.material.needsUpdate=true        // perbarui bahannya
    }                                    // akhir dari: muat dari nama berkas, kalau gagal biarkan warna polos
  }                                      // akhir dari: ganti = mengganti gambar layar
  if(nama)m.ganti(nama);                 // pasang gambar pertamanya
  return m                               // kembalikan layarnya
}                                        // akhir dari: layar bergambar
// kanvas yang bisa digambar ulang
// ↓ papan yang gambarnya bisa berubah: lebar, tinggi, px = ketajaman, gambar = cara menggambar
export function papan(w,h,px,gambar){
  const [c,x]=kanvas(px,Math.round(px*h/w)); // kanvas untuk menggambar
  const t=new THREE.CanvasTexture(c);        // jadikan gambar untuk benda 3D
  t.colorSpace=THREE.SRGBColorSpace;         // supaya warnanya tepat
  t.anisotropy=8;                            // tetap tajam dilihat dari samping
  // ↓ bidang dengan gambar itu
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true}));
  let l;                               // isi terakhir yang digambar
  m.lukis=(...a)=>{                    // lukis = menggambar ulang
    const k=a.join();                  // gabungkan isinya jadi satu tulisan
    if(k===l)return;                   // kalau isinya sama, tidak perlu digambar lagi
    l=k;                               // ingat isinya
    x.clearRect(0,0,c.width,c.height); // bersihkan kanvas
    gambar(x,c.width,c.height,...a);   // gambar isinya
    t.needsUpdate=true                 // perbarui gambarnya
  };                                   // akhir dari: lukis = menggambar ulang
  return m                             // kembalikan papannya
}                                      // akhir dari: papan yang gambarnya bisa berubah
// papan logo dari enamel krem, digantung dua tali dari atap ruang
export function plakat(mat,nama,w,h,tali=1.4){ // papan logo: nama gambar logo, lebar, tinggi, panjang tali
  const g=new THREE.Group(),                   // wadah papan
    // ↓ bingkai dan muka papan: 2 potongan: balok bersudut bulat cokelat, balok bersudut bulat krem
    c=new Cetak().bulat(w+.1,h+.1,.07,.04,'#b79a6c',0,0,-.012).bulat(w,h,.08,.035,'#f5efdf');
  // ↓ dua tali: balok cokelat muda: lebar 0,022, tinggi tali, tebal 0,022. Letak: kanan kiri s*w*.34, tinggi h/2+tali/2, mundur 0,01
  for(const s of[-1,1])c.kotak(.022,tali,.022,'#cfae72',s*w*.34,h/2+tali/2,-.01)
    // ↓ pengait tali: tabung merah bata: jari jari 0,035, panjang 0,05. Letak: kanan kiri s*w*.34, tinggi h/2-.02, maju 0,03
    .sil(.035,.05,'#94695a',s*w*.34,h/2-.02,.03,Math.PI/2,0,.035,10);
  g.add(c.jadi(mat))                                      // gabungkan lalu pasang
  const m=papan(w*.94,h*.9,Math.round(w*330),(x,W,H,l)=>{ // muka papan berisi logo
    if(!l)return;                                         // tunggu sampai logonya dimuat
    const n=l.length,                                     // jumlah logo
      j=W*.05,                                            // jarak antar logo
      sisa=W-j*2*n,                                       // sisa lebar untuk logo
      as=l.map(q=>q.width/q.height),                      // perbandingan lebar dan tinggi tiap logo
      jm=as.reduce((a,b)=>a+b,0),                         // jumlah perbandingannya
      t=Math.min(H*.86,sisa/jm);                          // tinggi logo yang muat
    let k=(W-(jm*t+j*2*(n-1)))/2;                         // letak logo pertama supaya rata tengah
    l.forEach((q,i)=>{                                    // untuk tiap logo
      x.drawImage(q,k,(H-t)/2,as[i]*t,t);                 // gambar logonya
      k+=as[i]*t+j;                                       // geser untuk logo berikutnya
      if(i<n-1){x.fillStyle='#d5c8a8';x.fillRect(k-1,H*.16,3,H*.68)} // garis pemisah antar logo
      k+=j                                                // geser lagi
    })                                                    // akhir dari: untuk tiap logo
  });                                                     // akhir dari: muka papan berisi logo
  m.position.z=.045;                                      // letak di depan papan
  g.add(m)                                                // pasang ke wadah
  Promise.all(nama.map(q=>muatGambar(GB(q)))).then(l=>m.lukis(l)).catch(()=>{}); // muat semua logo lalu gambar
  return g                                                // kembalikan papannya
}                                                         // akhir dari: papan logo
// ↓ logo merek satu warna: nama, ukuran, warna
export const logo=(nama,u,fg)=>label('',{w:u,h:u,px:256,gambar:(x,w,h)=>gambarIkon(x,JALUR[nama],w/2,h/2,w*.8,fg)})
export function laptop(mat,isi,s=1){ // laptop: isi = nama gambar di layarnya, s = besar
  const g=new THREE.Group();         // wadah laptop
  g.add(new Cetak()                  // benda baru yang disusun dari potongan di bawah ini
    // ↓ badan laptop: balok bersudut bulat krem: lebar 1,5, tinggi 0,07, tebal 0,98. Letak: naik 0,035
    .bulat(1.5,.07,.98,.03,'#d9d3c4',0,.035,0)
    // ↓ papan ketik: balok abu abu: lebar 1,3, tinggi 0,012, tebal 0,46. Letak: naik 0,074, mundur 0,12
    .kotak(1.3,.012,.46,'#5f6f70',0,.074,-.12)
    // ↓ bantalan sentuh: balok cokelat muda: lebar 0,4, tinggi 0,012, tebal 0,24. Letak: naik 0,074, maju 0,3
    .kotak(.4,.012,.24,'#c2bba9',0,.074,.3)
    .jadi(mat));              // gabungkan semua potongan jadi satu benda
  const a=new THREE.Group();  // bagian layar
  a.position.set(0,.06,-.47); // letak engsel
  a.rotation.x=-.24;          // layar miring ke belakang
  // ↓ tutup laptop: balok bersudut bulat biru kehijauan tua: lebar 1,5, tinggi 0,98, tebal 0,06. Letak: naik 0,5, lalu digabung jadi satu benda
  a.add(new Cetak().bulat(1.5,.98,.06,.03,'#2b4a50',0,.5,0).jadi(mat));
  const l=layar(isi,1.4,.86); // gambar di layar
  l.position.set(0,.51,.034); // letak gambarnya
  a.add(l);                   // pasang ke bagian layar
  g.add(a);                   // pasang ke laptop
  g.scale.setScalar(s);       // besar laptop
  g.layar=l;                  // simpan layarnya supaya bisa diganti
  return g                    // kembalikan laptopnya
}                             // akhir dari: laptop
// ↓ monitor: isi = nama gambar, lebar, tinggi, warna bingkai, kaki = pakai kaki atau tidak
export function monitor(mat,isi,w=1.8,h=1.08,warna='#2b4a50',kaki=true){
  // ↓ wadah dan bingkai monitor: balok bersudut bulat sesuai pilihan: lebar w+.14, tinggi h+.14, tebal 0,1
  const g=new THREE.Group(),c=new Cetak().bulat(w+.14,h+.14,.1,.04,warna,0,0,0);
  if(kaki)c.sil(.05,.36,warna,0,-h/2-.22,-.02).bulat(.6,.05,.36,.02,warna,0,-h/2-.41,0); // kaki monitor
  g.add(c.jadi(mat));                                 // gabungkan lalu pasang
  const l=layar(isi,w,h);                             // gambar di layar
  l.position.z=.055;                                  // letak gambarnya
  g.add(l);                                           // pasang ke monitor
  g.layar=l;                                          // simpan layarnya supaya bisa diganti
  return g                                            // kembalikan monitornya
}                                                     // akhir dari: monitor
export function ponsel(mat,isi,w=.9,warna='#2b4a50'){ // HP: isi = nama gambar atau papan, lebar, warna
  const h=w*2.02,g=new THREE.Group();                 // tinggi HP dan wadahnya
  // ↓ badan HP: balok bersudut bulat sesuai pilihan: lebar w, tinggi h, tebal 0,11, lalu digabung jadi satu benda
  g.add(new Cetak().bulat(w,h,.11,.05,warna).jadi(mat));
  const l=isi?.isMesh?isi:layar(isi,w*.9,h*.93,{r:.07}); // layar HP
  l.position.z=.058;                                     // letak layarnya
  g.add(l);                                              // pasang ke HP
  g.layar=l;                                             // simpan layarnya supaya bisa diganti
  return g                                               // kembalikan HP-nya
}                                                        // akhir dari: HP
export function bingkai(mat,isi,w,h,warna='#94695a'){    // bingkai foto: isi = nama gambar, lebar, tinggi, warna
  const g=new THREE.Group();                             // wadah bingkai
  // ↓ kayu bingkai: balok bersudut bulat sesuai pilihan: lebar w+.14, tinggi h+.14, tebal 0,07, lalu digabung jadi satu benda
  g.add(new Cetak().bulat(w+.14,h+.14,.07,.02,warna).jadi(mat));
  const l=isi?.isMesh?isi:layar(isi,w,h); // gambarnya
  l.position.z=.04;                       // letak gambarnya
  g.add(l);                               // pasang ke bingkai
  return g                                // kembalikan bingkainya
}                                         // akhir dari: bingkai foto
// tokoh kecil dengan tangan yang bisa digerakkan
// ↓ tokoh: baju, celana, kulit, rambut, dasi, helm, topi, jilbab, rompi. Isinya warna
export function tokoh(mat,{baju='#ffffff',celana='#2b3f49',kulit='#eebd97',rambut='#1d1b1f',dasi=null,helm=null,topi=null,jilbab=null,rompi=null}={}){
  const g=new THREE.Group(),c=new Cetak() // wadah dan penampung bentuk
  // ↓ dua kaki dan sepatunya
  for(const s of[-1,1])c.bulat(.17,.46,.19,.06,celana,s*.11,.25,0).bulat(.18,.09,.28,.04,'#2a2422',s*.11,.045,.04)
  // ↓ badan: balok bersudut bulat sesuai pilihan: lebar 0,5, tinggi 0,56, tebal 0,32. Letak: naik 0,72
  c.bulat(.5,.56,.32,.13,baju,0,.72,0);
  if(dasi)c.kotak(.07,.32,.02,dasi,0,.74,.165).kotak(.09,.05,.025,dasi,0,.92,.165); // dasi kalau ada
  if(rompi)c.bulat(.53,.44,.35,.12,rompi,0,.7,0).kotak(.12,.45,.02,baju,0,.72,.172) // rompi kalau ada
  c.sil(.075,.12,kulit,0,1.02,0)                     // leher: tabung sesuai pilihan: jari jari 0,075, panjang 0,12. Letak: naik 1,02
  if(!jilbab)c.bola(.245,kulit,0,1.25,0,1.04,18)     // kepala kalau tidak memakai jilbab
  if(jilbab)c.bola(.292,jilbab,0,1.265,-.03,1.03,18) // jilbab kalau ada
    // ↓ jilbab bagian bahu: bola sesuai pilihan yang dibentuk khusus. Letak: naik 0,98
    .tambah(new THREE.SphereGeometry(.3,16,8,0,6.29,0,1.5),jilbab,0,.98,0,0,0,0,1,.7,.8)
    // ↓ wajah di balik jilbab, atau rambut di bawah helm dan topi, atau rambut biasa
    .bola(.205,kulit,0,1.245,.095,1.04,16); else if(helm||topi)c.tambah(new THREE.SphereGeometry(.258,18,10,0,6.29,1.1,.75),rambut,0,1.27,-.03,-.25); else c.tambah(new THREE.SphereGeometry(.262,18,10,0,6.29,0,1.45),rambut,0,1.27,-.025,-.42)
      // ↓ jambul rambut: bola sesuai pilihan: jari jari 0,1. Letak: kiri 0,12, naik 1,45, maju 0,1
      .bola(.1,rambut,-.12,1.45,.1,.62)
      // ↓ jambul rambut: bola sesuai pilihan: jari jari 0,115. Letak: kanan 0,02, naik 1,475, maju 0,11
      .bola(.115,rambut,.02,1.475,.11,.62)
      // ↓ jambul rambut: bola sesuai pilihan: jari jari 0,09. Letak: kanan 0,145, naik 1,445, maju 0,09
      .bola(.09,rambut,.145,1.445,.09,.62)
  // ↓ helm kalau ada: bola sesuai pilihan yang dibentuk khusus. Letak: naik 1,3
  if(helm)c.tambah(new THREE.SphereGeometry(.3,18,9,0,6.29,0,1.5),helm,0,1.3,0,-.1)
    // ↓ tepi helm: tabung sesuai pilihan: jari jari 0,34, panjang 0,035. Letak: naik 1,34, maju 0,03
    .sil(.34,.035,helm,0,1.34,.03,-.08)
    .bola(.05,'#fff6d8',0,1.47,.27,1) // lampu helm: bola krem: jari jari 0,05. Letak: naik 1,47, maju 0,27
  // ↓ topi kalau ada: bola sesuai pilihan yang dibentuk khusus. Letak: naik 1,29, mundur 0,01
  if(topi)c.tambah(new THREE.SphereGeometry(.275,18,9,0,6.29,0,1.4),topi,0,1.29,-.01,-.12)
    // ↓ lidah topi: balok bersudut bulat sesuai pilihan: lebar 0,3, tinggi 0,03, tebal 0,22. Letak: naik 1,38, maju 0,3
    .bulat(.3,.03,.22,.01,topi,0,1.38,.3)
  for(const s of[-1,1])c.bola(.03,'#22201f',s*.085,1.25,.225,1.2,8); // dua mata
  // ↓ senyum: cincin merah bata: jari jari 0,06, tebal 0,013. Letak: naik 1,185, maju 0,232
  c.cincin(.06,.013,'#a5604a',0,1.185,.232,.12,0,Math.PI*.8,Math.PI*1.1)
  g.add(c.jadi(mat));            // gabungkan lalu pasang
  g.tangan=[-1,1].map(s=>{       // dua tangan
    const p=new THREE.Group();   // wadah satu tangan
    p.position.set(s*.27,.93,0); // letak bahu
    // ↓ lengan dan telapak
    p.add(new Cetak().sil(.07,.38,rompi?baju:baju,0,-.18,0,0,0,.065,10).bola(.075,kulit,0,-.41,0).jadi(mat));
    p.rotation.z=s*.16; // tangan sedikit terbuka
    g.add(p);           // pasang ke badan
    return p            // kembalikan tangannya
  });                   // akhir dari: dua tangan
  return g              // kembalikan tokohnya
}                       // akhir dari: tokoh
// ↓ tokoh Chandra: kemeja putih, celana gelap, dasi biru
export const chandra=(mat,o={})=>tokoh(mat,{baju:'#f7f5ee',celana:'#33454d',dasi:'#2f5478',...o})
// ↓ gelembung chat: lebar, tinggi, warna, ekor = -1 di kiri, 1 di kanan
export function gelembung(mat,w,h,warna='#ffffff',ekor=-1){
  const g=new THREE.Group();   // wadah gelembung
  g.add(new Cetak()            // benda baru yang disusun dari potongan di bawah ini
    .bulat(w,h,.12,.055,warna) // badan gelembung: balok bersudut bulat sesuai pilihan: lebar w, tinggi h, tebal 0,12
    // ↓ ekor gelembung: kerucut sesuai pilihan: jari jari 0,12, tinggi 0,26. Letak: kanan kiri ekor*w*.26, tinggi -h/2-.08
    .kerucut(.12,.26,warna,ekor*w*.26,-h/2-.08,0,4,0,Math.PI+ekor*.35)
    .jadi(mat)); // gabungkan semua potongan jadi satu benda
  return g       // kembalikan gelembungnya
}                // akhir dari: gelembung chat
// ↓ tulisan tebal tanpa latar: isi, lebar, tinggi, warna
export const teks=(s,w,h,fg='#2b4a50',o={})=>label(s,{w,h,fg,berat:800,isi:.8,...o})
// konveyor dengan rol
// ↓ ban berjalan: dari x0 sampai x1, tinggi y, letak z, d = lebar, warna, kaki
export function konveyor(c,x0,x1,y,z,d=.6,warna='#2b4a50',kaki=true){
  const w=x1-x0,x=(x0+x1)/2; // panjang dan titik tengahnya
  // ↓ badan ban: balok bersudut bulat sesuai pilihan: lebar w, tinggi 0,12, tebal d. Letak: kanan kiri x, tinggi y, depan belakang z
  c.bulat(w,.12,d,.05,warna,x,y,z)
    // ↓ permukaan ban: balok biru kehijauan: lebar w-.1, tinggi 0,02, tebal d*.86. Letak: kanan kiri x, tinggi y+.065, depan belakang z
    .kotak(w-.1,.02,d*.86,'#6f8f92',x,y+.065,z)
    // ↓ garis tepi ban: balok cokelat muda: lebar w, tinggi 0,05, tebal 0,03. Letak: kanan kiri x, tinggi y, depan belakang z+d/2+.01
    .kotak(w,.05,.03,'#d9b87c',x,y,z+d/2+.01);
  // ↓ roda roda di bawah ban
  for(let i=0;i<=Math.round(w/.3);i++)c.sil(.04,d+.05,'#a9b9b6',x0+.05+i*(w-.1)/Math.round(w/.3),y,z,Math.PI/2,0,.04,8);
  if(kaki)for(const a of[x0+.18,x1-.18])for(const b of[-1,1])c.kotak(.08,y,.08,'#94695a',a,y/2,z+b*d*.36) // empat kaki ban
}                                                      // akhir dari: ban berjalan
export function perisai(u,tebal=.16){                  // perisai: u = besar, tebal
  const s=new THREE.Shape();                           // wadah bentuk
  s.moveTo(0,u*.62);                                   // mulai dari tengah atas
  s.bezierCurveTo(u*.2,u*.5,u*.38,u*.46,u*.5,u*.45);   // lengkung atas kanan
  s.lineTo(u*.5,0);                                    // sisi kanan
  s.bezierCurveTo(u*.5,-u*.34,u*.22,-u*.55,0,-u*.68);  // lengkung bawah kanan sampai ujung bawah
  s.bezierCurveTo(-u*.22,-u*.55,-u*.5,-u*.34,-u*.5,0); // lengkung bawah kiri
  s.lineTo(-u*.5,u*.45);                               // sisi kiri
  s.bezierCurveTo(-u*.38,u*.46,-u*.2,u*.5,0,u*.62);    // lengkung atas kiri
  // ↓ tebalkan bentuknya
  const g=new THREE.ExtrudeGeometry(s,{depth:tebal,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:14});
  g.translate(0,0,-tebal/2); // geser supaya rata tengah
  g.deleteAttribute('uv');   // buang data yang tidak dipakai
  return g                   // kembalikan bentuknya
}                            // akhir dari: perisai
// kepala Mbah Wignyo versi robot
export function mbah(mat,nyala){                       // robot Mbah Wignyo
  const g=new THREE.Group(),c=new Cetak(),O='#c0755f'; // wadah, penampung bentuk, dan warna terakota
  // ↓ badan: balok bersudut bulat krem: lebar 1,02, tinggi 0,82, tebal 0,8. Letak: naik 0,52
  c.bulat(1.02,.82,.8,.2,'#f5efdf',0,.52,0)
    // ↓ kepala: balok bersudut bulat krem: lebar 0,86, tinggi 0,7, tebal 0,7. Letak: naik 1,32
    .bulat(.86,.7,.7,.2,'#f1d6a8',0,1.32,0)
    // ↓ layar wajah: balok bersudut bulat biru kehijauan tua: lebar 0,7, tinggi 0,4, tebal 0,06. Letak: naik 1,34, maju 0,35
    .bulat(.7,.4,.06,.08,'#2b4a50',0,1.34,.35)
    // ↓ blangkon bagian bawah: tabung merah bata tua: jari jari 0,47, panjang 0,17. Letak: naik 1,67
    .sil(.47,.17,'#6b3a2a',0,1.67,0,0,0,.45,24)
    .bola(.45,'#85503d',0,1.72,0,.55,20) // blangkon bagian atas: bola merah bata: jari jari 0,45. Letak: naik 1,72
    .bola(.12,'#85503d',0,1.72,-.46,1)   // mondolan blangkon: bola merah bata: jari jari 0,12. Letak: naik 1,72, mundur 0,46
    // ↓ tepi blangkon: cincin cokelat muda: jari jari 0,45, tebal 0,03. Letak: naik 1,63
    .cincin(.45,.03,'#d9b87c',0,1.63,0,Math.PI/2)
    .bola(.1,'#ffffff',-.11,1.17,.38,.62) // kumis: bola putih: jari jari 0,1. Letak: kiri 0,11, naik 1,17, maju 0,38
    .bola(.1,'#ffffff',.11,1.17,.38,.62)  // kumis: bola putih: jari jari 0,1. Letak: kanan 0,11, naik 1,17, maju 0,38
    .kotak(.44,.12,.03,O,0,.62,.4);       // sabuk: balok merah bata: lebar 0,44, tinggi 0,12, tebal 0,03. Letak: naik 0,62, maju 0,4
  for(let i=0;i<5;i++)c.kotak(.05,.3,.02,i%2?O:'#d9b87c',-.3+i*.15,.36,.405); // lima garis kain
  g.add(c.jadi(mat));                     // gabungkan lalu pasang
  const mt=new Cetak()                    // mata yang menyala
    // ↓ mata: tabung krem: jari jari 0,055, panjang 0,02. Letak: kiri 0,14, naik 1,38, maju 0,39
    .sil(.055,.02,'#ffe9a8',-.14,1.38,.39,Math.PI/2)
    // ↓ mata: tabung krem: jari jari 0,055, panjang 0,02. Letak: kanan 0,14, naik 1,38, maju 0,39
    .sil(.055,.02,'#ffe9a8',.14,1.38,.39,Math.PI/2)
    .jadi(nyala,false);                                // gabungkan semua potongan jadi satu benda
  g.add(mt);                                           // pasang ke robot
  g.mata=mt;                                           // simpan matanya supaya bisa berkedip
  g.tangan=[-1,1].map(s=>{                             // dua tangan
    const p=new THREE.Group();                         // wadah satu tangan
    p.position.set(s*.52,.8,.08);                      // letak bahu
    p.add(new Cetak().sil(.1,.5,'#d9b87c',0,-.22,0,0,0,.09,12).bola(.12,'#f5efdf',0,-.5,0).jadi(mat)); // lengan dan telapak
    p.rotation.z=s*.35;                                // tangan sedikit terbuka
    g.add(p);                                          // pasang ke badan
    return p                                           // kembalikan tangannya
  });                                                  // akhir dari: dua tangan
  return g                                             // kembalikan robotnya
}                                                      // akhir dari: robot Mbah Wignyo
export function kedip(m,t){                            // membuat mata berkedip: m = mata, t = waktu
  const k=(t%3.4)<.12;                                 // berkedip sebentar tiap 3,4 detik
  m.scale.y=k?.15:1;                                   // pipihkan mata saat berkedip
  m.position.y=k?1.17:0                                // jaga letak matanya
}                                                      // akhir dari: membuat mata berkedip
export function sepeda(mat,w='#c0755f',s=1){           // sepeda: w = warna rangka, s = besar
  const g=new THREE.Group(),c=new Cetak(),k='#2b3f49'; // wadah, penampung bentuk, dan warna gelap
  // ↓ rangka utama: pipa merah bata: tebal 0,025, mengikuti titik titiknya
  c.pipa([[-.42,.3,0],[-.1,.68,0],[.32,.66,0],[-.02,.3,0],[-.42,.3,0]],.025,w,30,false,6)
    .pipa([[-.1,.68,0],[-.02,.3,0]],.025,w,4,false,6) // batang tengah: pipa merah bata: tebal 0,025, mengikuti titik titiknya
    .pipa([[.3,.76,0],[.42,.3,0]],.025,w,4,false,6)   // garpu depan: pipa merah bata: tebal 0,025, mengikuti titik titiknya
    .kotak(.2,.045,.1,k,-.13,.76,0) // sadel: balok biru tua: lebar 0,2, tinggi 0,045, tebal 0,1. Letak: kiri 0,13, naik 0,76
    .kotak(.04,.03,.36,k,.3,.8,0); // setang: balok biru tua: lebar 0,04, tinggi 0,03, tebal 0,36. Letak: kanan 0,3, naik 0,8
  g.add(c.jadi(mat));                                 // gabungkan lalu pasang
  g.roda=[-.42,.42].map(x=>{                          // dua roda
    const r=new Cetak().cincin(.28,.028,k,0,0,0);     // ban: cincin biru tua: jari jari 0,28, tebal 0,028
    for(let i=0;i<4;i++)r.kotak(.54,.012,.012,'#cfd4d2',0,0,0,0,0,i*Math.PI/4); // jari jari roda
    const m=r.jadi(mat);                              // gabungkan rodanya
    m.position.set(x,.3,0);                           // letak roda
    g.add(m);                                         // pasang ke sepeda
    return m                                          // kembalikan rodanya supaya bisa berputar
  });                                                 // akhir dari: dua roda
  g.scale.setScalar(s);                               // besar sepeda
  return g                                            // kembalikan sepedanya
}                                                     // akhir dari: sepeda
// ↓ motor dan pengendaranya: w = warna motor, helm, jaket, kotak = warna kotak kiriman
export function motor(mat,w='#c0755f',{helm='#f5efdf',jaket='#5f8f92',kotak=null}={}){
  const g=new THREE.Group(),c=new Cetak(),k='#22292e'; // wadah, penampung bentuk, dan warna ban
  for(const x of[-.42,.42])c.cincin(.17,.07,k,x,.22,0).sil(.08,.1,'#cfd4d2',x,.22,0,Math.PI/2,0,.08,10); // dua roda
  // ↓ badan motor: balok bersudut bulat merah bata: lebar 0,62, tinggi 0,2, tebal 0,22. Letak: kiri 0,12, naik 0,44
  c.bulat(.62,.2,.22,.08,w,-.12,.44,0)
    // ↓ jok: balok bersudut bulat biru tua: lebar 0,44, tinggi 0,09, tebal 0,24. Letak: kiri 0,2, naik 0,58
    .bulat(.44,.09,.24,.04,k,-.2,.58,0)
    // ↓ bagian depan motor: balok bersudut bulat merah bata: lebar 0,12, tinggi 0,5, tebal 0,2. Letak: kanan 0,32, naik 0,5
    .bulat(.12,.5,.2,.05,w,.32,.5,0,0,0,.22)
    .kotak(.05,.05,.46,k,.24,.8,0) // setang: balok biru tua: lebar 0,05, tinggi 0,05, tebal 0,46. Letak: kanan 0,24, naik 0,8
    .bola(.06,'#fff2c4',.42,.66,0) // lampu depan: bola krem: jari jari 0,06. Letak: kanan 0,42, naik 0,66
    // ↓ pijakan kaki: balok bersudut bulat biru tua: lebar 0,42, tinggi 0,06, tebal 0,18. Letak: kanan 0,06, naik 0,28
    .bulat(.42,.06,.18,.02,k,.06,.28,0);
  // ↓ badan pengendara: balok bersudut bulat sesuai pilihan: lebar 0,26, tinggi 0,4, tebal 0,26. Letak: kiri 0,14, naik 0,84
  c.bulat(.26,.4,.26,.1,jaket,-.14,.84,0,0,0,-.12)
    // ↓ lengan: tabung sesuai pilihan: jari jari 0,05, panjang 0,36. Letak: kanan 0,06, naik 0,86, maju 0,13
    .sil(.05,.36,jaket,.06,.86,.13,0,1.15,.05,8)
    // ↓ lengan: tabung sesuai pilihan: jari jari 0,05, panjang 0,36. Letak: kanan 0,06, naik 0,86, mundur 0,13
    .sil(.05,.36,jaket,.06,.86,-.13,0,1.15,.05,8)
    .bola(.16,helm,-.08,1.16,0,1,16) // helm: bola sesuai pilihan: jari jari 0,16. Letak: kiri 0,08, naik 1,16
    // ↓ kaca helm: balok biru kehijauan tua: lebar 0,05, tinggi 0,1, tebal 0,2. Letak: kanan 0,06, naik 1,17
    .kotak(.05,.1,.2,'#2b3f49',.06,1.17,0)
    // ↓ kaki pengendara: tabung biru kehijauan tua: jari jari 0,065, panjang 0,36. Letak: kanan 0,02, naik 0,6, maju 0,12
    .sil(.065,.36,'#33454d',.02,.6,.12,0,1.3,.06,8)
    // ↓ kaki pengendara: tabung biru kehijauan tua: jari jari 0,065, panjang 0,36. Letak: kanan 0,02, naik 0,6, mundur 0,12
    .sil(.065,.36,'#33454d',.02,.6,-.12,0,1.3,.06,8);
  if(kotak)c.bulat(.36,.34,.36,.04,kotak,-.52,.82,0);      // kotak kiriman kalau ada
  g.add(c.jadi(mat));                                      // gabungkan lalu pasang
  return g                                                 // kembalikan motornya
}                                                          // akhir dari: motor dan pengendaranya
export function palem(c,x,y,z,s=1){                        // pohon palem: letak dan besar
  c.sil(.05*s,1.1*s,'#94695a',x,y+.55*s,z,0,.08,.075*s,8); // batang palem
  for(let i=0;i<7;i++){                                    // 7 daun
    const a=i/7*6.283;                                     // arah daun
    // ↓ satu daun
    c.tambah(new THREE.SphereGeometry(.3,8,5),i%2?'#7f9b82':'#93b08e',x-.05*s+Math.cos(a)*.24*s,y+1.12*s,z+Math.sin(a)*.24*s,0,-a,-.35,1*s,.14*s,.36*s)
  }        // akhir dari: 7 daun
  return c // kembalikan penampungnya
}          // akhir dari: pohon palem
// ↓ kotak kiriman: letak, besar, warna, lengkap dengan lakbannya
export function kotakKirim(c,x,y,z,s=.3,w='#cfa77a'){ return c.bulat(s,s*.8,s,.02,w,x,y+s*.4,z).kotak(s*.2,s*.81,s*1.01,'#e8d3ad',x,y+s*.4,z) }
