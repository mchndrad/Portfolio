// BERKAS INI: tanah, lorong lift, dan kerangka semua ruang 3D
// Dunia satu halaman: tanah yang dibelah, poros lift, dan ruang ruang di dalamnya
import {THREE,clamp,lerp,ss,eo,eio,acak,JARAK,TINGGI,buang,JUDUL} from './inti.js' // alat dasar 3D
import {papan,Cetak,bahan,matahari,chandra,mergeGeometries} from './alat.js' // alat pembuat benda
// ↓ RW lebar ruang, RH tinggi ruang, RD kedalaman ruang
export const RW=6.2, RH=4.5, RD=2.9           // ukuran ruang, sama di laptop dan HP
// ↓ SX letak lorong lift, SW setengah lebar lorong
export const SX=RW/2+.62, SW=.38              // poros lift
// ↓ program kartu grafis: mencatat posisi tiap titik tanah
const BUMI_V=`varying vec3 vP; varying vec3 vW; void main(){vP=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}`
// ↓ program kartu grafis: mewarnai tanah. Ditulis dalam bahasa GLSL, jadi komentarnya dikumpulkan di sini, urut dari atas:
// baris 1: data yang dipakai: letak titik, tinggi tanah (y0), warna atas (c1), warna bawah (c2), warna rumput, letak senter
// baris 2: h = pembuat angka acak, n = pembuat bercak halus dari angka acak itu
// baris 3: hitung lapisan tanah. w = garis lapisan bergelombang, 2.3 = tebal satu lapisan, t = seberapa dalam (0 atas, 1 bawah)
// baris 4: k = warna tanah, dari c1 ke c2 makin ke bawah, tiap lapisan sedikit beda, batas lapisannya lebih gelap
// baris 5: bintik batu kecil yang lebih terang. 0.94 = makin kecil angkanya, makin banyak batunya
// baris 6: guratan halus mendatar
// baris 7: tanah di sekitar lift lebih terang. 0.34 = kuat terangnya
// baris 8: bagian paling atas diberi warna rumput
// baris 9: hasil akhir warnanya
// baris 10: sesuaikan dengan warna layar, bawaan Three.js, jangan dihapus
// baris 11: penutup program
const BUMI_F=`precision highp float; varying vec3 vP; varying vec3 vW; uniform float y0,G,dalam; uniform vec3 c1,c2,rumput; uniform vec2 senter;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){ float w=(n(vec2(vP.x*.42,vP.y*.1))-.5)*1.5+(n(vec2(vP.x*1.6,3.))-.5)*.3; float d=y0-vP.y+w; float s=d/2.3; float l=floor(s); float t=clamp((y0-vP.y)/dalam,0.,1.);
 vec3 k=mix(c1,c2,t); k*=.955+.09*h(vec2(l,2.7)); k*=1.-.10*smoothstep(.10,.0,fract(s));
 vec2 q=vP.xy*4.6; vec2 g=floor(q); float bint=step(.94,h(g))*(1.-smoothstep(.10,.17,length(fract(q)-.5-(vec2(h(g+3.),h(g+7.))-.5)*.5))); k=mix(k,k*1.32,bint*.6);
 k*=.965+.06*smoothstep(.45,.62,n(vec2(vP.x*.7+vP.y*.16,vP.y*5.2)));
 vec2 e=vW.xy-senter; k*=1.+.34*exp(-dot(e,e)*.16);
 k=mix(rumput,k,smoothstep(.0,.03,y0-vP.y-.13-(n(vec2(vP.x*5.,1.))*.13)));
 gl_FragColor=vec4(pow(k,vec3(2.2)),1.);
 #include <colorspace_fragment>
}`
const lubang=(x0,y0,x1,y1,r,p=new THREE.Path())=>{  // membuat bentuk lubang kotak bersudut bulat
  p.moveTo(x0+r,y0);                                // mulai dari kiri bawah
  p.lineTo(x1-r,y0);                                // garis bawah
  p.quadraticCurveTo(x1,y0,x1,y0+r);                // sudut kanan bawah
  p.lineTo(x1,y1-r);                                // garis kanan
  p.quadraticCurveTo(x1,y1,x1-r,y1);                // sudut kanan atas
  p.lineTo(x0+r,y1);                                // garis atas
  p.quadraticCurveTo(x0,y1,x0,y1-r);                // sudut kiri atas
  p.lineTo(x0,y0+r);                                // garis kiri
  p.quadraticCurveTo(x0,y0,x0+r,y0);                // sudut kiri bawah
  return p                                          // kembalikan bentuknya
}                                                   // akhir dari: membuat bentuk lubang kotak bersudut bulat
const v3=h=>{                                       // mengubah kode warna jadi tiga angka untuk kartu grafis
  const c=new THREE.Color(h).convertLinearToSRGB(); // baca warnanya
  return new THREE.Vector3(c.r,c.g,c.b)             // merah, hijau, biru
}                                                   // akhir dari: mengubah kode warna jadi tiga angka untuk kartu grafis

// lebar ruang dan letaknya. Dipakai juga untuk menghitung lebar kolom teks di sebelahnya
export function ukurRuang(S){         // menghitung besar dan letak ruang 3D di layar
  if(S.tegak){                        // untuk layar tegak seperti HP
    const sk=Math.min(S.L/(RW+SW*2+.72),lerp(.5,.68,clamp((S.h-620)/230))); // besar ruang, mengikuti lebar dan tinggi layar
    return {sk,X:-(-RW/2+SX+SW)/2*sk} // ruang diletakkan di tengah
  }                                   // akhir dari: untuk layar tegak seperti HP
  const sk=Math.min(1.44,S.L*(S.h<521?.445:.508)/(RW+SW*2+.3)); // untuk laptop: besar ruang, paling besar 1,44
  return {sk,X:S.L/2-.4-(SX+SW)*sk}   // ruang diletakkan di sisi kanan
}                                     // akhir dari: menghitung besar dan letak ruang 3D di layar
// ↓ membangun dunia satu halaman: tanah, lorong lift, dan semua ruang
export function buatDunia(S,A,{ruang,tanah,permukaan,bahasa,dasarM=0}){
  const teg=S.tegak,                              // benar kalau layarnya tegak
    R=acak(11),                                   // pembuat angka acak
    N=ruang.length,                               // jumlah ruang
    sc=new THREE.Scene(),                         // panggung 3D
    cam=new THREE.PerspectiveCamera(35,1,.1,120), // kamera: sudut 35 derajat
    W=new THREE.Group();                          // wadah semua isi dunia
  sc.add(W)                                       // masukkan wadah ke panggung
  sc.background=new THREE.Color(permukaan?'#cfdcd6':tanah[0]) // warna latar: langit untuk Beranda, tanah untuk halaman lain
  // ↓ G jarak antar ruang, y0 permukaan tanah, bawah batas terbawah
  const G=teg?17.6:8.9, y0=permukaan?0:teg?30:14, bawah=-(N-1)*G-16, i0=permukaan?1:0
  // ↓ cahaya matahari: warna langit, warna pantulan, kekuatan, dan arah
  const L=matahari(sc,{langit:'#f6f1e6',tanah:'#6d8a88',i:1.55,im:2.0,mata:'#f8ecd6',pos:[-4,7,10],ukur:teg?5.6:8.4,peta:teg?1536:2048}),
    mat=bahan(),                                           // bahan untuk benda biasa
    nyala=new THREE.MeshBasicMaterial({vertexColors:true}) // bahan untuk benda yang menyala
  // potongan tanah
  const s=new THREE.Shape();                         // bentuk tanah
  s.moveTo(-34,y0);                                  // mulai dari kiri atas
  s.lineTo(34,y0);                                   // ke kanan atas
  s.lineTo(34,bawah);                                // ke kanan bawah
  s.lineTo(-34,bawah)                                // ke kiri bawah
  const dasar=-(N-1)*G-.12;                          // dasar lorong lift
  for(let i=i0;i<N;i++)s.holes.push(lubang(-RW/2,-i*G,RW/2,-i*G+RH,.36)); // lubangi tanah di tiap ruang
  s.holes.push(lubang(SX-SW,dasar,SX+SW,y0-.02,.06)) // lubangi tanah untuk lorong lift
  const U={                                          // angka yang dikirim ke pewarna tanah
    y0:{value:y0},                                   // tinggi permukaan tanah
    G:{value:G},                                     // jarak antar ruang
    dalam:{value:y0-bawah},                          // kedalaman tanah
    c1:{value:v3(tanah[0])},                         // warna tanah bagian atas
    c2:{value:v3(tanah[1])},                         // warna tanah bagian bawah
    rumput:{value:v3('#8aa88e')},                    // warna rumput di permukaan
    senter:{value:new THREE.Vector2(99,99)}          // letak cahaya senter yang mengikuti kursor
  }                                                  // akhir dari: angka yang dikirim ke pewarna tanah
  // ↓ pasang tanahnya
  W.add(new THREE.Mesh(new THREE.ShapeGeometry(s,9),new THREE.ShaderMaterial({uniforms:U,vertexShader:BUMI_V,fragmentShader:BUMI_F})))
  // di HP poros lift ditimbun tanah di belakang teks, dan baru terbuka waktu liftnya jalan
  let tutup=null;                                      // penutup lorong lift, hanya dipakai di HP
  if(teg){                                             // di HP lorong lift ditutup supaya tidak menembus teks
    const l=[];                                        // kumpulan potongan penutup
    for(let i=i0;i<N;i++){                             // satu penutup untuk tiap celah antar ruang
      const b=-i*G+RH+.35,                             // batas bawah penutup
        a=Math.min(b+12.2,permukaan&&i===1?y0-.6:1e3), // batas atas penutup
        q=new THREE.PlaneGeometry(SW*2+.5,a-b);        // bentuk datarnya
      q.translate(SX,(a+b)/2,.014);                    // geser ke lorong lift
      l.push(q)                                        // masukkan ke kumpulan
    }                                                  // akhir dari: satu penutup untuk tiap celah antar ruang
    tutup=new THREE.Mesh(mergeGeometries(l),new THREE.ShaderMaterial({ // gabungkan jadi satu benda
      transparent:true,                                // bisa tembus pandang
      depthWrite:false,                                // tidak menutupi benda lain
      uniforms:{...U,tutup:{value:1}},                 // angkanya sama dengan tanah, ditambah seberapa tertutup
      // ↓ pakai program posisi tanah dengan tambahan
      vertexShader:BUMI_V.replace('varying vec3 vP;','varying vec3 vP; varying vec2 vU;')
        .replace('vP=position;','vP=position; vU=uv;'), // catat juga letak di permukaannya
      // ↓ pakai pewarna tanah dengan tambahan
      fragmentShader:BUMI_F.replace('varying vec3 vP;','varying vec3 vP; varying vec2 vU; uniform float tutup;')
        // ↓ pinggirnya memudar halus
        .replace('vec4(pow(k,vec3(2.2)),1.)','vec4(pow(k,vec3(2.2)),tutup*smoothstep(0.,.09,vU.y)*(1.-smoothstep(.93,1.,vU.y)))')
    }));                               // akhir dari: gabungkan jadi satu benda
    tutup.renderOrder=3;               // digambar setelah benda lain
    W.add(tutup)                       // pasang ke dunia
  }                                    // akhir dari: di HP lorong lift ditutup supaya tidak menembus teks
  const st=new Cetak(), nl=new Cetak() // st menampung benda biasa, nl menampung benda menyala
  // poros lift
  const atas=permukaan?y0:y0,                       // batas atas lorong
    pj=atas-dasar,                                  // panjang lorong
    my=(atas+dasar)/2,                              // titik tengah lorong
    gl=new THREE.Color(tanah[1]).multiplyScalar(.62).getStyle() // warna dinding lorong, lebih gelap dari tanah
  st.kotak(SW*2+.3,pj,.1,gl,SX,my,-1.5)             // dinding belakang lorong
    .kotak(.08,pj,1.5,gl,SX-SW-.04,my,-.8)          // dinding kiri lorong
    .kotak(.08,pj,1.5,gl,SX+SW+.04,my,-.8)          // dinding kanan lorong
    .kotak(SW*2,.12,1.4,'#94695a',SX,dasar+.0,-.8); // lantai lorong
  for(const x of[-SW+.08,SW-.08])st.kotak(.035,pj,.05,'#cfae72',SX+x,my,-1.05) // dua rel lift
  for(let y=atas-1;y>dasar;y-=1.5)st.kotak(SW*2,.06,.06,'#94695a',SX,y,-1.25) // palang rel tiap 1,5 satuan
  // ruang kosong: dinding, lantai, atap, balok kayu, bibir lubang
  const K=ruang.map((r,i)=>{                         // bangun kerangka tiap ruang
    const b=-i*G;                                    // tinggi lantai ruang ini
    if(i<i0)return {b,r};                            // permukaan tanah tidak punya dinding
    const d=r.dind||'#c9b79a',l=r.lant||'#a5806c',cy=b+RH/2,Z=-RD/2-.05 // warna dinding, warna lantai, titik tengah
    st.kotak(RW+.6,RH+.6,.1,d,0,cy,-RD)              // dinding belakang
      .kotak(RW+.4,.12,RD,l,0,b-.06,Z)               // lantai
      .kotak(RW+.4,.12,RD,d,0,b+RH+.06,Z)            // langit langit
      .kotak(.12,RH,RD,d,-RW/2-.06,cy,Z)             // dinding kiri
      .kotak(.12,RH,RD,d,RW/2+.06,cy,Z)              // dinding kanan
    if(!r.polos){                                    // tiang kayu, kecuali ruang yang diminta polos
      const kb=r.kayu||'#94695a';                    // warna kayu
      for(const x of[-2.72,2.72])st.bulat(.17,RH,.17,.03,kb,x,cy,-RD+.14); // dua tiang di kiri dan kanan
      st.bulat(RW,.17,.2,.03,kb,0,b+RH-.16,-RD+.16); // balok di atas
      for(const a of[-1,1])st.kotak(.1,.7,.1,kb,a*2.48,b+RH-.46,-RD+.15,0,0,a*.75) // dua penyangga miring
    }                                                // akhir dari: tiang kayu, kecuali ruang yang diminta polos
    st.kotak(RW+.2,.1,.06,l,0,b+.05,-RD+.08)         // garis di bawah dinding belakang
    // lampu gantung
    for(const x of r.lampu||[-1.5,1.5]){ // lampu gantung, letaknya bisa beda tiap ruang
      // ↓ kabel dan tudung lampu
      st.sil(.012,.4,'#33454d',x,b+RH-.2,-1.1,0,0,.012,6).kerucut(.17,.17,'#33454d',x,b+RH-.43,-1.1,16);
      nl.bola(.075,'#ffeebd',x,b+RH-.53,-1.1,1,10) // bola lampunya
    }                                              // akhir dari: lampu gantung, letaknya bisa beda tiap ruang
    return {b,r}                                   // catat tinggi lantai dan data ruang
  })                                               // akhir dari: bangun kerangka tiap ruang
  const bib=lubang(-RW/2-.1,-.1,RW/2+.1,RH+.1,.42,new THREE.Shape()); // bentuk bingkai di sekeliling ruang
  bib.holes.push(lubang(-RW/2,0,RW/2,RH,.36));     // lubang di tengah bingkai
  // ↓ jadikan bingkai tebal 0,1 dengan tepi membulat
  const bg=new THREE.ExtrudeGeometry(bib,{depth:.1,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:8});
  bg.deleteAttribute('uv')                // buang data yang tidak dipakai
  for(let i=i0;i<N;i++)st.tambah(bg,new THREE.Color(tanah[0]) // pasang bingkai di tiap ruang
    .lerp(new THREE.Color(tanah[1]),i/N)  // warnanya makin ke bawah makin gelap
    .lerp(new THREE.Color('#ffffff'),.12) // dibuat sedikit lebih terang dari tanah
    .getStyle(),0,-i*G,-.02)              // letak bingkai mengikuti ruang
  // batu, permata, fosil, akar
  // ↓ mengecek apakah titik ini mengenai ruang atau lorong
  const isi=(x,y,p=.4)=>K.some((k,j)=>j>=i0&&x>-RW/2-p&&x<RW/2+p&&y<k.b+RH+p&&y>k.b-p)||Math.abs(x-SX)<SW+.3
  // di sekitar teks dibiarkan bersih, supaya tulisannya gampang dibaca
  // ↓ mengecek apakah titik ini berada di belakang teks
  const tenang=(x,y)=>K.some((k,j)=>(!permukaan||j)&&(teg?y>k.b+RH&&y<k.b+RH+9.6:x<-RW/2&&x>-RW/2-9&&Math.abs(y-k.b-RH/2)<Math.max(4.4,5/ukurRuang(S).sk)))
  const bw=[                                                 // tiga warna batu di tanah
    new THREE.Color(tanah[0]).multiplyScalar(1.5).getStyle(), // lebih terang dari tanah atas
    new THREE.Color(tanah[0]).multiplyScalar(.7).getStyle(), // lebih gelap dari tanah atas
    new THREE.Color(tanah[1]).multiplyScalar(1.7).getStyle() // lebih terang dari tanah bawah
  ],                                                         // akhir dari: tiga warna batu di tanah
    lb=teg?9:26                                              // lebar sebaran batu
  for(let i=0,n=(teg?46:62)*N;i<n;i++){                      // jumlah batu: 46 per ruang di HP, 62 di laptop
    const x=(R()-.5)*lb-(teg?0:2.5),y=(permukaan?-.8:6)-R()*((N-1)*G+(permukaan?6:14)); // letak acak batu
    if(isi(x,y)||tenang(x,y))continue;                       // lewati kalau mengenai ruang atau teks
    const g=i%23==0;                                         // tiap 23 batu ada satu kristal
    // ↓ gambar kristal atau batu biasa
    if(g)for(let q=0;q<4;q++)st.tambah(new THREE.OctahedronGeometry(.07+R()*.06),['#d9b87c','#9fc9bd','#e6d3a6'][i%3],x+(R()-.5)*.24,y+(R()-.5)*.18,.02,R()*3,R()*3,0,1,1.5,.8); else st.batu(.045+R()*.11,bw[i%3],x,y,.01,R()*6,.72,.55)
  }                                                   // akhir dari: jumlah batu
  const fosil=(x,y,u)=>{                              // membuat fosil kerang
    for(let i=0;i<22;i++){                            // 22 bulatan yang melingkar
      const a=i*.42,r=u*(.12+i*.04);                  // arah dan jarak bulatan ini
      st.bola(u*(.05+i*.0062),'#cdbd97',x+Math.cos(a)*r,y+Math.sin(a)*r,.0,1,8) // satu bulatan, makin ke luar makin besar
    }                                                 // akhir dari: 22 bulatan yang melingkar
  }                                                   // akhir dari: membuat fosil kerang
  const tulang=(x,y,u,q)=>{                           // membuat fosil tulang
    st.sil(.05*u,.7*u,'#cdbd97',x,y,.01,0,q,.05*u,8); // batang tulang
    // ↓ empat bulatan di ujung ujungnya
    for(const s2 of[-1,1])for(const k of[-1,1])st.bola(.085*u,'#cdbd97',x-Math.sin(q)*s2*.36*u+Math.cos(q)*k*.055*u,y+Math.cos(q)*s2*.36*u+Math.sin(q)*k*.055*u,.02,1,8)
  }                                        // akhir dari: membuat fosil tulang
  for(let i=teg?i0:0;i<N;i++){             // taruh satu fosil di bawah tiap ruang
    const a=teg?(i%2?1.2:-1.3):(i%2?1.7:-1.5), y=-i*G-(teg?1.35:2.15); // letak fosil
    if(!isi(a,y,.9)){ i%2?tulang(a,y,teg?1:1.3,.8+i):fosil(a,y,teg?.55:.8) } // bergantian tulang dan kerang
  }                                        // akhir dari: taruh satu fosil di bawah tiap ruang
  W.add(st.jadi(mat),nl.jadi(nyala,false)) // jadikan satu benda lalu pasang
  // lift dan penumpangnya
  const lift=new THREE.Group();                  // kereta lift
  {                                              // bagian pembuat lift
    const c=new Cetak(),O='#c0755f',Y='#e0c284'; // penampung benda dan warna lift
    c.kotak(.62,.06,.72,O,0,0,0).kotak(.62,.06,.72,O,0,1.18,0); // lantai dan atap lift
    for(const x of[-.28,.28])for(const z of[-.33,.33])c.kotak(.04,1.18,.04,Y,x,.59,z); // empat tiang lift
    // ↓ dua pagar depan dan gantungan di atas
    c.kotak(.62,.05,.03,Y,0,.42,.34).kotak(.62,.05,.03,Y,0,.2,.34).cincin(.09,.02,Y,0,1.27,0);
    lift.add(c.jadi(mat));                              // pasang badan lift
    const o=chandra(mat,{helm:'#d9b87c'});              // orang di dalam lift
    o.scale.setScalar(.66);                             // besarnya 0,66 dari ukuran asli
    o.position.set(0,.03,.02);                          // letaknya di dalam lift
    lift.add(o);                                        // masukkan ke lift
    lift.o=o;                                           // simpan supaya bisa digerakkan
    lift.d=papan(.5,.2,150,(x,w,h,d)=>{                 // papan angka kedalaman
      x.fillStyle='#f5efdf';                            // warna papan
      x.beginPath();                                    // mulai bentuk baru
      x.roundRect(1,1,w-2,h-2,12);                      // kotak bersudut bulat
      x.fill();                                         // isi warnanya
      x.fillStyle='#23434b';                            // warna tulisan
      x.font=`400 ${h*.66}px ${JUDUL}`;                 // jenis dan ukuran huruf
      x.textAlign='center';                             // tulisan rata tengah
      x.fillText(`${d} m`,w/2,h*.735)                   // tulis kedalamannya, contoh 14 m
    });                                                 // akhir dari: papan angka kedalaman
    lift.d.position.set(0,.31,.362);                    // letak papan di depan lift
    lift.add(lift.d)                                    // pasang ke lift
  }                                                     // akhir dari: bagian pembuat lift
  W.add(lift)                                           // pasang lift ke dunia
  const tali=new Cetak().kotak(.022,1,.022,'#e0c284').jadi(mat,false); // tali lift
  W.add(tali)                                           // pasang tali
  const lampuL=new THREE.PointLight('#f0cf9a',5,5,1.7); // lampu di dalam lift
  lampuL.position.set(-.1,.9,.8);                       // letak lampunya
  lift.add(lampuL)                                      // pasang ke lift
  const lr=[0,1].map(()=>{                              // dua lampu yang berpindah mengikuti ruang
    const p=new THREE.PointLight('#ffdf9e',9,8,1.4);    // warna, kekuatan, dan jangkauan lampu
    sc.add(p);                                          // pasang lampu
    return p                                            // kembalikan lampunya
  })                                                    // akhir dari: dua lampu yang berpindah mengikuti ruang
  // debu
  // ↓ jumlah debu, tempat bentuknya, dan daftar posisinya
  const NB=teg?70:140,db=new THREE.BufferGeometry(),dp=new Float32Array(NB*3);
  for(let i=0;i<NB;i++){dp[i*3]=(R()-.5)*RW;dp[i*3+1]=R()*RH;dp[i*3+2]=-.2-R()*2.2} // sebar debu secara acak di dalam ruang
  db.setAttribute('position',new THREE.BufferAttribute(dp,3)); // kirim posisinya
  // ↓ warna dan ukuran debu
  const debu=new THREE.Points(db,new THREE.PointsMaterial({color:'#ffeec4',size:teg?.035:.03,transparent:true,opacity:.7,depthWrite:false}));
  W.add(debu) // pasang debu

  // isi ruang dibangun bertahap, yang terdekat lebih dulu
  const D=ruang.map(()=>null)          // daftar isi ruang, awalnya kosong
  const bangun=i=>{                    // membangun isi satu ruang
    if(i<0||i>=N||D[i])return false;   // lewati kalau nomornya salah atau sudah dibangun
    const g=new THREE.Group();         // wadah isi ruang
    g.position.y=-i*G;                 // letaknya mengikuti nomor ruang
    const c=new Cetak(),n=new Cetak(); // penampung benda biasa dan benda menyala
    // ↓ semua alat yang dibutuhkan pembuat ruang
    const o={g,c,n,mat,nyala,R:acak(31+i*7),t:q=>typeof q==='string'?q:q[bahasa],S,A,teg,G,W:RW,H:RH,D:RD}
    let l=null;                                         // hasil pembuatan
    try{ l=ruang[i].buat(o) }catch(e){ console.error('ruang',i,e) } // buat isinya, kalau gagal ruang lain tetap jalan
    if(c.g.length)g.add(c.jadi(mat));                   // pasang benda biasa
    if(n.g.length)g.add(n.jadi(nyala,false));           // pasang benda menyala
    W.add(g);                                           // masukkan ke dunia
    D[i]={g,l:typeof l==='function'?{langkah:l}:l||{}}; // catat isi dan gerakannya
    return true                                         // tanda berhasil
  }                                                     // akhir dari: membangun isi satu ruang
  let sk=1,X=0,fl=0,fl0=0,mulai=0,loncat=0,kr=-1;       // besar, letak, dan keadaan gerak saat ini
  const camR=new THREE.PerspectiveCamera(35,1,.1,120),  // kamera bantu untuk menghitung letak judul
    camN=new THREE.PerspectiveCamera(35,1,.1,120),      // kamera bantu saat sedang digulir
    kenalan=new THREE.Matrix4();                        // catatan posisi kamera
  const _v=new THREE.Vector3()                          // penampung sementara
  const ukur=()=>{                                      // menghitung ulang ukuran dunia
    cam.aspect=S.aspek;                                 // bentuk layar
    ({sk,X}=ukurRuang(S));                              // besar dan letak ruang
    if(teg){                                            // di layar tegak ruangnya di bagian bawah
      const pil=(S.pil||78)/S.h*TINGGI;                 // tinggi tombol lift di layar
      fl=-TINGGI/2+pil+.18;                             // letak lantai ruang di layar
      fl0=-TINGGI/2+pil+.55                             // letak lantai untuk ruang pembuka
    } else { fl=-RH*sk/2-.22; fl0=-3.15 }               // di laptop ruangnya di tengah tinggi layar
    W.scale.setScalar(sk);                              // pasang besarnya
    W.position.x=X                                      // pasang letaknya
  }                                                     // akhir dari: menghitung ulang ukuran dunia
  ukur()                                                // hitung sekarang
  const fokus=P=>{                                      // tinggi yang harus dilihat kamera di ruang nomor P
    const a=clamp(P,0,N-1),i=Math.floor(a),f=a-i;       // ruang sekarang dan seberapa jauh menuju berikutnya
    const L0=j=>-j*G*sk-(permukaan&&j===0?fl0:fl);      // tinggi pandang satu ruang
    return i>=N-1?L0(N-1):lerp(L0(i),L0(i+1),lerp(f,ss(0,1,f),S.hp?0:.4)) // bergerak halus dari ruang ini ke berikutnya. Di HP rata supaya pas dengan jari
  }                                                     // akhir dari: tinggi yang harus dilihat kamera di ruang nomor P
  // tinggi kamera sekarang, termasuk gerakan waktu datang dan pergi
  const mata=()=>{                     // tinggi kamera saat ini
    const b=S.masuk<1?1-eo(S.masuk):0; // gerakan masuk saat halaman baru dibuka
    return fokus(S.P)+(b*2.6-S.keluar*S.keluar*2.4)*(S.arah||1) // tambahkan gerakan masuk dan keluar halaman
  }                                    // akhir dari: tinggi kamera saat ini
  return {                             // yang bisa dipakai mesin utama
    sc,                                // panggungnya
    cam,                               // kameranya
    ukur,                              // penghitung ukuran
    N,                                 // jumlah ruang
    bangun,                            // pembangun ruang
    teg,                               // layar tegak atau bukan
    permukaan:!!permukaan,             // punya langit atau tidak
    mata,                              // tinggi kamera
    // letak piksel di layar menjadi letak di dunia, dihitung waktu lift berhenti di ruang ke i
    keDunia(i,px,py){                                     // mengubah titik di layar jadi titik di dunia 3D
      if(kr!==i){                                         // siapkan kamera bantu kalau ruangnya berganti
        kr=i;                                             // catat ruangnya
        const g=X*(teg?.4:.62);                           // geseran kamera ke samping
        camR.aspect=S.aspek;                              // samakan bentuk layar
        camR.position.set(g,fokus(i)+.35,JARAK);          // samakan letaknya
        camR.rotation.set(-.35/JARAK*.9,0,0);             // samakan kemiringannya
        camR.setViewOffset(S.w,S.h,-g/S.L*S.w,0,S.w,S.h); // samakan geserannya
        camR.updateMatrixWorld(true)                      // hitung posisinya
      }                                                   // akhir dari: siapkan kamera bantu kalau ruangnya berganti
      // ↓ arahkan garis lurus dari kamera ke titik itu
      const v=new THREE.Vector3(px/S.w*2-1,1-py/S.h*2,.5).unproject(camR).sub(camR.position);
      return v.multiplyScalar(-camR.position.z/v.z).add(camR.position) // titik temunya dengan bidang judul
    },               // akhir dari: mengubah titik di layar jadi titik di dunia 3D
    lupa(){ kr=-1 }, // lupakan hitungan lama
    // kamera sering bergoyang sedikit, jadi letak huruf dihitung ulang supaya tetap menempel pas di tulisannya
    siapLekat(){                                        // menyiapkan kamera bantu setiap bingkai
      const g=X*(teg?.4:.62);                           // geseran kamera ke samping
      camN.aspect=S.aspek;                              // samakan bentuk layar
      camN.position.set(g,mata()+.35,JARAK);            // samakan letaknya
      camN.rotation.set(-.35/JARAK*.9,0,0);             // samakan kemiringannya
      camN.setViewOffset(S.w,S.h,-g/S.L*S.w,0,S.w,S.h); // samakan geserannya
      camN.updateMatrixWorld(true);                     // hitung posisinya
      kenalan.multiplyMatrices(camN.projectionMatrix,camN.matrixWorldInverse); // simpan hasil hitungannya
      cam.updateMatrixWorld(true)                       // perbarui kamera utama
    },                                                  // akhir dari: menyiapkan kamera bantu setiap bingkai
    lekat(x,y,v,z=0){                                   // menjaga judul tetap menempel di teksnya
      v.set(x,y,0).applyMatrix4(kenalan);               // letaknya di layar
      v.z=.5;                                           // ambil titik di depan kamera
      v.unproject(cam).sub(cam.position);               // arah dari kamera
      return v.multiplyScalar((z-cam.position.z)/v.z).add(cam.position) // titik temunya di dunia 3D
    },                                                  // akhir dari: menjaga judul tetap menempel di teksnya
    // jarak tulisan ruang ke i dari tempatnya, dalam piksel, supaya tulisannya ikut bergerak bersama tanahnya
    geserTeks:i=>(mata()-fokus(i))/TINGGI*S.h,        // seberapa jauh teks harus digeser supaya ikut dunia 3D
    batas:p=>S.h*(.5-(p?fl0+5.1*sk:fl+(RH+.12)*sk)/TINGGI)-10, // batas bawah teks di HP supaya tidak menutupi ruang
    ruangSelesai:()=>D.every(Boolean),                // benar kalau semua ruang sudah dibangun
    ada:i=>i<0||i>=N||!!D[i],                         // benar kalau ruang ke i sudah dibangun, atau memang tidak ada
    intip(i){                                         // mengarahkan kamera bantu ke ruang ke i
      if(!D[i])return null;                           // ruangnya belum dibangun
      this.keDunia(i,0,0);                            // arahkan kamera bantunya
      D[i].g.visible=true;                            // tampilkan isinya
      return camR                                     // kembalikan kameranya
    },                                                // akhir dari: mengarahkan kamera bantu ke ruang ke i
    selesaiIntip(i){ D[i].g.visible=Math.abs(S.P-i)<.98 }, // tampilkan hanya kalau memang dekat
    ketuk(nx,ny){                                     // dipanggil saat layar diklik
      loncat=1;                                       // benda di ruang melompat kecil
      const i=Math.round(S.P),d=D[i];                 // ruang yang sedang dilihat
      d?.l?.ketuk?.(nx,ny)                            // beri tahu ruangnya
    },                                                // akhir dari: dipanggil saat layar diklik
    kena(nx,ny,cam2=cam){                             // mengecek apakah yang diklik adalah benda berlink
      const i=Math.round(S.P),d=D[i];                 // ruang yang sedang dilihat
      if(!d?.l?.sasaran)return null;                  // ruang ini tidak punya benda berlink
      const r=new THREE.Raycaster();                  // garis lurus penunjuk
      r.setFromCamera(new THREE.Vector2(nx,ny),cam2); // arahkan dari kamera ke titik klik
      for(const [m,v] of d.l.sasaran){ if(r.intersectObject(m,true).length)return v } // kalau kena, kembalikan alamat linknya
      return null                                     // tidak kena apa apa
    },                                                // akhir dari: mengecek apakah yang diklik adalah benda berlink
    langkah(dt,tenang){                               // dijalankan tiap bingkai gambar
      mulai+=dt;                                      // tambah waktu
      loncat*=Math.exp(-dt*2.4);                      // lompatannya makin lama makin kecil
      // ↓ waktu, posisi gulir, ruang sekarang, dan jarak ke berikutnya
      const t=S.t,P=clamp(S.P,0,N-1),k=Math.min(N-1,Math.floor(P)),f=P-k
      // ↓ tinggi kamera, seberapa jauh dari ruang, dan geseran samping
      const cy=mata(), ay=Math.sin(Math.PI*f), geser=X*(teg?.4:.62)
      const px=S.ptr.x*(teg?.5:.9), py=S.ptr.y*.45;        // kamera ikut bergerak sedikit mengikuti kursor
      const di=D[k]?.l?.kam?.(S.fase[k]||0)||[0,0,0]       // gerakan kamera khusus ruang ini
      cam.position.set(geser+px+di[0]*(1-ay),cy+.35+py+di[1]*(1-ay),JARAK-ay*1.1+di[2]*(1-ay)*0); // letak kamera
      cam.rotation.set(-(py+.35)/JARAK*.9,(px)/JARAK*.9,0) // kemiringan kamera
      const z=1+(di[2]||0)*(1-ay)*.05;                     // perbesaran
      // ↓ geser pandangan supaya ruangnya di sisi kanan
      cam.setViewOffset(S.w,S.h,-geser/S.L*S.w+S.w*(1-1/z)/2,S.h*(1-1/z)/2,S.w/z,S.h/z)
      L.ikut(X,cy,0) // matahari ikut kamera
      if(tutup)tutup.material.uniforms.tutup.value=1-ss(.03,.22,Math.min(f,1-f)) // buka penutup lorong saat sedang pindah ruang
      // lift
      const yb=j=>permukaan&&j===0?.02:-j*G+.02; // tinggi lift di tiap ruang
      // ↓ tinggi lift sekarang, bergerak halus antar ruang
      const kj=Math.min(N-1,k+1), yl=lerp(yb(k),yb(kj),eio(clamp((f-.06)/.88)));
      // ↓ letak lift, bergoyang sedikit saat bergerak cepat
      lift.position.set(SX+Math.sin(t*3)*.004*(1+Math.min(8,Math.abs(S.v))*2),yl,-.66);
      lift.d.lukis(Math.round(dasarM+(permukaan?P*14:8+P*14))); // angka kedalaman di papan lift, 14 meter tiap ruang
      lift.o.tangan[0].rotation.z=-.16-ss(.02,.3,ay)*2.4;  // orang di lift mengangkat tangan saat bergerak
      lift.o.position.y=.03+Math.abs(Math.sin(t*2.4))*.012 // badannya naik turun seperti bernapas
      const ty=permukaan?1.95:y0;                          // ujung atas tali
      tali.position.set(SX,(ty+yl+1.2)/2,-.66);            // letak tali
      tali.scale.y=Math.max(.01,ty-yl-1.2)                 // panjang tali
      lr.forEach((l,i)=>{                                  // dua lampu ruang
        const j=clamp(i?Math.ceil(P):Math.floor(P),i0,N-1),r=ruang[j]; // ruang yang diterangi lampu ini
        l.position.set(X,(-j*G+RH-.7)*sk,-.5*sk);          // letak lampu
        l.color.set(r.cahaya||'#ffdf9e');                  // warna cahaya ruang itu
        l.intensity=(i&&Math.ceil(P)===Math.floor(P))?0:(r.terang??9)*sk*1.05; // kekuatan lampu
        l.distance=9*sk                                    // jangkauan lampu
      })                                                   // akhir dari: dua lampu ruang
      debu.position.y=-Math.round(P)*G+Math.sin(t*.4)*.1;  // debu ikut ke ruang yang dilihat
      debu.material.opacity=.35+.25*Math.sin(t*1.6);       // debu berkedip halus
      debu.visible=!(permukaan&&P<.5)                      // tidak ada debu di langit
      _v.set(S.ptr.x,S.ptr.y,0);                           // catat posisi kursor
      U.senter.value.set(S.ptr.x*S.L/2+0,cy+S.ptr.y*TINGGI/2) // cahaya senter mengikuti kursor
      for(let i=0;i<N;i++){                                // untuk tiap ruang
        const d=D[i];                                      // isi ruangnya
        if(!d)continue;                                    // lewati kalau belum dibangun
        const j=Math.abs(P-i);                             // jaraknya dari ruang yang dilihat
        d.g.visible=j<.98;                                 // sembunyikan yang terlalu jauh
        if(!d.g.visible)continue;                          // yang tersembunyi tidak perlu digerakkan
        const m=ss(.72,.12,j)*(i===Math.round(S.P)?Math.min(1,S.masuk*1.0+.0):1); // seberapa terlihat ruang ini, 0 sampai 1
        d.l.langkah?.({t,m,f:S.fase[i]||0,p:P-i,dt,loncat,S,tenang}) // jalankan gerakan di ruang itu
      }                                                    // akhir dari: untuk tiap ruang
      if(!teg&&loncat>.02)cam.position.y+=Math.sin(loncat*18)*loncat*.02 // kamera bergetar kecil setelah diklik
    },                                                     // akhir dari: dijalankan tiap bingkai gambar
    bersih(){ buang(sc) }                                  // membuang semua isi dunia dari memori
  }                                                        // akhir dari: yang bisa dipakai mesin utama
}                                                          // akhir dari: membangun dunia satu halaman
