// BERKAS INI: adegan 3D tiap ruang di halaman Proyek
// Adegan untuk halaman Proyek. f = babak: 0 cerita, 1 tugas, 2 hasil
// ↓ alat dasar 3D, rumus gerakan, dan nama font
import {THREE,clamp,lerp,ss,eo,eio,eback,gambarProyek,HURUF,JUDUL} from '../inti.js'
// ↓ alat pembuat benda
import {Cetak,mobil,gerbong,label,teks,logo,chandra,tokoh,laptop,monitor,bingkai,papan,konveyor,mbah,kedip,perisai,ponsel,layar,gelembung,barang,sepeda,motor,hurufGeo,kotakKirim,taruhDiJalur} from '../alat.js'
import {O,Y,C,H,B,G2,K,U,M,loriKosong,rel} from './beranda.js' // warna tema dan pembuat lori
import PETA from '../../aset/indonesia.json' // garis peta Indonesia
// ↓ ke = 0 sebelum tab k dibuka lalu jadi 1, di = 1 hanya saat tab k dibuka
const ke=(f,k,l=.75)=>ss(k-l,k-.1,f), di=(f,k)=>1-ss(.15,.8,Math.abs(f-k))

// pembuka: delapan lori keliling membawa lambang tiap proyek
export const stasiun={                                     // ruang 0: delapan lori keliling, untuk pembuka halaman Proyek
  dind:'#c2ab92',                                          // warna dinding: cokelat muda
  lant:'#80675b',                                          // warna lantai: cokelat
  buat({g,c,n,mat,nyala,R}){                               // membangun isi ruang ini
    const A=2.45,                                          // setengah lebar jalur rel
      Bz=.92,                                              // setengah kedalaman jalur rel
      cz=-1.45,                                            // letak depan belakang jalurnya
      kv=new THREE.CatmullRomCurve3([...Array(40)].map((_,i)=>{ // jalur melingkar dari 40 titik
        const a=i/40*6.2832;                               // arah titik ini
        return new THREE.Vector3(Math.cos(a)*A,0,cz+Math.sin(a)*Bz) // letak titiknya
      }),true)                                             // jalurnya menyambung jadi lingkaran
    for(let i=0;i<64;i++){                                 // 64 bantalan kayu
      const p=kv.getPointAt(i/64),q=kv.getTangentAt(i/64); // letak dan arah bantalan
      // ↓ bantalan kayu: balok cokelat: lebar 0,09, tinggi 0,05, tebal 0,62. Letak: kanan kiri p.x, naik 0,03, depan belakang p.z
      c.kotak(.09,.05,.62,'#6b5142',p.x,.03,p.z,Math.atan2(-q.z,q.x))
    }                                                        // akhir dari: 64 bantalan kayu
    for(const s of[-.2,.2]){                                 // dua batang rel
      c.pipa([...Array(48)].map((_,i)=>{                     // susun titik rel mengikuti jalurnya
        const p=kv.getPointAt(i/48),q=kv.getTangentAt(i/48); // letak dan arah titik ini
        return [p.x-q.z*s,.09,p.z+q.x*s]                     // geser ke kiri atau kanan jalur
      }),.028,'#d5dcdb',110,true,6)                          // tebal dan warna relnya
    }                                                        // akhir dari: dua batang rel
    for(let i=0;i<30;i++){                                   // 30 batu di tengah jalur
      const a=R()*6.28,r=R();                                // arah dan jarak batu
      // ↓ satu batu: batu sesuai pilihan: besar .12+R()*.16. Letak: kanan kiri dihitung, tinggi .12+(1-r)*.7*R(), depan belakang dihitung
      c.batu(.12+R()*.16,['#8d7a66',B,Y,'#a08d76'][i%4],Math.cos(a)*r*1.25,.12+(1-r)*.7*R(),cz+Math.sin(a)*r*.3,R()*6)
    } // akhir dari: 30 batu di tengah jalur
    // rak peta tambang
    const pp=papan(4.6,1.7,900,(x,w,h)=>{         // papan peta tambang di dinding
      x.fillStyle=C;                              // warna isi: krem
      x.beginPath();                              // mulai bentuk baru
      x.roundRect(0,0,w,h,26);                    // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
      x.fill();                                   // isi warnanya
      x.strokeStyle='#d8ccb0';                    // warna garis: cokelat muda
      x.lineWidth=3;                              // tebal garis
      for(let i=1;i<9;i++){                       // 9 garis lipatan
        x.beginPath();                            // mulai garis baru
        x.moveTo(w*i/9,14);                       // mulai garis dari titik ini
        x.lineTo(w*i/9,h-14);                     // tarik garis ke titik ini
        x.stroke()                                // gambar garisnya
      }                                           // akhir dari: 9 garis lipatan
      x.strokeStyle=O;                            // warna garis: merah bata
      x.lineWidth=9;                              // tebal garis
      x.lineCap='round';                          // ujung garis membulat
      x.beginPath();                              // mulai bentuk baru
      x.moveTo(w*.05,h*.3);                       // mulai garis dari titik ini
      for(let i=1;i<9;i++)x.lineTo(w*(.05+i*.112),h*(.3+(i%2?.36:0))); // garis jalur naik turun
      x.stroke();                                 // gambar garisnya
      for(let i=0;i<8;i++){                       // 8 titik nomor
        x.fillStyle=[O,B,Y,H][i%4];               // warna titik bergantian
        x.beginPath();                            // mulai bentuk baru
        x.arc(w*(.05+(i+.5)*.112),h*.48,34,0,7);  // lingkaran titik
        x.fill();                                 // isi warnanya
        x.fillStyle='#fff';                       // warna isi: putih
        x.font=`400 40px ${JUDUL}`;               // tebal, ukuran, dan jenis huruf
        x.textAlign='center';                     // tulisan rata tengah
        x.textBaseline='middle';                  // tulisan di tengah tinggi
        x.fillText(i+1,w*(.05+(i+.5)*.112),h*.49) // tulis nomornya, 1 sampai 8
      }                                           // akhir dari: 8 titik nomor
    });                                           // akhir dari: papan peta tambang di dinding
    pp.lukis(1);                                  // gambar papannya sekali
    pp.position.set(0,3.15,-2.76);                // letak pp: naik 3,15, mundur 2,76
    g.add(pp);                                    // pasang pp ke ruang
    // ↓ bingkai papan: balok bersudut bulat merah bata: lebar 4,8, tinggi 1,9, tebal 0,06. Letak: naik 3,15, mundur 2,81
    c.bulat(4.8,1.9,.06,.03,K,0,3.15,-2.81)
    const L=[...Array(8)].map((_,i)=>{                      // delapan lori, satu untuk tiap proyek
      const q=loriKosong(mat,[O,H,Y,B,'#7f9b82',O,B,Y][i]); // lori dengan warna masing masing
      const e=new THREE.Group();                            // wadah muatan
      e.position.y=.76;                                     // muatan di atas bak
      q.add(e)                                              // pasang muatan ke lori
      // ↓ lori 1 membawa Mbah AI, lori 2 membawa perisai EmployerScan
      if(i===0){const m=mbah(mat,nyala);m.scale.setScalar(.6);e.add(m)} else if(i===1){
        const m=new THREE.Mesh(perisai(.85,.14),new THREE.MeshStandardMaterial({color:B,roughness:.5})); // perisainya
        m.position.y=.62;                                   // letak atas bawah m: 0,62
        e.add(m)                                            // taruh di lori
      } else if(i===2){                                     // lori 3 membawa kain batik
          const m=barang(3,[O,C,H,Y],HURUF,mat);            // kain batik
          m.scale.setScalar(.8);                            // besar m: 0,8 kali ukuran asli
          e.add(m)                                          // taruh di lori
        } else if(i===3){                                   // lori 4 membawa bus TransportPredict
            const m=mobil(Y,C,'bus').jadi(mat);             // busnya
            m.scale.setScalar(.7);                          // besar m: 0,7 kali ukuran asli
            e.add(m)                                        // taruh di lori
          } else if(i===4){                                 // lori 5 membawa koin kredit
              const m=barang(0,[O,C,H,Y],HURUF,mat);        // koinnya
              m.scale.setScalar(.8);                        // besar m: 0,8 kali ukuran asli
              e.add(m)                                      // taruh di lori
            } else if(i===5){                               // lori 6 membawa HP berisi ulasan
                const m=barang(1,[O,C,H,Y],HURUF,mat);      // HP-nya
                m.scale.setScalar(.85);                     // besar m: 0,85 kali ukuran asli
                e.add(m)                                    // taruh di lori
              } else if(i===6){                             // lori 7 membawa bunga
                  const m=barang(2,[O,C,'#5f7d63',Y],HURUF,mat); // bunganya
                  m.scale.setScalar(.85);                   // besar m: 0,85 kali ukuran asli
                  e.add(m)                                  // taruh di lori
                } else {const m=sepeda(mat,O,.78);e.add(m)} // lori 8 membawa sepeda
      q.scale.setScalar(.76);                               // besar q: 0,76 kali ukuran asli
      g.add(q);                                             // pasang q ke ruang
      q.e=e;                                                // simpan muatannya supaya bisa digerakkan
      return q                                              // kembalikan bendanya
    })                                                      // akhir dari: delapan lori, satu untuk tiap proyek
    return {langkah({t,m}){                                 // gerakan di ruang ini, dijalankan tiap bingkai gambar
      L.forEach((q,i)=>{                                    // untuk tiap lori
        taruhDiJalur(q,kv,t*.022+i/8,.07);                  // jalan mengikuti rel, 0,022 = kecepatannya
        q.e.rotation.y=-q.rotation.y+Math.sin(t+i)*.3;      // muatan tetap menghadap depan
        q.e.position.y=.76+Math.abs(Math.sin(t*5+i))*.02;   // muatan bergetar sedikit
        q.scale.setScalar(.76*Math.max(.001,eback(m*1.5-i*.06))) // muncul bergantian
      })                                                    // akhir dari: untuk tiap lori
    }}                                                      // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                         // akhir dari: membangun isi ruang ini
}                                                           // akhir dari: ruang 0

// 1. Mbah AI
export const mbahAI={             // ruang 1: Mbah AI
  dind:'#cfae82',                 // warna dinding: cokelat muda
  lant:'#96694f',                 // warna lantai: cokelat
  buat({g,c,n,mat,nyala,R,t:tr}){ // membangun isi ruang ini
    // rak buku penuh
    for(let b=0;b<3;b++){ // tiga papan rak buku
      const y=1.75+b*.8;  // tinggi papan
      // ↓ papan rak: balok merah bata: lebar 3,5, tinggi 0,07, tebal 0,42. Letak: kiri 1,15, tinggi y, mundur 2,6
      c.kotak(3.5,.07,.42,K,-1.15,y,-2.6);
      let u=-2.85;                        // mulai menaruh buku dari kiri
      while(u<.55){                       // sampai papan penuh
        const w=.07+R()*.08,h=.42+R()*.2; // tebal dan tinggi buku, acak
        // ↓ satu buku: balok sesuai pilihan: lebar w, tinggi h, tebal 0,3. Letak: kanan kiri u+w/2, tinggi y+.035+h/2, mundur 2,58
        c.kotak(w,h,.3,[C,B,O,'#ffffff',H,Y,'#7f9b82'][Math.floor(R()*7)],u+w/2,y+.035+h/2,-2.58,0,0,R()>.94?.14:0);
        u+=w+.012 // geser ke buku berikutnya
      }           // akhir dari: sampai papan penuh
    }             // akhir dari: tiga papan rak buku
    // ↓ dua tiang rak: balok merah bata: lebar 0,08, tinggi 2,7, tebal 0,42. Letak: kanan kiri x, naik 2,75, mundur 2,6
    for(const x of[-2.9,.6])c.kotak(.08,2.7,.42,K,x,2.75,-2.6)
    const fo=bingkai(mat,'mbah-simbah',1.05,1.05,Y); // pigura berisi gambar Simbah. Gambarnya public/gambar/mbah-simbah.webp
    fo.position.set(1.75,3.35,-2.72);                // letak fo: kanan 1,75, naik 3,35, mundur 2,72
    g.add(fo)                                        // pasang fo ke ruang
    // panggung dan Mbah
    // ↓ panggung Mbah: balok bersudut bulat merah bata: lebar 1,9, tinggi 0,22, tebal 1,5. Letak: kanan 1,95, naik 0,11, mundur 1,25
    c.bulat(1.9,.22,1.5,.05,K,1.95,.11,-1.25);
    const mb=mbah(mat,nyala);        // robot Mbah AI
    mb.position.set(1.95,.22,-1.25); // letak mb: kanan 1,95, naik 0,22, mundur 1,25
    mb.scale.setScalar(1.12);        // besar mb: 1,12 kali ukuran asli
    g.add(mb)                        // pasang mb ke ruang
    // cangkir teh
    // ↓ meja kecil: tabung merah bata: jari jari 0,32, panjang 0,05. Letak: kanan 0,72, naik 0,62, mundur 0,85
    c.sil(.32,.05,K,.72,.62,-.85,0,0,.32,20)
      // ↓ kaki meja: tabung merah bata: jari jari 0,05, panjang 0,6. Letak: kanan 0,72, naik 0,31, mundur 0,85
      .sil(.05,.6,K,.72,.31,-.85,0,0,.05,8)
      // ↓ alas meja: tabung merah bata: jari jari 0,24, panjang 0,04. Letak: kanan 0,72, naik 0,02, mundur 0,85
      .sil(.24,.04,K,.72,.02,-.85,0,0,.24,16)
      // ↓ cangkir teh: tabung krem: jari jari 0,13, panjang 0,16. Letak: kanan 0,72, naik 0,73, mundur 0,85
      .sil(.13,.16,C,.72,.73,-.85,0,0,.1,18)
      // ↓ gagang cangkir: cincin krem: jari jari 0,07, tebal 0,018. Letak: kanan 0,88, naik 0,73, mundur 0,85
      .cincin(.07,.018,C,.88,.73,-.85);
    const ua=[0,1,2].map(i=>{            // tiga kepulan uap teh
      const m=new Cetak()                // penampung potongan uap
        .bola(.05,'#ffffff',0,0,0,1.5,8) // satu kepulan: bola putih: jari jari 0,05
        .jadi(new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.4}),false); // uapnya tembus pandang
      g.add(m);                          // pasang m ke ruang
      return m                           // kembalikan bendanya
    })                                   // akhir dari: tiga kepulan uap teh
    // pengunjung UMKM bertanya
    // ↓ dua pemilik usaha yang bertanya
    const p1=tokoh(mat,{baju:'#7f9b82',celana:'#5a4a52',jilbab:M}), p2=tokoh(mat,{baju:Y,rompi:O});
    p1.position.set(-.75,0,-.85);                // letak p1: kiri 0,75, mundur 0,85
    p1.rotation.y=.9;                            // putar ke samping: p1
    p2.position.set(-1.75,0,-1.1);               // letak p2: kiri 1,75, mundur 1,1
    p2.rotation.y=.8;                            // putar ke samping: p2
    g.add(p1,p2)                                 // pasang p1, p2 ke ruang
    const g1=gelembung(mat,.86,.66,'#ffffff',1); // gelembung chat pertama
    const q1=teks('?',.5,.56,O);                 // tanda tanya
    q1.position.z=.066;                          // letak depan belakang q1: 0,066
    g1.add(q1);                                  // pasang q1 ke g1
    g.add(g1)                                    // pasang g1 ke ruang
    const g2=gelembung(mat,1.5,.8,C,1);          // gelembung chat kedua
    const q2=papan(1.36,.66,380,(x,w,h,k)=>{     // gambar tulisan yang sedang diketik
      x.fillStyle=H;                             // warna isi: biru kehijauan tua
      for(let i=0;i<3;i++){                      // tiga baris tulisan
        const p=clamp(k*3-i);                    // kemajuan ketikan baris ini
        x.beginPath();                           // mulai bentuk baru
        x.roundRect(20,24+i*46,(w-40)*p*[1,.86,.6][i],22,11); // garis yang makin panjang
        x.fill()                                 // isi warnanya
      }                                          // akhir dari: tiga baris tulisan
      x.fillStyle=O;                             // warna isi: merah bata
      if(k>.98){x.beginPath();x.arc(w-44,h-34,16,0,7);x.fill()} // titik di akhir kalau sudah selesai
    });                                          // akhir dari: gambar tulisan yang sedang diketik
    q2.position.z=.066;                          // letak depan belakang q2: 0,066
    g2.add(q2);                                  // pasang q2 ke g2
    g.add(g2)                                    // pasang g2 ke ruang
    // babak tugas: buku jadi potongan pengetahuan
    konveyor(c,-2.95,.35,.5,-1.75,.5);  // ban berjalan untuk buku
    const bk=[...Array(9)].map((_,i)=>{ // sembilan buku yang diolah
      const q=new THREE.Group(),        // wadahnya
        // ↓ bentuk buku utuh
        b=new Cetak().bulat(.3,.4,.12,.02,[O,B,Y,H][i%4],0,.2,0).kotak(.28,.36,.1,'#fff',.02,.2,0).jadi(mat),
        k=new Cetak() // bentuk kartu pengetahuan
          // ↓ kartu: balok bersudut bulat putih: lebar 0,32, tinggi 0,24, tebal 0,05. Letak: naik 0,14
          .bulat(.32,.24,.05,.02,'#ffffff',0,.14,0)
          // ↓ baris tulisan di kartu: balok biru kehijauan: lebar 0,22, tinggi 0,03, tebal 0,052. Letak: naik 0,19, maju 0,002
          .kotak(.22,.03,.052,B,0,.19,.002)
          // ↓ baris tulisan di kartu: balok hijau: lebar 0,16, tinggi 0,03, tebal 0,052. Letak: kiri 0,03, naik 0,13, maju 0,002
          .kotak(.16,.03,.052,G2,-.03,.13,.002)
          .jadi(mat);                    // gabungkan semua potongan jadi satu benda
      q.add(b,k);                        // pasang kedua bentuknya
      g.add(q);                          // pasang q ke ruang
      q.b=b;                             // simpan bentuk buku
      q.k=k;                             // simpan bentuk kartu
      return q                           // kembalikan bendanya
    })                                   // akhir dari: sembilan buku yang diolah
    const a3=hurufGeo('396',.95,.2,.02); // angka 396 = jumlah potongan pengetahuan. Ganti kalau jumlahnya berubah
    const nk=new THREE.Mesh(a3,new THREE.MeshStandardMaterial({color:C,roughness:.6})); // bahan angkanya
    nk.castShadow=true;                  // nk punya bayangan
    g.add(nk)                            // pasang nk ke ruang
    // menara empat tingkat keyakinan
    const mn=new THREE.Group();   // menara empat tingkat keyakinan jawaban
    mn.position.set(-2.6,0,-.62); // letak mn: kiri 2,6, mundur 0,62
    g.add(mn);                    // pasang mn ke ruang
    mn.add(new Cetak()            // badan menara
      // ↓ badan: balok bersudut bulat biru kehijauan tua: lebar 0,42, tinggi 1,62, tebal 0,34. Letak: naik 1,05
      .bulat(.42,1.62,.34,.08,H,0,1.05,0)
      .sil(.05,.3,H,0,.14,0) // tiang: tabung biru kehijauan tua: jari jari 0,05, panjang 0,3. Letak: naik 0,14
      // ↓ alas: balok bersudut bulat biru kehijauan tua: lebar 0,5, tinggi 0,06, tebal 0,4. Letak: naik 0,03
      .bulat(.5,.06,.4,.02,H,0,.03,0)
      .jadi(mat));              // gabungkan semua potongan jadi satu benda
    const lt=[0,1,2,3].map(i=>{ // empat lampu menara
      // ↓ warna lampu dari hijau sampai merah
      const m=new THREE.Mesh(new THREE.CircleGeometry(.135,22),new THREE.MeshBasicMaterial({color:['#8fbf9a',Y,'#d99a6c',O][i]}));
      m.position.set(0,1.62-i*.37,.18); // letak m: tinggi 1.62-i*.37, maju 0,18
      mn.add(m);                        // pasang m ke mn
      return m                          // kembalikan bendanya
    })                                  // akhir dari: empat lampu menara
    // babak hasil: catatan dan layar aslinya
    const cat=new THREE.Group();                        // gulungan catatan dari Simbah
    const kt=papan(1.35,1.8,460,(x,w,h,k)=>{            // gambar kertas catatannya
      x.fillStyle='#fffaf0';                            // warna isi: putih
      x.beginPath();                                    // mulai bentuk baru
      x.roundRect(0,0,w,h*Math.max(.12,k),14);          // kertas terbuka sesuai kemajuannya
      x.fill();                                         // isi warnanya
      x.save();                                         // simpan keadaan kuas
      x.clip();                                         // isi tidak boleh keluar dari kertas
      x.fillStyle=O;                                    // warna isi: merah bata
      x.font=`400 42px ${JUDUL}`;                       // tebal, ukuran, dan jenis huruf
      x.textAlign='center';                             // tulisan rata tengah
      x.fillText(tr({id:'Catatan',en:'Notes'}),w/2,74); // judul catatan dalam dua bahasa
      x.font=`700 34px ${HURUF}`;                       // tebal, ukuran, dan jenis huruf
      x.fillText(tr({id:'dari Simbah',en:'from Simbah'}),w/2,116); // baris kedua judul
      x.fillStyle='#cbbf9f';                            // warna isi: cokelat muda
      for(let i=0;i<3;i++){                             // tiga poin
        x.fillStyle=Y;                                  // warna isi: cokelat muda
        x.beginPath();                                  // mulai bentuk baru
        x.arc(56,192+i*104,19,0,7);                     // bulatan nomor
        x.fill();                                       // isi warnanya
        x.fillStyle='#fff';                             // warna isi: putih
        x.font=`400 26px ${JUDUL}`;                     // tebal, ukuran, dan jenis huruf
        x.fillText(i+1,56,201+i*104);                   // tulis nomornya
        x.fillStyle='#8fa3a0';                          // warna isi: abu abu
        x.fillRect(94,176+i*104,w-140,12);              // garis tulisan
        x.fillRect(94,200+i*104,w-200,12)               // garis tulisan
      }                                                 // akhir dari: tiga poin
      x.fillStyle=H;                                    // warna isi: biru kehijauan tua
      x.fillRect(60,h-92,w-120,10);                     // garis tulisan paling bawah
      x.fillRect(110,h-70,w-220,10);                    // garis tulisan paling bawah
      x.restore()                                       // kembalikan keadaan kuas
    });                                                 // akhir dari: gambar kertas catatannya
    cat.add(kt);                                        // pasang kertas ke gulungan
    cat.add(new Cetak()                                 // batang gulungan
      // ↓ batang kayu: tabung merah bata: jari jari 0,07, panjang 1,5. Letak: naik 0,92
      .sil(.07,1.5,K,0,.92,0,0,Math.PI/2,.07,12)
      .bola(.1,Y,-.78,.92,0) // ujung batang: bola cokelat muda: jari jari 0,1. Letak: kiri 0,78, naik 0,92
      .bola(.1,Y,.78,.92,0) // ujung batang: bola cokelat muda: jari jari 0,1. Letak: kanan 0,78, naik 0,92
      .jadi(mat));                                           // gabungkan semua potongan jadi satu benda
    g.add(cat)                                               // pasang cat ke ruang
    const mo=monitor(mat,'mbah-landing',2.3,1.28,H);         // monitor berisi gambar web Mbah AI
    g.add(mo)                                                // pasang mo ke ruang
    return {langkah({t,m,f}){                                // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a1=ke(f,1),a2=ke(f,2);                           // a1 = tab Tugas saya, a2 = tab Hasil
      mb.position.y=.22+Math.abs(Math.sin(t*2.4))*.035;      // Mbah melompat kecil
      mb.rotation.y=-.42+Math.sin(t*1.1)*.14;                // Mbah menoleh
      mb.tangan[0].rotation.x=-1.0-Math.sin(t*2)*.35;        // tangan kanan Mbah menjelaskan
      mb.tangan[1].rotation.z=.35+a2*1.6+Math.sin(t*3)*.12;  // tangan kiri Mbah melambai saat tab Hasil
      kedip(mb.mata,t);                                      // Mbah berkedip
      ua.forEach((q,i)=>{                                    // untuk tiap uap teh
        const u=(t*.4+i/3)%1;                                // kemajuan uapnya
        q.position.set(.72+Math.sin(u*5+i)*.05,.86+u*.5,-.85); // naik sambil bergoyang
        q.scale.setScalar(.5+u);                             // makin besar
        q.material.opacity=.4*(1-u)                          // makin pudar
      })                                                     // akhir dari: untuk tiap uap teh
      const k0=(1-a1);                                       // pengunjung terlihat hanya di tab Cerita
      [p1,p2].forEach((p,i)=>{                               // untuk tiap pengunjung
        p.position.x=lerp([-.75,-1.75][i],-5,ss(0,1,a1)*1.0); // berjalan keluar ke kiri
        p.visible=p.position.x>-2.9;                         // sembunyi setelah keluar
        p.position.y=Math.abs(Math.sin(t*(a1>.05&&a1<.95?9:2)+i))*.03; // langkah kaki
        p.tangan[1].rotation.x=-.4+Math.sin(t*2.2+i)*.25     // tangan bergerak saat bicara
      })                                                     // akhir dari: untuk tiap pengunjung
      g1.position.set(-.55,2.25+Math.sin(t*1.8)*.04,-.6);    // letak gelembung pertama
      g1.scale.setScalar(Math.max(.001,eback(m*1.4-.5)*k0)); // muncul lalu hilang
      const sk=(t*.35)%1.6;                                  // waktu mengetik
      q2.lukis(Math.round(clamp(sk)*24)/24);                 // gambar ulang ketikannya
      g2.position.set(.85-a1*0,2.62+Math.sin(t*1.5+1)*.04,-.55); // letak gelembung kedua
      g2.scale.setScalar(Math.max(.001,eback(m*1.4-.7)*(1-a2))) // muncul lalu hilang di tab Hasil
      bk.forEach((q,i)=>{                                    // untuk tiap buku
        const u=(t*.09+i/9)%1;                               // kemajuan buku di ban
        const nk2=u<.4;                                      // benar kalau baru turun dari rak
        const x=u<.12?-2.1+i%3*.5:lerp(-2.7,.3,(u-.12)/.88); // letak kanan kiri
        const y=u<.12?lerp(2.4,.57,eio(u/.12)):.57;          // letak tinggi
        q.position.set(x,y,u<.12?lerp(-2.3,-1.75,u/.12):-1.75); // pindahkan bukunya
        q.b.visible=x<-1.1;                                  // masih berupa buku di sebelah kiri
        q.k.visible=!q.b.visible;                            // jadi kartu di sebelah kanan
        q.rotation.y=u<.12?u*20:0;                           // berputar saat turun
        q.scale.setScalar((.25+.75*a1)*(u>.95?(1-u)/.05:1)*m+.001); // muncul dan hilang di ujung ban
        q.visible=a1>.02||i%3===0                            // di tab Cerita hanya sebagian yang terlihat
      })                                                     // akhir dari: untuk tiap buku
      nk.position.set(-1.35,lerp(5.2,2.62,eback(a1*(1-a2))),-1.55); // angka 396 turun dari atas
      nk.rotation.y=Math.sin(t*.9)*.18;                      // angka bergoyang
      nk.visible=a1>.02&&a2<.98                              // angka hanya terlihat di tab Tugas saya
      const tk=Math.floor(t*.8)%4;                           // lampu yang sedang menyala
      lt.forEach((q,i)=>{                                    // untuk tiap lampu
        const on=i===tk;                                     // benar kalau giliran lampu ini
        // ↓ terang kalau menyala, gelap kalau tidak
        q.material.color.set(on?['#a6dbb2','#ffdf9c','#f0b083','#e08a70'][i]:'#4d666c')
      });                                               // akhir dari: untuk tiap lampu
      mn.scale.setScalar(Math.max(.001,eback(a1*1.1))); // menara muncul saat tab Tugas saya
      mo.position.set(-1.35,lerp(-2.2,1.55,eback(a2)),-1.15); // monitor naik dari bawah saat tab Hasil
      mo.rotation.y=.12+Math.sin(t*.6)*.04;             // monitor bergoyang sedikit
      mo.visible=a2>.02;                                // monitor hanya terlihat di tab Hasil
      cat.position.set(.55,lerp(5.6,2.75,eo(a2)),-.75); // catatan turun dari atas
      cat.rotation.y=-.1+Math.sin(t*.8)*.06;            // catatan bergoyang
      cat.scale.setScalar(.95);                         // besar cat: 0,95 kali ukuran asli
      cat.visible=a2>.02;                               // catatan hanya terlihat di tab Hasil
      kt.lukis(Math.round(ss(.35,1,a2)*30)/30)          // kertas catatan terbuka
    }}                                                  // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                     // akhir dari: membangun isi ruang ini
}                                                       // akhir dari: ruang 1

// 2. EmployerScan
export const scan={               // ruang 2: EmployerScan
  dind:'#6f8f92',                 // warna dinding: biru kehijauan
  lant:'#4b6a70',                 // warna lantai: biru kehijauan
  kayu:'#48646a',                 // warna tiang kayu: biru kehijauan
  cahaya:'#f3e7c4',               // warna cahaya lampu: krem
  buat({g,c,n,mat,nyala,R,t:tr}){ // membangun isi ruang ini
    // peta Indonesia dari data geografis, dipasang di dinding
    const s=5.35/45.8,xx=x=>(x-118.1)*s,yy=y=>(y+2.6)*s; // ukuran peta dan pengubah garis bujur lintang jadi letak
    const sh=PETA.p.map(p=>{                             // untuk tiap pulau
      const q=new THREE.Shape();                         // bentuk pulau
      // ↓ sambungkan semua titik pantainya
      for(let i=0;i<p.length;i+=2)i?q.lineTo(xx(p[i]),yy(p[i+1])):q.moveTo(xx(p[i]),yy(p[i+1]));
      return q               // kembalikan bentuknya
    });                      // akhir dari: untuk tiap pulau
    const pg=new THREE.ExtrudeGeometry(sh,{depth:.07,bevelEnabled:false}); // jadikan pulau setebal 0,07
    pg.deleteAttribute('uv') // buang data yang tidak dipakai
    // ↓ papan peta: balok bersudut bulat biru kehijauan tua: lebar 5,75, tinggi 2,35, tebal 0,1. Letak: naik 3,12, mundur 2,72
    c.bulat(5.75,2.35,.1,.06,H,0,3.12,-2.72);
    const pm=new THREE.Mesh(pg,new THREE.MeshStandardMaterial({color:'#9fbdb2',roughness:.8})); // bahan pulau
    pm.position.set(0,3.12,-2.66);             // letak pm: naik 3,12, mundur 2,66
    pm.castShadow=pm.receiveShadow=true;       // peta punya bayangan
    g.add(pm)                                  // pasang pm ke ruang
    const pw=['#a8cbb0',Y,'#d99a6c',O],        // empat warna tingkat risiko
      bt=PETA.c.map(([a,b],i)=>{               // satu batang di tiap kota
        const k=[0,2,1,3,1,0,2,1,3,0,2][i%11], // tingkat risiko untuk contoh
          // ↓ batang dan kepalanya: 2 potongan: tabung sesuai pilihan, bola sesuai pilihan, lalu digabung jadi satu benda
          m=new Cetak().sil(.055,1,pw[k],0,.5,0,0,0,.055,10).bola(.075,pw[k],0,1,0,.001+1,10).jadi(mat);
        m.geometry.translate(0,0,0);           // tanpa geseran tambahan
        m.rotation.x=Math.PI/2;                // miring ke depan atau belakang: m
        m.position.set(xx(a),3.12+yy(b),-2.6); // letak kota di peta
        g.add(m);                              // pasang m ke ruang
        return {m,h:.12+k*.13+R()*.1,i}        // simpan batang dan tingginya
      })                                       // akhir dari: satu batang di tiap kota
    // badan usaha di ban berjalan
    konveyor(c,-3.0,3.0,.5,-1.05,.8,H); // ban berjalan
    const gd=[...Array(9)].map((_,i)=>{ // sembilan gedung perusahaan
      // ↓ wadah gedung, warna, dan tingginya
      const q=new THREE.Group(),k=new Cetak(),w=[C,'#d8c8a4','#c5d2ca'][i%3],h=[.75,.55,.95][i%3];
      // ↓ badan dan atap gedung: 2 potongan: balok bersudut bulat sesuai pilihan, balok merah bata
      k.bulat(.5,h,.46,.03,w,0,h/2,0).kotak(.56,.05,.52,K,0,h,0);
      // ↓ jendela gedung
      for(let a=0;a<Math.floor(h/.22)-0;a++)for(let b=-1;b<2;b++)k.kotak(.09,.1,.02,'#48707a',b*.14,.16+a*.22,.235);
      q.add(k.jadi(mat));         // gabungkan lalu pasang
      const bh=i%4===1;           // benar kalau perusahaan ini bermasalah
      const bd=new THREE.Group(); // wadah tanda di atas gedung
      bd.add(new Cetak()          // tanda bulat
        // ↓ merah kalau bermasalah, hijau kalau aman: tabung sesuai pilihan yang dibentuk khusus
        .tambah(new THREE.CylinderGeometry(.2,.2,.06,22),bh?O:'#7fae8c',0,0,0,Math.PI/2)
        .jadi(mat));                    // gabungkan semua potongan jadi satu benda
      const l=label('',{                // gambar tanda seru atau centang
        w:.28,                          // lebar
        h:.28,                          // tinggi
        px:110,                         // ketajaman gambar
        gambar:(x,W)=>{                 // cara menggambarnya
          x.strokeStyle='#fff';         // warna garis: putih
          x.lineWidth=15;               // tebal garis
          x.lineCap=x.lineJoin='round'; // ujung garis membulat
          x.beginPath();                // mulai bentuk baru
          if(bh){                       // kalau bermasalah gambar tanda seru
            x.moveTo(W*.5,W*.2);        // garis panjang tanda seru
            x.lineTo(W*.5,W*.56);       // sampai sini
            x.moveTo(W*.5,W*.79);       // titik tanda seru
            x.lineTo(W*.5,W*.8)         // sampai sini
          }else{                        // kalau aman gambar centang
              x.moveTo(W*.24,W*.52);    // awal centang
              x.lineTo(W*.44,W*.71);    // bawah centang
              x.lineTo(W*.77,W*.31)     // ujung centang
          }                             // akhir dari: kalau aman gambar centang
          x.stroke()                    // gambar garisnya
        }                               // akhir dari: cara menggambarnya
      });                               // akhir dari: gambar tanda seru atau centang
      l.position.z=.035;                // letak depan belakang l: 0,035
      bd.add(l);                        // pasang l ke bd
      bd.position.set(0,h+.3,.05);      // letak bd: tinggi h+.3, maju 0,05
      q.add(bd);                        // pasang bd ke q
      q.bd=bd;                          // simpan tandanya supaya bisa digerakkan
      g.add(q);                         // pasang q ke ruang
      return q                          // kembalikan bendanya
    })                                  // akhir dari: sembilan gedung perusahaan
    // gapura pemindai
    // ↓ tiang gapura pemindai: balok bersudut bulat merah bata: lebar 0,18, tinggi 1,85, tebal 1,15. Letak: kiri 0,62, naik 1, mundur 1,05
    c.bulat(.18,1.85,1.15,.05,O,-.62,1.0,-1.05)
      // ↓ tiang gapura pemindai: balok bersudut bulat merah bata: lebar 0,18, tinggi 1,85, tebal 1,15. Letak: kanan 0,62, naik 1, mundur 1,05
      .bulat(.18,1.85,1.15,.05,O,.62,1.0,-1.05)
      // ↓ atap gapura: balok bersudut bulat merah bata: lebar 1,5, tinggi 0,3, tebal 1,2. Letak: naik 2, mundur 1,05
      .bulat(1.5,.3,1.2,.06,O,0,2.0,-1.05);
    // ↓ tirai cahaya pemindai yang tembus pandang
    const sn=new THREE.Mesh(new THREE.PlaneGeometry(1.06,1.35),new THREE.MeshBasicMaterial({color:'#d8f0dc',transparent:true,opacity:.28,side:2,depthWrite:false}));
    sn.position.set(0,1.2,-1.05); // letak sn: naik 1,2, mundur 1,05
    g.add(sn);                    // pasang sn ke ruang
    // ↓ garis pemindai yang menyala: balok putih: lebar 1,06, tinggi 0,035, tebal 0,02, lalu digabung jadi satu benda
    const gr=new Cetak().kotak(1.06,.035,.02,'#eafff0').jadi(nyala,false);
    g.add(gr) // pasang gr ke ruang
    // kaca pembesar
    const kp=new THREE.Group(); // wadah benda
    // ↓ kaca pembesar: cincin dan gagangnya
    kp.add(new Cetak().cincin(.42,.07,Y,0,0,0).sil(.07,.7,K,.5,-.5,0,0,Math.PI/4,.07,12).jadi(mat));
    // ↓ kacanya yang tembus pandang
    const kc=new THREE.Mesh(new THREE.CircleGeometry(.4,30),new THREE.MeshBasicMaterial({color:'#eef7f0',transparent:true,opacity:.28}));
    kp.add(kc); // pasang kc ke kp
    g.add(kp)   // pasang kp ke ruang
    // meteran skor
    const me=new THREE.Group();                  // wadah meteran skor
    const pn=papan(2.5,1.76,600,(x,w,h,v)=>{     // gambar meterannya
      x.lineCap='butt';                          // ujung garis rata
      const cx=w/2,cy=h*.655,r=w*.37;            // titik tengah dan jari jari meteran
      ['#a8cbb0',Y,'#d99a6c',O].forEach((q,i)=>{ // empat bagian warna
        x.strokeStyle=q;                         // warna bagian ini
        x.lineWidth=58;                          // tebal garis
        x.beginPath();                           // mulai bentuk baru
        x.arc(cx,cy,r,Math.PI*(1+i/4)+.02,Math.PI*(1+(i+1)/4)-.02); // lengkung bagian ini
        x.stroke()                               // gambar garisnya
      });                                        // akhir dari: empat bagian warna
      x.fillStyle=H;                             // warna isi: biru kehijauan tua
      x.font=`400 96px ${JUDUL}`;                // tebal, ukuran, dan jenis huruf
      x.textAlign='center';                      // tulisan rata tengah
      x.fillText(v,cx,h*.93)                     // tulis angka skornya
    });                                          // akhir dari: gambar meterannya
    // ↓ papan meteran: balok bersudut bulat krem: lebar 2,7, tinggi 1,9, tebal 0,16, lalu digabung jadi satu benda
    me.add(new Cetak().bulat(2.7,1.9,.16,.1,C).jadi(mat));
    pn.position.set(0,.02,.085); // letak pn: naik 0,02, maju 0,085
    me.add(pn);                  // pasang pn ke me
    // ↓ jarum meteran: 2 potongan: balok biru kehijauan tua, bola biru kehijauan tua, lalu digabung jadi satu benda
    const jr=new Cetak().kotak(.045,.8,.03,H,0,.4,0).bola(.09,H,0,0,0,1).jadi(mat);
    jr.position.set(0,-.27,.12);              // letak jr: turun 0,27, maju 0,12
    me.add(jr);                               // pasang jr ke me
    g.add(me)                                 // pasang me ke ruang
    const lg=layar('es-logo',.86,.9,{r:.05}); // logo EmployerScan. Gambarnya public/gambar/es-logo.webp
    const lgg=new THREE.Group();              // wadah benda
    // ↓ papan logo: balok bersudut bulat putih: lebar 1,06, tinggi 1,1, tebal 0,1, lalu digabung jadi satu benda
    lgg.add(new Cetak().bulat(1.06,1.1,.1,.1,'#ffffff').jadi(mat));
    lg.position.z=.055;                              // letak depan belakang lg: 0,055
    lgg.add(lg);                                     // pasang lg ke lgg
    g.add(lgg)                                       // pasang lgg ke ruang
    const o=chandra(mat);                            // orang bernama Chandra
    o.scale.setScalar(1.0);                          // besar o: 1 kali ukuran asli
    g.add(o)                                         // pasang o ke ruang
    return {langkah({t,m,f}){                        // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a1=ke(f,1),a2=ke(f,2);                   // a1 = tab Tugas saya, a2 = tab Hasil
      gd.forEach((q,i)=>{                            // untuk tiap gedung
        const u=(t*.06+i/9)%1,x=lerp(-3.2,3.2,u);    // kemajuan di ban dan letaknya
        q.position.set(x,.57,-1.05);                 // pindahkan gedungnya
        const s=ss(0,.05,u)*ss(1,.95,u)*m;           // muncul dan hilang di ujung ban
        q.scale.setScalar(s+.001);                   // besar q, berubah mengikuti gerakan
        const v=eback((x-.05)/.5);                   // tanda muncul setelah lewat gapura
        q.bd.scale.setScalar(Math.max(.001,v));      // besar tandanya
        q.bd.rotation.y=Math.sin(t*2+i)*.2           // tanda bergoyang
      });                                            // akhir dari: untuk tiap gedung
      gr.position.set(0,1.2+Math.sin(t*3)*.6,-1.04); // garis pemindai naik turun
      sn.material.opacity=.2+.12*Math.sin(t*3)       // terang tirai cahaya
      // ↓ kaca pembesar pindah dari ban ke peta
      kp.position.set(-1.7+Math.sin(t*.9)*.7*(1-a1)+a1*lerp(0,3.4,(Math.sin(t*.5)+1)/2),lerp(1.5,3.2,a1)+Math.cos(t*1.2)*.12,lerp(-.35,-2.2+.6,a1));
      kp.rotation.z=Math.sin(t)*.1;                         // miring ke kiri atau kanan: kp
      kp.scale.setScalar(Math.max(.001,m*(1-a2)))           // hilang di tab Hasil
      bt.forEach((b,i)=>{                                   // untuk tiap batang di peta
        const e=eback(a1*1.6-i*.016);                       // tumbuh bergantian
        b.m.scale.set(1,Math.max(.02,b.h*(e)+.03*Math.sin(t*2+i)*a1+.03),1) // tinggi batangnya
      });                                                   // akhir dari: untuk tiap batang di peta
      pm.material.color.setRGB(.36+.02*a1,.52+.03*a1,.46+.03*a1) // warna peta sedikit lebih terang
      const v=a2*91.4*(1+.0*Math.sin(t)),va=clamp(v/100+(a2>.98?Math.sin(t*2)*.006:0)); // skor sampai 91,4 dan letak jarumnya
      me.position.set(-.75,lerp(-2.2,1.55,eback(a2)),-.45); // meteran naik dari bawah
      me.visible=a2>.02;                                    // hanya terlihat di tab Hasil
      jr.rotation.z=Math.PI*(.5-va);                        // putar jarum sesuai skor
      pn.lukis((a2*.914).toFixed(2).replace('.',tr({id:',',en:'.'}))); // angka 0,91 dengan koma atau titik sesuai bahasa
      lgg.position.set(1.75,lerp(-1.6,1.5,eback(a2*1.1-.1)),-.5); // logo naik dari bawah
      lgg.rotation.y=Math.sin(t*.9)*.3;                     // logo bergoyang
      lgg.visible=a2>.02                                    // hanya terlihat di tab Hasil
      o.position.set(lerp(2.35,2.62,a2),.02,-.3);           // letak orang
      o.rotation.y=-.6;                                     // menghadap ke tengah
      o.tangan[0].rotation.x=-1.2+Math.sin(t*3)*.15;        // tangan menunjuk
      o.visible=m>.02                                       // kapan o terlihat
    }}                                                      // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                         // akhir dari: membangun isi ruang ini
}                                                           // akhir dari: ruang 2

// 3. Batik Tjah Ayoe
const kawung=(x,w,h,k,dasar,garis,titik)=>{        // menggambar motif kawung: k = seberapa banyak yang sudah tergambar
  x.fillStyle=dasar;                               // warna isi
  x.fillRect(0,0,w,h);                             // kotak berwarna: kiri, atas, lebar, tinggi
  const s=w/4,N=Math.ceil(h/s)+1,tot=5*N;          // ukuran satu motif dan jumlahnya
  let n=0;                                         // hitungan motif
  for(let b=0;b<N;b++)for(let a=0;a<5;a++){        // untuk tiap motif
    const p=clamp(k*tot-n);                        // kemajuan motif ini
    n++;                                           // tambah hitungan
    if(p<=0)continue;                              // belum gilirannya
    const X=a*s+(b%2?0:0),Yy=b*s;                  // letak motif
    x.save();                                      // simpan keadaan kuas
    x.translate(X,Yy);                             // pindahkan titik awal
    for(let q=0;q<4;q++){                          // empat kelopak
      const pp=clamp(p*4-q);                       // kemajuan kelopak ini
      if(pp<=0)break;                              // belum gilirannya
      x.save();                                    // simpan keadaan kuas
      x.rotate(Math.PI/4+q*Math.PI/2);             // putar kuasnya
      x.fillStyle=garis;                           // warna kelopak
      x.beginPath();                               // mulai bentuk baru
      x.ellipse(s*.36,0,s*.29*pp,s*.155*pp,0,0,7); // bentuk lonjong: letak tengah dan ukurannya
      x.fill();                                    // isi warnanya
      x.strokeStyle=dasar;                         // warna garis tengah kelopak
      x.lineWidth=s*.035;                          // tebal garis
      x.beginPath();                               // mulai bentuk baru
      x.moveTo(s*.2,0);                            // mulai garis dari titik ini
      x.lineTo(s*(.2+.32*pp),0);                   // tarik garis ke titik ini
      x.stroke();                                  // gambar garisnya
      x.restore()                                  // kembalikan keadaan kuas
    }                                              // akhir dari: empat kelopak
    x.fillStyle=titik;                             // warna titik tengah
    x.beginPath();                                 // mulai bentuk baru
    x.arc(0,0,s*.075*p,0,7);                       // lingkaran: letak tengah dan jari jarinya
    x.fill();                                      // isi warnanya
    x.restore()                                    // kembalikan keadaan kuas
  }                                                // akhir dari: untuk tiap motif
}                                                  // akhir dari: menggambar motif kawung
export const batik={                               // ruang 3: Batik Tjah Ayoe
  dind:'#d6c3b4',                                  // warna dinding: cokelat muda
  lant:'#9a6f62',                                  // warna lantai: merah bata
  kayu:'#85594b',                                  // warna tiang kayu: merah bata
  buat({g,c,n,mat,nyala,R,t:tr}){                  // membangun isi ruang ini
    // gawangan dan kain yang sedang dibatik
    // ↓ tiang gawangan: balok bersudut bulat merah bata: lebar 0,1, tinggi 2,7, tebal 0,1. Letak: kiri 2,85, naik 1,35, mundur 1,55
    c.bulat(.1,2.7,.1,.03,K,-2.85,1.35,-1.55)
      // ↓ tiang gawangan: balok bersudut bulat merah bata: lebar 0,1, tinggi 2,7, tebal 0,1. Letak: kiri 0,75, naik 1,35, mundur 1,55
      .bulat(.1,2.7,.1,.03,K,-.75,1.35,-1.55)
      // ↓ palang tempat kain digantung: balok bersudut bulat merah bata: lebar 2,5, tinggi 0,12, tebal 0,12. Letak: kiri 1,8, naik 2,72, mundur 1,55
      .bulat(2.5,.12,.12,.04,K,-1.8,2.72,-1.55)
      // ↓ kaki gawangan: balok bersudut bulat merah bata: lebar 0,12, tinggi 0,08, tebal 0,8. Letak: kiri 2,85, naik 0,04, mundur 1,55
      .bulat(.12,.08,.8,.03,K,-2.85,.04,-1.55)
      // ↓ kaki gawangan: balok bersudut bulat merah bata: lebar 0,12, tinggi 0,08, tebal 0,8. Letak: kiri 0,75, naik 0,04, mundur 1,55
      .bulat(.12,.08,.8,.03,K,-.75,.04,-1.55)
    // ↓ kain batik yang sedang digambar: warna dasar, garis, titik
    const kn=papan(1.95,2.35,560,(x,w,h,k)=>kawung(x,w,h,k,'#f3e6cf','#9a5a48','#2f4d55'));
    kn.geometry.dispose();                            // buang bentuk lamanya
    const kg=new THREE.PlaneGeometry(1.95,2.35,26,8); // kain dengan banyak titik supaya bisa melambai
    kn.geometry=kg;                                   // pasang bentuk barunya
    // ↓ bahan kain yang terlihat dari dua sisi
    kn.material=new THREE.MeshStandardMaterial({map:kn.material.map,side:2,roughness:.9});
    kn.position.set(-1.8,1.5,-1.5); // letak kn: kiri 1,8, naik 1,5, mundur 1,5
    kn.castShadow=true;             // kn punya bayangan
    g.add(kn);                      // pasang kn ke ruang
    const kp=kg.attributes.position,kx=Float32Array.from(kp.array) // letak semua titik kain dan salinan aslinya
    // canting dan malam
    const cn=new Cetak()                   // canting untuk membatik
      .sil(.035,.62,K,0,.3,0,0,0,.05,10)   // gagang canting: tabung merah bata: jari jari 0,035, panjang 0,62. Letak: naik 0,3
      .sil(.075,.12,Y,0,-.02,0,0,0,.05,12) // wadah malam: tabung cokelat muda: jari jari 0,075, panjang 0,12. Letak: turun 0,02
      // ↓ ujung canting: tabung cokelat muda: jari jari 0,015, panjang 0,14. Letak: kiri 0,06, turun 0,1
      .sil(.015,.14,Y,-.06,-.1,0,0,.7,.012,6)
      .jadi(mat);       // gabungkan semua potongan jadi satu benda
    cn.rotation.z=-.55; // miring ke kiri atau kanan: cn
    g.add(cn);          // pasang cn ke ruang
    // ↓ wajan malam dan kompornya: 2 potongan: tabung biru kehijauan tua, tabung merah bata
    c.sil(.2,.2,H,-.35,.45,-.95,0,0,.24,18).sil(.22,.3,'#a8604e',-.35,.18,-.95,0,0,.18,16);
    // ↓ api kompor: kerucut cokelat muda: jari jari 0,08, tinggi 0,22. Letak: kiri 0,35, naik 0,27, mundur 0,74, lalu digabung jadi satu benda
    const ap=new Cetak().kerucut(.08,.22,'#ffc27a',-.35,.27,-.74,8).jadi(nyala,false);
    g.add(ap) // pasang ap ke ruang
    // manekin berputar
    const mk=new THREE.Group();             // manekin
    const kb=papan(1,1,420,(x,w,h)=>kawung(x,w,h,1,'#7d4b41','#e9d2a4','#f5efdf')); // gambar batik untuk baju
    kb.lukis(1);                            // gambar papannya sekali
    const kt=kb.material.map;               // ambil gambarnya
    kt.wrapS=kt.wrapT=THREE.RepeatWrapping; // gambar boleh diulang
    kt.repeat.set(2,1);                     // ulangi 2 kali ke samping
    // ↓ bentuk baju dari garis pinggirnya yang diputar
    const bj=new THREE.Mesh(new THREE.LatheGeometry([[.0,1.62],[.12,1.62],[.2,1.55],[.36,1.42],[.33,1.15],[.26,.95],[.34,.7],[.4,.45],[.42,.12],[.0,.12]].map(p=>new THREE.Vector2(...p)),30),new THREE.MeshStandardMaterial({map:kt,roughness:.85,side:2}));
    bj.castShadow=true;                   // bj punya bayangan
    mk.add(bj);                           // pasang bj ke mk
    mk.add(new Cetak()                    // bagian lain manekin
      .sil(.09,.14,'#e5cfae',0,1.68,0)    // leher: tabung cokelat muda: jari jari 0,09, panjang 0,14. Letak: naik 1,68
      .bola(.2,'#e5cfae',0,1.9,0,1.15,16) // kepala: bola cokelat muda: jari jari 0,2. Letak: naik 1,9
      .sil(.05,.5,K,0,-.05,0)             // tiang: tabung merah bata: jari jari 0,05, panjang 0,5. Letak: turun 0,05
      .sil(.44,.07,K,0,-.26,0,0,0,.44,24) // alas: tabung merah bata: jari jari 0,44, panjang 0,07. Letak: turun 0,26
      // ↓ selendang: cincin cokelat muda yang dibentuk khusus. Letak: naik 1,42
      .tambah(new THREE.TorusGeometry(.3,.045,8,22,4.4),Y,0,1.42,.0,Math.PI/2-.2,0,0)
      // ↓ lengan: balok bersudut bulat merah bata: lebar 0,16, tinggi 0,7, tebal 0,16. Letak: kiri 0,46, naik 1,12, maju 0,02
      .bulat(.16,.7,.16,.07,'#8a5548',-.46,1.12,.02,0,0,-.18)
      // ↓ lengan: balok bersudut bulat merah bata: lebar 0,16, tinggi 0,7, tebal 0,16. Letak: kanan 0,46, naik 1,12, maju 0,02
      .bulat(.16,.7,.16,.07,'#8a5548',.46,1.12,.02,0,0,.18)
      .jadi(mat));                 // gabungkan semua potongan jadi satu benda
    mk.position.set(2.2,.42,-1.3); // letak mk: kanan 2,2, naik 0,42, mundur 1,3
    mk.scale.setScalar(1.12);      // besar mk: 1,12 kali ukuran asli
    g.add(mk);                     // pasang mk ke ruang
    // ↓ panggung manekin: tabung biru kehijauan tua: jari jari 0,72, panjang 0,12. Letak: kanan 2,2, naik 0,06, mundur 1,3
    c.sil(.72,.12,H,2.2,.06,-1.3,0,0,.72,32)
    // katalog: 33 kain disusun ke lima rak
    const pr=[];                                             // daftar 33 kain
    const jm=[12,12,5,2,2], wn=[[O,C],[B,C],[Y,H],['#7f9b82',C],[U,C]]; // jumlah kain di tiap rak dan warnanya
    jm.forEach((q,a)=>{for(let i=0;i<q;i++)pr.push([a,i])}); // susun daftarnya
    const kt2=pr.map(([a,i],k)=>{                            // untuk tiap kain
      // ↓ satu lipatan kain: 2 potongan: balok bersudut bulat sesuai pilihan, balok sesuai pilihan, lalu digabung jadi satu benda
      const m=new Cetak().bulat(.2,.085,.3,.02,wn[a][0]).kotak(.205,.02,.08,wn[a][1],0,.034,0).jadi(mat);
      g.add(m);                 // pasang m ke ruang
      return {m,a,i,x0:.35+(R()-.5)*1.5,z0:-.55-R()*.7,y0:.05+R()*.22,q:R()*6} // letak awal yang berantakan
    });                         // akhir dari: untuk tiap kain
    const rk=new THREE.Group(); // rak kain
    // ↓ papan bawah dan atas rak: 2 potongan: balok bersudut bulat merah bata, balok bersudut bulat merah bata, lalu digabung jadi satu benda
    rk.add(new Cetak().bulat(1.72,.07,.42,.02,K,0,0,0).bulat(1.72,.07,.42,.02,K,0,1.28,0).jadi(mat));
    for(let a=0;a<6;a++){ // enam sekat
      // ↓ satu sekat: balok bersudut bulat merah bata: lebar 0,05, tinggi 1,3, tebal 0,42, lalu digabung jadi satu benda
      const p=new Cetak().bulat(.05,1.3,.42,.02,K).jadi(mat);
      p.position.set(-.84+a*.336,.64,0); // letak p: kanan kiri -.84+a*.336, naik 0,64
      rk.add(p)                          // pasang p ke rk
    }                                    // akhir dari: enam sekat
    rk.position.set(.35,2.35,-2.45);     // letak rk: kanan 0,35, naik 2,35, mundur 2,45
    g.add(rk)                            // pasang rk ke ruang
    // HP dengan obrolan
    const ly=papan(1.02,2.05,420,(x,w,h,k)=>{          // layar HP berisi obrolan, k = pesan ke berapa
      x.fillStyle='#f7f1e3';                           // warna isi: krem
      x.beginPath();                                   // mulai bentuk baru
      x.roundRect(0,0,w,h,44);                         // layar bersudut bulat
      x.fill();                                        // isi warnanya
      x.fillStyle='#7d4b41';                           // warna isi: merah bata
      x.beginPath();                                   // mulai bentuk baru
      x.roundRect(0,0,w,112,[44,44,0,0]);              // kepala aplikasi
      x.fill();                                        // isi warnanya
      x.fillStyle='#fff';                              // warna isi: putih
      x.font=`400 40px ${JUDUL}`;                      // tebal, ukuran, dan jenis huruf
      x.fillText('Tjah Ayoe',36,72);                   // nama toko
      const T=tr({id:['Kain buat','wisuda ada?'],en:['Something for','graduation?']}); // pesan pembeli dalam dua bahasa
      if(k>0){                                         // pesan pertama dari pembeli
        x.fillStyle='#e6d6bd';                         // warna isi: krem
        x.beginPath();                                 // mulai bentuk baru
        x.roundRect(w-290,146,262,122,26);             // kotak pesannya
        x.fill();                                      // isi warnanya
        x.fillStyle=H;                                 // warna isi: biru kehijauan tua
        x.font=`700 34px ${HURUF}`;                    // tebal, ukuran, dan jenis huruf
        T.forEach((s,i)=>x.fillText(s,w-268,194+i*42)) // tulis kedua barisnya
      }                                                // akhir dari: pesan pertama dari pembeli
      if(k>1){                                         // balasan berupa gambar kain
        x.save();                                      // simpan keadaan kuas
        x.beginPath();                                 // mulai bentuk baru
        x.roundRect(28,300,300,270,26);                // kotak gambarnya
        x.clip();                                      // gambar tidak boleh keluar kotak
        x.translate(28,300);                           // pindah ke kotaknya
        kawung(x,300,270,1,'#2f4d55','#e9d2a4',O);     // gambar motif kawung
        x.restore()                                    // kembalikan keadaan kuas
      }                                                // akhir dari: balasan berupa gambar kain
      if(k>2){                                         // balasan berupa tulisan
        x.fillStyle='#fff';                            // warna isi: putih
        x.beginPath();                                 // mulai bentuk baru
        x.roundRect(28,590,300,104,26);                // kotak pesannya
        x.fill();                                      // isi warnanya
        x.fillStyle=H;                                 // warna isi: biru kehijauan tua
        x.font=`700 32px ${HURUF}`;                    // tebal, ukuran, dan jenis huruf
        x.fillText(tr({id:'Ini cocok, motif',en:'This one fits,'}),50,634); // baris pertama balasan
        x.fillText(tr({id:'kawung',en:'kawung motif'}),50,674) // baris kedua balasan
      }                                                // akhir dari: balasan berupa tulisan
    });                                                // akhir dari: layar HP berisi obrolan, k = pesan ke berapa
    const hp=ponsel(mat,ly,1.12);                      // HP dengan layar obrolan
    hp.scale.setScalar(1.05);                          // besar hp: 1,05 kali ukuran asli
    g.add(hp)                                          // pasang hp ke ruang
    const o=chandra(mat);                              // orang bernama Chandra
    o.scale.setScalar(.95);                            // besar o: 0,95 kali ukuran asli
    g.add(o)                                           // pasang o ke ruang
    return {langkah({t,m,f}){                          // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a1=ke(f,1),a2=ke(f,2);                     // a1 = tab Tugas saya, a2 = tab Hasil
      // ↓ seberapa banyak kain yang sudah dibatik
      const k=Math.min(1,m*.25+((t*.03)%1)*.0+ss(0,1,f)*.45+a2*.3+.04*Math.sin(t*.7));
      kn.lukis?.(Math.round(clamp(k)*80)/80);    // gambar ulang kainnya
      for(let i=0;i<kp.count;i++)kp.setZ(i,Math.sin(kx[i*3]*5+t*1.3)*.035+Math.sin(kx[i*3+1]*2+t)*.02); // kain melambai
      kp.needsUpdate=true                        // perbarui bentuk kainnya
      const tt=clamp(k)*5;                       // kemajuan canting
      cn.position.set(-2.55+((t*.25)%1)*1.5,2.6-clamp(k)*2.0+Math.sin(t*6)*.05,-1.28); // canting bergerak di atas kain
      ap.scale.setScalar(.85+.2*Math.sin(t*11)); // api bergoyang
      mk.rotation.y=t*(.25+a2*.6);               // manekin berputar
      mk.position.x=2.2                          // letak kanan kiri mk: 2,2
      kt2.forEach((q,i)=>{                       // untuk tiap lipatan kain
        const e=eio(clamp(a1*1.7-i*.02)),X=.35-.84+.168+q.a*.336,Yq=2.35+.08+q.i*.098; // kemajuan dan letak tujuannya di rak
        // ↓ melompat dari lantai ke rak
        q.m.position.set(lerp(q.x0,X,e),lerp(q.y0,Yq,e)+Math.sin(e*Math.PI)*.5,lerp(q.z0,-2.42,e));
        q.m.rotation.y=lerp(q.q,0,e);                      // diluruskan
        q.m.scale.setScalar(m*1+.001)                      // muncul bersama ruangnya
      })                                                   // akhir dari: untuk tiap lipatan kain
      hp.position.set(.42,lerp(-2.4,1.42,eback(a2)),-.62); // HP naik dari bawah
      hp.rotation.y=-.12+Math.sin(t*.8)*.1;                // HP bergoyang
      hp.visible=a2>.02;                                   // hanya terlihat di tab Hasil
      ly.lukis(a2>.6?Math.min(3,Math.floor(((t*.7)%5)+1)):0); // pesan muncul satu per satu
      o.position.set(lerp(1.25,1.32,a2),.02,-.35);         // letak orang
      o.rotation.y=-.5;                                    // menghadap ke rak
      o.tangan[0].rotation.x=-1.5*a1*(1-a2)-.2+Math.sin(t*3)*.1; // tangan menunjuk rak
      o.visible=a2<.6;                                     // sembunyi di tab Hasil
      o.scale.setScalar(.95*(1-ss(.3,.6,a2))+.001)         // mengecil saat pergi
    }}                                                     // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                        // akhir dari: membangun isi ruang ini
}                                                          // akhir dari: ruang 3

// 4. TransportPredict
export const transport={          // ruang 4: TransportPredict
  dind:'#bccac2',                 // warna dinding: abu abu terang
  lant:'#7f9a9b',                 // warna lantai: biru kehijauan
  buat({g,c,n,mat,nyala,R,t:tr}){ // membangun isi ruang ini
    rel(c,-3.2,3.2,.02,-2.3,.5);  // rel kereta
    // ↓ peron dan garis kuningnya: 2 potongan: balok cokelat muda, balok cokelat muda
    c.kotak(6.4,.34,1.75,'#d8cbab',0,.17,-.92).kotak(6.4,.04,.1,Y,0,.35,-1.72);
    // ↓ dua mulut terowongan: tabung biru kehijauan tua: jari jari 0,78, panjang 0,16. Letak: kanan kiri a, naik 0,82, mundur 2,3
    for(const a of[-3.08,3.08])c.sil(.78,.16,H,a,.82,-2.3,0,Math.PI/2,.78,26)
    // papan stasiun dan logo
    // ↓ gantungan papan: tabung biru kehijauan tua: jari jari 0,02, panjang 0,5. Letak: kiri 0,9, naik 4,2, mundur 2,2
    c.sil(.02,.5,H,-.9,4.2,-2.2,0,0,.02,6)
      // ↓ gantungan papan: tabung biru kehijauan tua: jari jari 0,02, panjang 0,5. Letak: kanan 0,9, naik 4,2, mundur 2,2
      .sil(.02,.5,H,.9,4.2,-2.2,0,0,.02,6)
      // ↓ papan stasiun: balok bersudut bulat biru kehijauan tua: lebar 2,5, tinggi 0,5, tebal 0,12. Letak: naik 3,78, mundur 2,2
      .bulat(2.5,.5,.12,.06,H,0,3.78,-2.2);
    const nm=teks('Bekasi',1.6,.42,C); // nama stasiun. Ganti di sini kalau mau kota lain
    nm.position.set(.18,3.78,-2.13);   // letak nm: kanan 0,18, naik 3,78, mundur 2,13
    g.add(nm);                         // pasang nm ke ruang
    // ↓ lambang bulat di papan: tabung merah bata yang dibentuk khusus. Letak: kiri 0,92, naik 3,78, mundur 2,12
    c.tambah(new THREE.CylinderGeometry(.15,.15,.06,22),O,-.92,3.78,-2.12,Math.PI/2)
    const kr=new THREE.Group();            // kereta
    for(let i=0;i<4;i++){                  // 4 gerbong
      const q=gerbong(O,C,i==0).jadi(mat); // gerbong pertama jadi kepala kereta
      q.position.x=-i*1.32;                // jarak antar gerbong
      q.scale.setScalar(1.2);              // besar q: 1,2 kali ukuran asli
      kr.add(q)                            // pasang q ke kr
    }                                      // akhir dari: 4 gerbong
    g.add(kr)                              // pasang kr ke ruang
    // tiga kendaraan dengan harga
    // ↓ motor biasa, motor ojek online, dan mobil
    const kd=[motor(mat,O,{jaket:C,helm:H}),motor(mat,'#7f9b82',{jaket:'#7f9b82',helm:'#7f9b82'}),mobil(B,C).jadi(mat)];
    kd[2].scale.setScalar(1.05); // besar kd[2]: 1,05 kali ukuran asli
    // ↓ biaya sebulan tiap kendaraan dalam dua bahasa
    const hg=[tr({id:'Rp268 rb',en:'Rp268K'}),tr({id:'Rp475 rb',en:'Rp475K'}),tr({id:'Rp1,1 jt',en:'Rp1.1M'})],
      wk=['#7fae8c',Y,O];         // warna papan harganya
    const kdr=kd.map((q,i)=>{     // untuk tiap kendaraan
      const gg=new THREE.Group(); // wadah benda
      // ↓ alas bulat dan tepinya: 2 potongan: tabung krem, cincin sesuai pilihan, lalu digabung jadi satu benda
      gg.add(new Cetak().sil(.78,.14,C,0,.07,0,0,0,.8,30).cincin(.78,.03,wk[i],0,.13,0,Math.PI/2).jadi(mat));
      q.position.y=.14;          // letak atas bawah q: 0,14
      gg.add(q);                 // pasang q ke gg
      const p=new THREE.Group(); // wadah benda
      // ↓ papan harga: balok bersudut bulat sesuai pilihan: lebar 1,3, tinggi 0,44, tebal 0,1, lalu digabung jadi satu benda
      p.add(new Cetak().bulat(1.3,.44,.1,.06,wk[i]).jadi(mat));
      const l=teks(hg[i],1.16,.36,i===1?H:'#ffffff'); // tulisan harganya
      l.position.z=.056;                              // letak depan belakang l: 0,056
      p.add(l);                                       // pasang l ke p
      p.position.y=1.82;                              // letak atas bawah p: 1,82
      gg.add(p);                                      // pasang p ke gg
      gg.p=p;                                         // simpan papan harganya
      gg.k=q;                                         // simpan kendaraannya
      g.add(gg);                                      // pasang gg ke ruang
      return gg                                       // kembalikan bendanya
    })                                                // akhir dari: untuk tiap kendaraan
    // tumpukan kuesioner
    const ks=[...Array(26)].map((_,i)=>{ // 26 lembar kuesioner
      const m=new Cetak()                // penampung potongan benda
        // ↓ kertas: balok bersudut bulat sesuai pilihan: lebar 0,62, tinggi 0,03, tebal 0,8
        .bulat(.62,.03,.8,.01,i%2?'#ffffff':'#efe6d2')
        // ↓ baris tulisan: balok biru kehijauan: lebar 0,4, tinggi 0,032, tebal 0,05. Letak: naik 0,001, mundur 0,2
        .kotak(.4,.032,.05,B,0,.001,-.2)
        // ↓ baris tulisan: balok hijau: lebar 0,3, tinggi 0,032, tebal 0,05. Letak: kiri 0,05, naik 0,001, mundur 0,05
        .kotak(.3,.032,.05,G2,-.05,.001,-.05)
        .jadi(mat);               // gabungkan semua potongan jadi satu benda
      g.add(m);                   // pasang m ke ruang
      return m                    // kembalikan bendanya
    });                           // akhir dari: 26 lembar kuesioner
    const l765=new THREE.Group(); // papan jumlah responden
    // ↓ papannya: balok bersudut bulat krem: lebar 1,1, tinggi 0,52, tebal 0,08, lalu digabung jadi satu benda
    l765.add(new Cetak().bulat(1.1,.52,.08,.06,C).jadi(mat));
    const l7=teks('765',.9,.44,H); // angka responden. Ganti kalau jumlahnya berubah
    l7.position.z=.045;            // letak depan belakang l7: 0,045
    l765.add(l7);                  // pasang l7 ke l765
    g.add(l765)                    // pasang l765 ke ruang
    // tiga menara model
    // ↓ nama model dan nilainya. Ganti angkanya kalau modelnya dilatih ulang
    const R2=[['Random Forest',.655],['XGBoost',.651],['Linear Regression',.506]],wt=[O,B,G2],HM=2.45;
    const mr=R2.map((q,i)=>{                    // satu menara untuk tiap model
      const gg=new THREE.Group(),k=new Cetak(); // wadah menara
      // ↓ 7 lapis menara: balok bersudut bulat sesuai pilihan: lebar 0,86, tinggi .94/7, tebal 0,74. Letak: tinggi (a+.5)/7
      for(let a=0;a<7;a++)k.bulat(.86,.94/7,.74,.03,wt[i],0,(a+.5)/7,0);
      const b=k.jadi(mat);              // gabungkan lapisannya
      gg.add(b);                        // pasang b ke gg
      const l=teks(tr({id:String(q[1]).replace('.',','),en:String(q[1])}),.98,.36,H,{isi:.95}); // tulisan nilainya
      gg.add(l);                        // pasang l ke gg
      const n2=label(q[0],{w:1.85,h:.34,fg:i==2?H:'#ffffff',berat:750,isi:.74,px:420}); // nama model di badan menara
      n2.rotation.z=Math.PI/2;          // miring ke kiri atau kanan: n2
      n2.position.set(0,1.02,.385);     // letak n2: naik 1,02, maju 0,385
      gg.add(n2);                       // pasang n2 ke gg
      g.add(gg);                        // pasang gg ke ruang
      return {gg,b,l,n2,h:HM*q[1]/.655} // simpan bagiannya dan tinggi akhirnya
    })                                  // akhir dari: satu menara untuk tiap model
    // lampu hijau, kuning, merah dan layar SHAP
    const lm=new THREE.Group(); // lampu lalu lintas
    lm.add(new Cetak()          // benda baru yang disusun dari potongan di bawah ini
      // ↓ badan lampu: balok bersudut bulat biru kehijauan tua: lebar 0,66, tinggi 1,72, tebal 0,42. Letak: naik 1,75
      .bulat(.66,1.72,.42,.14,H,0,1.75,0)
      .sil(.07,.9,H,0,.45,0) // tiang: tabung biru kehijauan tua: jari jari 0,07, panjang 0,9. Letak: naik 0,45
      // ↓ alas: balok bersudut bulat biru kehijauan tua: lebar 0,7, tinggi 0,08, tebal 0,6. Letak: naik 0,04
      .bulat(.7,.08,.6,.03,H,0,.04,0)
      .jadi(mat));                                          // gabungkan semua potongan jadi satu benda
    const wl=[O,Y,'#7fae8c'],                               // merah, kuning, hijau
      ll=wl.map((w,i)=>{                                    // satu lampu untuk tiap warna
        const q=new THREE.Mesh(new THREE.CircleGeometry(.2,26),new THREE.MeshBasicMaterial({color:w})); // lingkaran lampunya
        q.position.set(0,2.27-i*.52,.215);                  // letak q: tinggi 2.27-i*.52, maju 0,215
        lm.add(q);                                          // pasang q ke lm
        return q                                            // kembalikan bendanya
      });                                                   // akhir dari: satu lampu untuk tiap warna
    g.add(lm)                                               // pasang lm ke ruang
    const mo=monitor(mat,'tp-shap',1.75,1.62,H);            // monitor berisi grafik SHAP
    g.add(mo);                                              // pasang mo ke ruang
    const lg=layar('tp-logo',.78,.78,{r:.1});               // logo TransportPredict
    g.add(lg)                                               // pasang lg ke ruang
    const ps=[tokoh(mat,{baju:'#7f9b82',celana:'#5a4a52',jilbab:'#5f8f92'}),chandra(mat)]; // dua orang: mahasiswa dan Chandra
    ps.forEach(p=>g.add(p))                                 // pasang keduanya
    return {langkah({t,m,f}){                               // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a0=1-ke(f,1),a1=ke(f,1)*(1-ke(f,2)),a2=ke(f,2); // a0 = tab Cerita, a1 = tab Tugas saya, a2 = tab Hasil
      const u=(t*.12)%1;                                    // kemajuan kereta
      kr.position.set(lerp(-3.8,8.2,u),.08,-2.3);           // kereta melintas
      // ↓ gerbong sembunyi di dalam terowongan
      kr.children.forEach(q=>{const x=kr.position.x+q.position.x;q.visible=x>-3.6&&x<3.6})
      kdr.forEach((q,i)=>{                                  // untuk tiap kendaraan
        const e=eback(a0*1.5*m-.12*i);                      // muncul bergantian
        q.position.set((i-1)*1.95,.34,-.85);                // letak q: kanan kiri (i-1)*1.95, naik 0,34, mundur 0,85
        q.scale.setScalar(Math.max(.001,e));                // besar q, berubah mengikuti gerakan
        q.visible=e>.01;                                    // kapan q terlihat
        q.k.rotation.y=-.45+Math.sin(t*.7+i)*.35;           // kendaraan bergoyang pelan
        q.k.position.y=.14+Math.abs(Math.sin(t*12+i))*.012; // bergetar seperti mesin menyala
        q.p.position.y=1.82+Math.sin(t*1.7+i)*.05;          // papan harga mengambang
        q.p.rotation.y=Math.sin(t+i)*.1                     // papan harga bergoyang
      })                                                    // akhir dari: untuk tiap kendaraan
      ks.forEach((q,i)=>{                                   // untuk tiap lembar kuesioner
        const e=eo(a1*2.2-i*.03);                           // jatuh bergantian
        q.position.set(-2.45+Math.sin(i*7)*.05,lerp(5,.36+i*.034,e),-.75+Math.cos(i*5)*.04); // jatuh sampai tumpukannya
        q.rotation.y=Math.sin(i*3)*.12+(1-e)*3;             // berputar saat jatuh
        q.visible=a1>.02&&e>.01;                            // hanya terlihat di tab Tugas saya
        q.scale.setScalar(ss(0,.3,a1)+.001)                 // muncul halus
      });                                                   // akhir dari: untuk tiap lembar kuesioner
      l765.position.set(-2.4,1.72+Math.sin(t*2)*.03,-.6);   // papan 765 di atas tumpukan
      l765.scale.setScalar(Math.max(.001,eback(a1*1.4-.5))) // muncul setelah kertasnya
      mr.forEach((q,i)=>{                                   // untuk tiap menara model
        const h=q.h*eo((a1*1.2-.12*i))+.02;                 // tinggi menara tumbuh
        q.gg.visible=a1>.02;                                // hanya terlihat di tab Tugas saya
        q.gg.position.set(-1.0+i*1.12+.05,.34,-.85);        // letak q.gg: kanan kiri -1.0+i*1.12+.05, naik 0,34, mundur 0,85
        q.b.scale.y=h;                                      // tinggi menaranya
        q.l.position.set(0,h+.22,.1);                       // angka selalu di atas menara
        q.l.scale.setScalar(clamp(a1*1.4-.2,.001,1));       // besar q.l, berubah mengikuti gerakan
        q.n2.visible=h>1.75;                                // nama tampil kalau menaranya cukup tinggi
        q.n2.position.y=.98                                 // letak atas bawah q.n2: 0,98
      })                                                    // akhir dari: untuk tiap menara model
      lm.position.set(-2.25,lerp(-3,.34,eback(a2)),-.7);    // lampu lalu lintas naik dari bawah
      lm.visible=a2>.02;                                    // hanya terlihat di tab Hasil
      const k=Math.floor(t*.9)%3;                           // lampu yang menyala bergantian
      ll.forEach((q,i)=>q.material.color.set(i===2-k?['#ea957d','#ffdf9c','#a6dbb2'][i]:'#47616a')); // terang kalau gilirannya
      mo.position.set(-.05,lerp(-3,1.8,eback(a2*1.1-.1)),-.95); // monitor naik dari bawah
      mo.visible=a2>.02;                                    // hanya terlihat di tab Hasil
      mo.rotation.y=Math.sin(t*.7)*.06;                     // putar ke samping: mo
      lg.position.set(1.72,lerp(5.4,2.5,eback(a2*1.1-.1)),-.95); // logo turun dari atas
      lg.rotation.y=Math.sin(t*.9)*.25;                     // putar ke samping: lg
      lg.visible=a2>.02                                     // hanya terlihat di tab Hasil
      ps[0].position.set(2.75,.34,-.4);                     // letak mahasiswa
      ps[0].rotation.y=-.6;                                 // putar ke samping: ps[0]
      ps[0].scale.setScalar(.72*Math.max(.001,1-a0+a2*0));  // besar ps[0], berubah mengikuti gerakan
      ps[1].position.set(lerp(2.6,1.75,a2),.34,-.45);       // letak Chandra
      ps[1].scale.setScalar(.95*Math.max(.001,a2));         // muncul di tab Hasil
      ps[1].rotation.y=-.5;                                 // putar ke samping: ps[1]
      ps[1].tangan[0].rotation.z=-.16-1.7*a2+Math.sin(t*3)*.1 // tangan menunjuk monitor
    }}                                                      // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                         // akhir dari: membangun isi ruang ini
}                                                           // akhir dari: ruang 4

// 5. Prediksi gagal bayar
export const kredit={             // ruang 5: prediksi gagal bayar
  dind:'#a9b5ae',                 // warna dinding: abu abu
  lant:'#5f7276',                 // warna lantai: abu abu
  kayu:'#6d7f80',                 // warna tiang kayu: abu abu
  buat({g,c,n,mat,nyala,R,t:tr}){ // membangun isi ruang ini
    // pintu brankas
    // ↓ lubang brankas: tabung abu abu: jari jari 1,18, panjang 0,2. Letak: kanan 1,75, naik 2,25, mundur 2,72
    c.sil(1.18,.2,'#6d7f80',1.75,2.25,-2.72,Math.PI/2,0,1.18,44)
      // ↓ bagian dalam brankas: tabung biru kehijauan tua: jari jari 0,98, panjang 0,24. Letak: kanan 1,75, naik 2,25, mundur 2,7
      .sil(.98,.24,'#33454d',1.75,2.25,-2.7,Math.PI/2,0,.98,40);
    const pt=new THREE.Group();      // pintu brankas
    pt.position.set(2.75,2.25,-2.5); // letak pt: kanan 2,75, naik 2,25, mundur 2,5
    g.add(pt);                       // pasang pt ke ruang
    // ↓ daun pintu dan tepinya: 2 potongan: tabung abu abu terang, cincin abu abu
    const kd=new Cetak().sil(.98,.24,'#c5cfca',-1.0,0,0,Math.PI/2,0,.98,44).cincin(.82,.05,'#8a9c9c',-1.0,0,.13);
    // ↓ 10 baut di pintu
    for(let i=0;i<10;i++)kd.sil(.055,.1,'#6d7f80',-1.0+Math.cos(i/10*6.28)*.82,Math.sin(i/10*6.28)*.82,.15,Math.PI/2,0,.055,10);
    pt.add(kd.jadi(mat));                         // gabungkan semua potongan jadi satu benda lalu pasang
    const st=new Cetak().cincin(.34,.05,O,0,0,0); // roda pemutar: cincin merah bata: jari jari 0,34, tebal 0,05
    // ↓ tiga jari jari roda: balok merah bata: lebar 0,68, tinggi 0,055, tebal 0,055
    for(let i=0;i<3;i++)st.kotak(.68,.055,.055,O,0,0,0,0,0,i*1.047);
    st.bola(.1,Y,0,0,.03,1);     // tengah roda: bola cokelat muda: jari jari 0,1. Letak: maju 0,03
    const sr=st.jadi(mat);       // gabungkan rodanya
    sr.position.set(-1.0,0,.22); // letak sr: kiri 1, maju 0,22
    pt.add(sr)                   // pasang sr ke pt
    // ↓ 40 koin di dalam brankas
    for(let i=0;i<40;i++)c.sil(.13,.05,i%3?Y:'#ecd09a',1.75+(R()-.5)*1.2,1.45+R()*.45*(1-Math.abs(R()-.5)),-2.55+R()*.05,(R()-.5)*1.6,(R()-.5),.13,16)
    // ban pinjaman dan gerbang penilai
    konveyor(c,-3.0,1.05,.62,-1.0,.7,H); // ban berjalan
    // ↓ mesin penilai: 2 potongan: balok bersudut bulat biru kehijauan, balok bersudut bulat biru kehijauan tua
    c.bulat(.95,1.5,1.05,.08,B,-.85,1.35,-1.05).bulat(.56,.5,1.1,.05,'#33454d',-.85,.98,-1.05);
    const mt=new Cetak() // wajah mesin
      // ↓ mata: tabung krem: jari jari 0,09, panjang 0,03. Letak: kiri 1,03, naik 1,72, mundur 0,5
      .sil(.09,.03,'#ffe9a8',-1.03,1.72,-.5,Math.PI/2)
      // ↓ mata: tabung krem: jari jari 0,09, panjang 0,03. Letak: kiri 0,67, naik 1,72, mundur 0,5
      .sil(.09,.03,'#ffe9a8',-.67,1.72,-.5,Math.PI/2)
      // ↓ mulut: balok krem: lebar 0,3, tinggi 0,045, tebal 0,02. Letak: kiri 0,85, naik 1,5, mundur 0,51
      .kotak(.3,.045,.02,'#ffe9a8',-.85,1.5,-.51)
      .jadi(nyala,false); // gabungkan semua potongan jadi satu benda
    g.add(mt)             // pasang mt ke ruang
    // ↓ antena mesin: 2 potongan: tabung biru kehijauan tua, bola merah bata
    c.sil(.03,.4,H,-.85,2.28,-1.05).bola(.08,O,-.85,2.5,-1.05)
    // dua wadah
    // ↓ membuat satu wadah hasil: letak dan warnanya
    const wd=(x,w)=>{c.bulat(1.0,.62,.8,.05,w,x,.31,-.42).kotak(.86,.04,.66,'#3a2d27',x,.61,-.42)};
    wd(.25,'#7fae8c');                   // wadah hijau untuk yang lancar
    wd(1.5,O)                            // wadah merah untuk yang gagal bayar
    const tl=(x,v)=>{                    // membuat tanda di depan wadah
      const l=label('',{                 // gambar centang atau silang
        w:.46,                           // lebar
        h:.46,                           // tinggi
        px:128,                          // ketajaman gambar
        gambar:(q,W)=>{                  // cara menggambarnya
          q.strokeStyle='#fff';          // warna garis putih
          q.lineWidth=16;                // tebal garis
          q.lineCap=q.lineJoin='round';  // ujung garis membulat
          q.beginPath();                 // mulai bentuk baru
          if(v){                         // kalau lancar gambar centang
            q.moveTo(W*.22,W*.52);       // awal centang
            q.lineTo(W*.43,W*.72);       // bawah centang
            q.lineTo(W*.78,W*.3)         // ujung centang
          }else{                         // kalau gagal gambar silang
              q.moveTo(W*.28,W*.28);     // garis silang pertama
              q.lineTo(W*.72,W*.72);     // sampai sini
              q.moveTo(W*.72,W*.28);     // garis silang kedua
              q.lineTo(W*.28,W*.72)      // sampai sini
          }                              // akhir dari: kalau gagal gambar silang
          q.stroke()                     // gambar garisnya
        }                                // akhir dari: cara menggambarnya
      });                                // akhir dari: gambar centang atau silang
      l.position.set(x,.33,-.005);       // letak l: kanan kiri x, naik 0,33, mundur 0,005
      g.add(l)                           // pasang l ke ruang
    };                                   // akhir dari: membuat tanda di depan wadah
    tl(.25,1);                           // centang di wadah hijau
    tl(1.5,0)                            // silang di wadah merah
    const sr2=[...Array(8)].map((_,i)=>{ // delapan surat pinjaman
      const m=new Cetak()                // penampung potongan benda
        // ↓ kertas: balok bersudut bulat putih: lebar 0,44, tinggi 0,56, tebal 0,05. Letak: naik 0,28
        .bulat(.44,.56,.05,.02,'#ffffff',0,.28,0)
        // ↓ baris tulisan: balok biru kehijauan tua: lebar 0,3, tinggi 0,05, tebal 0,052. Letak: naik 0,46, maju 0,002
        .kotak(.3,.05,.052,H,0,.46,.002)
        // ↓ baris tulisan: balok abu abu terang: lebar 0,24, tinggi 0,03, tebal 0,052. Letak: kiri 0,03, naik 0,34, maju 0,002
        .kotak(.24,.03,.052,'#b9c7c1',-.03,.34,.002)
        // ↓ baris tulisan: balok abu abu terang: lebar 0,28, tinggi 0,03, tebal 0,052. Letak: naik 0,26, maju 0,002
        .kotak(.28,.03,.052,'#b9c7c1',0,.26,.002)
        // ↓ cap di surat: tabung sesuai pilihan: jari jari 0,07, panjang 0,03. Letak: kanan 0,1, naik 0,12, maju 0,02
        .sil(.07,.03,i%3===1?O:Y,.1,.12,.02,Math.PI/2,0,.07,14)
        .jadi(mat); // gabungkan semua potongan jadi satu benda
      g.add(m);     // pasang m ke ruang
      return m      // kembalikan bendanya
    })              // akhir dari: delapan surat pinjaman
    // seratus koin, 66 menyala
    const kw=[...Array(100)].map((_,i)=>{ // 100 koin untuk menggambarkan 66 persen
      const b=i<66,                       // 66 koin pertama menyala. Ganti angkanya kalau hasilnya berubah
        m=new Cetak()                     // penampung potongan benda
          // ↓ badan koin: tabung sesuai pilihan yang dibentuk khusus
          .tambah(new THREE.CylinderGeometry(.105,.105,.07,18),b?O:'#8ea19f',0,0,0,Math.PI/2)
          // ↓ tepi koin: cincin sesuai pilihan: jari jari 0,075, tebal 0,014. Letak: maju 0,035
          .cincin(.075,.014,b?'#f0c3b0':'#a9b9b6',0,0,.035)
          .jadi(mat); // gabungkan semua potongan jadi satu benda
      g.add(m);       // pasang m ke ruang
      return m        // kembalikan bendanya
    });               // akhir dari: 100 koin untuk menggambarkan 66 persen
    // ↓ papan koin: balok bersudut bulat krem: lebar 2,75, tinggi 2,75, tebal 0,1, lalu digabung jadi satu benda
    const pn=new Cetak().bulat(2.75,2.75,.1,.08,'#e6ddc8').jadi(mat);
    g.add(pn);                   // pasang pn ke ruang
    const l66=new THREE.Group(); // papan angka 66 persen
    // ↓ papannya: balok bersudut bulat krem: lebar 1,7, tinggi 0,78, tebal 0,1, lalu digabung jadi satu benda
    l66.add(new Cetak().bulat(1.7,.78,.1,.08,C).jadi(mat));
    const l6=teks('66%',1.45,.62,O); // tulisannya
    l6.position.z=.055;              // letak depan belakang l6: 0,055
    l66.add(l6);                     // pasang l6 ke l66
    g.add(l66)                       // pasang l66 ke ruang
    const o=chandra(mat);            // orang bernama Chandra
    o.scale.setScalar(1.05);         // besar o: 1,05 kali ukuran asli
    g.add(o);                        // pasang o ke ruang
    const kpr=new Cetak()            // papan jepit di tangan
      .bulat(.42,.54,.04,.02,K)      // papan: balok bersudut bulat merah bata: lebar 0,42, tinggi 0,54, tebal 0,04
      .kotak(.36,.46,.045,'#ffffff') // kertas: balok putih: lebar 0,36, tinggi 0,46, tebal 0,045
      .kotak(.24,.03,.05,B,0,.1)     // baris tulisan: balok biru kehijauan: lebar 0,24, tinggi 0,03, tebal 0,05. Letak: naik 0,1
      .kotak(.24,.03,.05,B,0,.0)     // baris tulisan: balok biru kehijauan: lebar 0,24, tinggi 0,03, tebal 0,05
      // ↓ baris tulisan: balok merah bata: lebar 0,16, tinggi 0,03, tebal 0,05. Letak: kiri 0,04, turun 0,1
      .kotak(.16,.03,.05,O,-.04,-.1)
      .jadi(mat);                                         // gabungkan semua potongan jadi satu benda
    kpr.position.set(0,-.4,.16);                          // letak kpr: turun 0,4, maju 0,16
    o.tangan[1].add(kpr)                                  // pegang dengan tangan kanan
    return {langkah({t,m,f}){                             // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a1=ke(f,1),a2=ke(f,2),lj=.06+.05*a1;          // a1 = tab Tugas saya, a2 = tab Hasil, lj = kecepatan ban
      sr2.forEach((q,i)=>{                                // untuk tiap surat
        const u=(t*lj+i/8)%1,bad=i%3===1;                 // kemajuan surat, setiap surat ketiga gagal bayar
        let x,y=.69,z=-1.0,r=0;                           // letak awal
        if(u<.72){x=lerp(-3.1,.95,u/.72)}else{            // selama di atas ban
          const v=(u-.72)/.28,tx=bad?1.5:.25;             // setelah ban: kemajuan jatuh dan wadah tujuannya
          x=lerp(.95,tx,eio(v));                          // bergerak ke wadahnya
          y=.69+Math.sin(v*Math.PI)*.75-v*.35;            // melompat lalu jatuh
          z=lerp(-1.0,-.42,v);                            // maju ke depan
          r=v*(bad?-3.2:3.2)                              // sambil berputar
        }                                                 // akhir dari: selama di atas ban
        q.position.set(x,y,z);                            // letak q: kanan kiri x, tinggi y, depan belakang z
        q.rotation.set(0,0,r);                            // putaran q
        q.visible=!(x>-1.12&&x<-.58);                     // sembunyi saat di dalam mesin
        q.scale.setScalar(ss(0,.04,u)*ss(1,.95,u)*m+.001) // muncul dan hilang di ujung
      });                                                 // akhir dari: untuk tiap surat
      mt.visible=(t%2.6)>.1                               // mesin berkedip
      pt.rotation.y=lerp(0,-1.0,0)-ss(0,1,m)*.0-(1-a1)*1.25*eo(m)*(1-a2); // pintu brankas terbuka lalu menutup
      sr.rotation.z=t*(.6+2*di(f,1))                      // roda pemutar berputar
      const e2=eo(a2);                                    // kemajuan tab Hasil
      pn.position.set(-1.45,lerp(6.6,2.62,e2),-.4);       // papan koin turun dari atas
      pn.visible=a2>.02;                                  // hanya terlihat di tab Hasil
      kw.forEach((q,i)=>{                                 // untuk tiap koin
        const e=eback(a2*2.1-.6-i*.007);                  // muncul bergantian
        q.position.set(-1.45+(i%10-4.5)*.25,2.62+lerp(4,0,e2)+(4.5-Math.floor(i/10))*.25,-.3); // susun 10 kali 10
        q.scale.setScalar(Math.max(.001,e));              // besar q, berubah mengikuti gerakan
        q.rotation.y=i<66?Math.sin(t*1.6-i*.12)*.35:0;    // koin yang menyala bergoyang
        q.visible=a2>.02                                  // kapan q terlihat
      });                                                 // akhir dari: untuk tiap koin
      l66.position.set(1.05,lerp(6,3.72,e2),-.7);         // papan 66 persen turun dari atas
      l66.visible=a2>.02                                  // hanya terlihat di tab Hasil
      o.position.set(lerp(2.55,2.5,a2),.02,-.5);          // letak orang
      o.rotation.y=-.75;                                  // putar ke samping: o
      o.tangan[1].rotation.x=-1.15;                       // memegang papan jepit
      o.tangan[0].rotation.x=-.9+Math.sin(t*5)*.18;       // tangan menulis
      o.tangan[0].rotation.z=.3;                          // miring ke kiri atau kanan: o.tangan[0]
      o.position.y=.02+Math.sin(t*2)*.01                  // badannya bernapas naik turun
    }}                                                    // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                       // akhir dari: membangun isi ruang ini
}                                                         // akhir dari: ruang 5

// 6. Sentimen e-wallet
const wajah=(x,cx,cy,r,j,w,g)=>{          // menggambar wajah: j = 0 senang, 1 biasa, 2 sedih
  x.fillStyle=w;                          // warna isi
  x.beginPath();                          // mulai bentuk baru
  x.arc(cx,cy,r,0,7);                     // lingkaran: letak tengah dan jari jarinya
  x.fill();                               // isi warnanya
  x.fillStyle=x.strokeStyle=g;            // warna mata dan mulut
  for(const s of[-1,1]){                  // dua mata
    x.beginPath();                        // mulai bentuk baru
    x.arc(cx+s*r*.36,cy-r*.18,r*.12,0,7); // satu mata
    x.fill()                              // isi warnanya
  }                                       // akhir dari: dua mata
  x.lineWidth=r*.13;                      // tebal garis
  x.lineCap='round';                      // ujung garis membulat
  x.beginPath();                          // mulai bentuk baru
  // ↓ mulut melengkung ke atas, lurus, atau ke bawah
  if(j===0)x.arc(cx,cy+r*.1,r*.45,.35,2.8);else if(j===1){x.moveTo(cx-r*.36,cy+r*.38);x.lineTo(cx+r*.36,cy+r*.38)}else x.arc(cx,cy+r*.72,r*.42,3.6,5.82);
  x.stroke()                      // gambar garisnya
}                                 // akhir dari: menggambar wajah
export const sentimen={           // ruang 6: sentimen ulasan e-wallet
  dind:'#c9b4b0',                 // warna dinding: merah bata muda
  lant:'#8a6f78',                 // warna lantai: abu abu
  kayu:'#8a7391',                 // warna tiang kayu: abu abu
  buat({g,c,n,mat,nyala,R,t:tr}){ // membangun isi ruang ini
    // ↓ nama aplikasi dan warnanya, lalu warna senang, biasa, sedih
    const AP=[['GoPay',B],['DANA','#7d99ad'],['OVO',U]],WS=['#7fae8c',Y,O]
    const hp=AP.map(([nm,w],i)=>{                 // satu HP untuk tiap aplikasi
      const l=papan(.94,1.9,340,(x,W,Hh)=>{       // gambar layar HP-nya
        x.fillStyle='#fbf6ea';                    // warna isi: putih
        x.beginPath();                            // mulai bentuk baru
        x.roundRect(0,0,W,Hh,38);                 // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
        x.fill();                                 // isi warnanya
        x.fillStyle=w;                            // warna kepala aplikasi
        x.beginPath();                            // mulai bentuk baru
        x.roundRect(0,0,W,150,[38,38,0,0]);       // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
        x.fill();                                 // isi warnanya
        x.fillStyle='#fff';                       // warna isi: putih
        x.font=`400 66px ${JUDUL}`;               // tebal, ukuran, dan jenis huruf
        x.textAlign='center';                     // tulisan rata tengah
        x.fillText(nm,W/2,100);                   // tulis nama aplikasinya
        for(let k=0;k<4;k++){                     // 4 ulasan
          x.fillStyle='#e8dfcb';                  // warna isi: krem
          x.beginPath();                          // mulai bentuk baru
          x.roundRect(24,184+k*122,W-48,100,20);  // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
          x.fill();                               // isi warnanya
          const s=[5,4,1,5][(k+i)%4];             // jumlah bintang ulasan ini
          for(let q=0;q<5;q++){                   // 5 bintang
            x.fillStyle=q<s?Y:'#cfc5ae';          // kuning kalau terisi
            x.beginPath();                        // mulai bentuk baru
            x.arc(58+q*34,214+k*122,11,0,7);      // lingkaran: letak tengah dan jari jarinya
            x.fill()                              // isi warnanya
          }                                       // akhir dari: 5 bintang
          x.fillStyle='#a8b5b0';                  // warna isi: abu abu
          x.fillRect(46,240+k*122,W-140+k*12,11); // garis tulisan ulasan
          x.fillRect(46,258+k*122,W-190,11)       // garis tulisan ulasan
        }                                         // akhir dari: 4 ulasan
      });                                         // akhir dari: gambar layar HP-nya
      l.lukis(1);                                 // gambar papannya sekali
      const q=ponsel(mat,l,1.04,H);               // HP dengan layar itu
      g.add(q);                                   // pasang q ke ruang
      return q                                    // kembalikan bendanya
    })                                            // akhir dari: satu HP untuk tiap aplikasi
    const bb=[...Array(12)].map((_,i)=>{          // 12 gelembung ulasan
      const j=[0,0,2,0,1,2][i%6],q=gelembung(mat,.62,.5,'#ffffff',i%2?1:-1); // jenis perasaan dan gelembungnya
      const l=label('',{w:.42,h:.42,px:128,gambar:(x,W)=>wajah(x,W/2,W/2,W*.46,j,WS[j],'#fff')}); // gambar wajahnya
      l.position.z=.065;                          // letak depan belakang l: 0,065
      q.add(l);                                   // pasang l ke q
      g.add(q);                                   // pasang q ke ruang
      return {q,j,s:R()*6}                        // simpan bagian dan jeda geraknya
    })                                            // akhir dari: 12 gelembung ulasan
    // corong dan saringan kata
    const cr=new THREE.Group();             // corong penyaring kata
    cr.add(new Cetak()                      // benda baru yang disusun dari potongan di bawah ini
      .tambah(new THREE.CylinderGeometry(1.15,.34,.95,34,1,true),B,0,0,0) // corong: tabung biru kehijauan yang dibentuk khusus
      .cincin(1.15,.05,C,0,.47,0,Math.PI/2) // bibir corong: cincin krem: jari jari 1,15, tebal 0,05. Letak: naik 0,47
      .sil(.34,.5,B,0,-.7,0,0,0,.34,24)     // leher corong: tabung biru kehijauan: jari jari 0,34, panjang 0,5. Letak: turun 0,7
      // ↓ cincin leher corong: cincin cokelat muda: jari jari 0,35, tebal 0,04. Letak: turun 0,5
      .cincin(.35,.04,Y,0,-.5,0,Math.PI/2)
      .jadi(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,side:2}))); // bahan yang terlihat dari dua sisi
    g.add(cr); // pasang cr ke ruang
    // ↓ kata yang sering muncul di ulasan. Boleh ditambah atau diganti
    const KT=['bantu','bagus','mudah','saldo','cepat','promo','aman','baik'],
      kt=KT.map((s,i)=>{           // satu balok untuk tiap kata
        const q=new THREE.Group(); // wadah benda
        // ↓ balok kata: balok bersudut bulat sesuai pilihan: lebar 0,86, tinggi 0,32, tebal 0,16, lalu digabung jadi satu benda
        q.add(new Cetak().bulat(.86,.32,.16,.05,[C,Y,O,B][i%4]).jadi(mat));
        const l=teks(s,.78,.27,i%4>1?'#ffffff':H,{px:220}); // tulisan katanya
        l.position.z=.085;                                  // letak depan belakang l: 0,085
        q.add(l);                                           // pasang l ke q
        g.add(q);                                           // pasang q ke ruang
        return q                                            // kembalikan bendanya
      })                                                    // akhir dari: satu balok untuk tiap kata
    // tabung hasil tiap aplikasi, tingginya sesuai sebaran asli
    // ↓ bagian senang, biasa, sedih tiap aplikasi. Ganti kalau datanya diperbarui
    const DT=[[.628,.041,.331],[.724,.038,.238],[.354,.053,.593]],
      TT=2.35,                     // tinggi tabung penuh
      tb=AP.map(([nm,w],i)=>{      // satu tabung untuk tiap aplikasi
        const q=new THREE.Group(); // wadah benda
        // ↓ alas dan tutup tabung: 2 potongan: tabung biru kehijauan tua, tabung biru kehijauan tua, lalu digabung jadi satu benda
        q.add(new Cetak().sil(.56,.12,H,0,.06,0,0,0,.6,34).sil(.5,.08,H,0,TT+.24,0,0,0,.5,34).jadi(mat));
        // ↓ kaca tabung yang tembus pandang
        const kc=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,TT+.08,34,1,true),new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.16,roughness:.1,side:2,depthWrite:false}));
        kc.position.y=.12+(TT+.08)/2; // letak kacanya
        const is=[2,1,0].map(j=>{     // tiga lapis isi: sedih, biasa, senang
          // ↓ satu lapis isi
          const m=new THREE.Mesh(new THREE.CylinderGeometry(.44,.44,1,30),new THREE.MeshStandardMaterial({color:WS[j],roughness:.7}));
          m.geometry.translate(0,.5,0);     // tumbuh dari bawah
          m.castShadow=true;                // m punya bayangan
          q.add(m);                         // pasang m ke q
          return {m,h:DT[i][j]*TT}          // simpan tinggi akhirnya
        });                                 // akhir dari: tiga lapis isi
        const l=teks(nm,1.0,.34,'#ffffff'); // nama aplikasi
        l.position.set(0,-.0,.0);           // letak l di titik tengah
        // ↓ papan nama: balok bersudut bulat sesuai pilihan: lebar 1,06, tinggi 0,36, tebal 0,08, lalu digabung jadi satu benda
        const pl=new Cetak().bulat(1.06,.36,.08,.05,w).jadi(mat);
        pl.position.set(0,.3,.6); // letak pl: naik 0,3, maju 0,6
        l.position.set(0,.3,.65); // letak l: naik 0,3, maju 0,65
        q.add(pl,l);              // pasang pl, l ke q
        // ↓ wajah yang mewakili hasilnya
        const fc=label('',{w:.5,h:.5,px:128,gambar:(x,W)=>wajah(x,W/2,W/2,W*.46,i===2?2:0,'#ffffff',WS[i===2?2:0])});
        fc.position.set(0,TT*.72,.52);                      // letak fc: tinggi TT*.72, maju 0,52
        q.add(fc);                                          // pasang fc ke q
        q.add(kc);                                          // pasang kc ke q
        g.add(q);                                           // pasang q ke ruang
        return {q,is,fc}                                    // simpan bagian tabung
      })                                                    // akhir dari: satu tabung untuk tiap aplikasi
    const o=chandra(mat);                                   // orang bernama Chandra
    g.add(o)                                                // pasang o ke ruang
    return {langkah({t,m,f}){                               // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a0=1-ke(f,1),a1=ke(f,1)*(1-ke(f,2)),a2=ke(f,2); // a0 = tab Cerita, a1 = tab Tugas saya, a2 = tab Hasil
      hp.forEach((q,i)=>{                                   // untuk tiap HP
        const e=eback(m*1.4-.15*i)*1;                       // muncul bergantian
        const s=lerp(1,.0,ke(f,1));                         // mengecil saat tab Cerita selesai
        q.position.set((i-1)*1.75-.25,lerp(1.5+Math.sin(t*1.3+i)*.04,3.2,1-s),-1.45); // letak HP
        q.rotation.y=(1-i)*.22+Math.sin(t*.8+i)*.07;        // HP bergoyang
        q.scale.setScalar(Math.max(.001,clamp(e)*s*1.08));  // besar q, berubah mengikuti gerakan
        q.visible=s>.02                                     // kapan q terlihat
      })                                                    // akhir dari: untuk tiap HP
      bb.forEach((b,i)=>{                                   // untuk tiap gelembung ulasan
        const u=(t*.13+i/12)%1,x0=((i%3)-1)*1.75-.25;       // kemajuan dan letak awalnya
        const X=lerp(x0+Math.sin(b.s+u*5)*.35,lerp(x0,-.25,u),1-a0), // kanan kiri: dari HP menuju corong
          Yb=a0>.5?lerp(2.75,4.3,u):lerp(4.4,2.95,u);       // naik dari HP atau turun ke corong
        b.q.position.set(X,Yb,lerp(-.95,-1.2,1-a0));        // pindahkan gelembungnya
        b.q.rotation.z=Math.sin(t+b.s)*.14;                 // bergoyang
        b.q.scale.setScalar(Math.sin(u*Math.PI)*m*(1-a2)*1.02+.001); // muncul lalu mengecil
        b.q.visible=a2<.98                                  // hilang di tab Hasil
      })                                                    // akhir dari: untuk tiap gelembung ulasan
      cr.position.set(-.25,lerp(5.6,2.45,eo(ke(f,1)))+a2*4,-1.3); // corong turun dari atas
      cr.visible=a1>.02||a2>.02&&a2<.9;                     // hanya terlihat di tab Tugas saya
      cr.rotation.y=t*.4;                                   // corong berputar
      kt.forEach((q,i)=>{                                   // untuk tiap balok kata
        const u=(t*.15+i/8)%1;                              // kemajuan jatuhnya
        // ↓ jatuh dari corong sambil menyebar
        q.position.set(-.25+(((i*3)%8)/7-.5)*4.4*eo(u*1.3),lerp(1.5,.2,u*u)+.05,lerp(-1.3,-.45,u));
        q.rotation.set((1-u)*.45,Math.sin(i)*.3,Math.sin(i*3+u*2)*.25); // berputar saat jatuh
        q.scale.setScalar(ss(0,.15,u)*ss(1,.9,u)*a1+.001); // muncul dan hilang halus
        q.visible=a1>.02                                   // hanya terlihat di tab Tugas saya
      })                                                   // akhir dari: untuk tiap balok kata
      tb.forEach(({q,is,fc},i)=>{                          // untuk tiap tabung hasil
        const e=eback(a2*1.3-.12*i);                       // muncul bergantian
        q.position.set((i-1)*1.5-.55,0,-1.2);              // letak q: kanan kiri (i-1)*1.5-.55, mundur 1,2
        q.scale.setScalar(Math.max(.001,e));               // besar q, berubah mengikuti gerakan
        q.visible=a2>.02;                                  // hanya terlihat di tab Hasil
        let y=.13;                                         // dasar isi tabung
        is.forEach(k=>{                                    // untuk tiap lapis isi
          const h=Math.max(.002,k.h*eo(a2*1.8-.6-.1*i));   // tinggi lapis ini tumbuh
          k.m.scale.y=h;                                   // pasang tingginya
          k.m.position.y=y;                                // taruh di atas lapis sebelumnya
          y+=h                                             // dasar untuk lapis berikutnya
        });                                                // akhir dari: untuk tiap lapis isi
        fc.position.y=y-.42+Math.sin(t*2+i)*.02;           // wajah mengikuti tinggi isi
        fc.scale.setScalar(clamp(a2*2-1,.001,1))           // wajah muncul terakhir
      })                                                   // akhir dari: untuk tiap tabung hasil
      o.position.set(2.5,.02,-.55);                        // letak orang
      o.rotation.y=-.6;                                    // putar ke samping: o
      o.scale.setScalar(1.05);                             // besar o: 1,05 kali ukuran asli
      o.tangan[0].rotation.z=-.2-a2*1.9+Math.sin(t*3)*.1;  // tangan menunjuk tabung
      o.tangan[1].rotation.x=-.4+Math.sin(t*2)*.15         // tangan satunya bergerak pelan
    }}                                                     // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                        // akhir dari: membangun isi ruang ini
}                                                          // akhir dari: ruang 6

// 7. Chand & Co Florist
const bunga=(c,x,y,z,s,w,t=Y)=>{ // membuat satu bunga: letak, besar, warna kelopak, warna tengah
  for(let k=0;k<6;k++){          // 6 kelopak
    const a=k/6*6.283;           // arah kelopak
    // ↓ satu kelopak: bola sesuai pilihan yang dibentuk khusus. Letak: kanan kiri dihitung, tinggi y+s*.12, depan belakang dihitung
    c.tambah(new THREE.SphereGeometry(.5,9,6),w,x+Math.cos(a)*s*.62,y+s*.12,z+Math.sin(a)*s*.62,0,-a,.5,s*1.0,s*.42,s*.72)
  } // akhir dari: 6 kelopak
  // ↓ tengah bunga: bola sesuai pilihan: jari jari s*.42. Letak: kanan kiri x, tinggi y+s*.28, depan belakang z
  return c.bola(s*.42,t,x,y+s*.28,z,.8,10)
}                                 // akhir dari: membuat satu bunga
export const florist={            // ruang 7: Chand & Co Florist
  dind:'#dcc3ba',                 // warna dinding: merah bata muda
  lant:'#a5756a',                 // warna lantai: merah bata
  kayu:'#8b5d55',                 // warna tiang kayu: merah bata
  buat({g,c,n,mat,nyala,R,t:tr}){ // membangun isi ruang ini
    // tenda toko
    // ↓ 12 lajur tenda, warnanya selang seling
    for(let i=0;i<12;i++)c.tambah(new THREE.CylinderGeometry(.27,.27,.95,14,1,false,0,Math.PI),i%2?C:'#8a4a50',-2.83+i*.515,3.92,-2.3,1.15,0,0)
      // ↓ ujung tenda yang melengkung
      .tambah(new THREE.SphereGeometry(.2575,14,8,0,6.29,0,1.57),i%2?C:'#8a4a50',-2.83+i*.515,3.58,-1.72,Math.PI,0,0,1,.7,.5)
    const nm=teks('Chand & Co',2.1,.44,C); // nama toko di dinding. Ganti di sini kalau namanya berubah
    nm.position.set(-1.62,3.1,-2.68);      // letak nm: kiri 1,62, naik 3,1, mundur 2,68
    g.add(nm);                             // pasang nm ke ruang
    // ↓ papan nama: balok bersudut bulat merah bata: lebar 2,35, tinggi 0,58, tebal 0,06. Letak: kiri 1,62, naik 3,1, mundur 2,74
    c.bulat(2.35,.58,.06,.04,'#8a4a50',-1.62,3.1,-2.74)
    // rak ember bunga
    for(let b=0;b<2;b++){            // dua rak ember
      const y=.5+b*.95,z=-2.1-b*.35; // tinggi dan jarak rak
      // ↓ papan rak: balok bersudut bulat merah bata: lebar 3,1, tinggi 0,1, tebal 0,55. Letak: kiri 1,35, tinggi y, depan belakang z
      c.bulat(3.1,.1,.55,.03,K,-1.35,y,z);
      for(let i=0;i<5;i++){  // lima ember tiap rak
        const x=-2.65+i*.65; // letak ember
        // ↓ ember: tabung sesuai pilihan: jari jari 0,2, panjang 0,36. Letak: kanan kiri x, tinggi y+.23, depan belakang z
        c.sil(.2,.36,[B,C,Y,G2,O][(i+b*2)%5],x,y+.23,z,0,0,.15,18);
        for(let k=0;k<4;k++){               // 4 bunga tiap ember
          const a=k/4*6.28+i,s=.12+R()*.03; // arah dan besar bunga
          // ↓ tangkai: tabung hijau: jari jari 0,014, panjang 0,42. Letak: kanan kiri dihitung, tinggi y+.52, depan belakang dihitung
          c.sil(.014,.42,'#6f8b6c',x+Math.cos(a)*.08,y+.52,z+Math.sin(a)*.06,0,0,.014,5);
          // ↓ bunganya, warnanya bergantian
          bunga(c,x+Math.cos(a)*.13,y+.72+R()*.1,z+Math.sin(a)*.1,s,[['#a8505a','#e6c2b8',C,U,M][(i+b)%5],C][k%3===2?1:0])
        } // akhir dari: 4 bunga tiap ember
      }   // akhir dari: lima ember tiap rak
    }     // akhir dari: dua rak ember
    // buket yang dirangkai
    const bq=new THREE.Group();     // buket di tengah
    bq.position.set(1.35,.75,-1.0); // letak bq: kanan 1,35, naik 0,75, mundur 1
    g.add(bq);                      // pasang bq ke ruang
    bq.add(new Cetak()              // benda baru yang disusun dari potongan di bawah ini
      // ↓ kertas pembungkus: tabung cokelat muda yang dibentuk khusus. Letak: naik 0,55
      .tambah(new THREE.CylinderGeometry(.62,.12,1.15,7,1,true),'#cfa77a',0,.55,0,0,.2,0)
      // ↓ kertas pembungkus: tabung cokelat muda yang dibentuk khusus. Letak: kanan 0,02, naik 0,5, maju 0,03
      .tambah(new THREE.CylinderGeometry(.68,.14,1.0,7,1,true),'#e4cba4',.02,.5,.03,0,.65,0)
      // ↓ pita buket: tabung merah bata: jari jari 0,17, panjang 0,16. Letak: naik 0,18
      .sil(.17,.16,'#8a4a50',0,.18,0,0,0,.16,18)
      // ↓ simpul pita: balok bersudut bulat merah bata: lebar 0,3, tinggi 0,14, tebal 0,08. Letak: kiri 0,14, naik 0,18, maju 0,2
      .bulat(.3,.14,.08,.05,'#8a4a50',-.14,.18,.2,0,0,.5)
      // ↓ simpul pita: balok bersudut bulat merah bata: lebar 0,3, tinggi 0,14, tebal 0,08. Letak: kanan 0,14, naik 0,18, maju 0,2
      .bulat(.3,.14,.08,.05,'#8a4a50',.14,.18,.2,0,0,-.5)
      .jadi(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:2}))); // bahan yang terlihat dari dua sisi
    // ↓ meja bulat: tabung merah bata: jari jari 0,62, panjang 0,1. Letak: kanan 1,35, naik 0,66, mundur 1
    c.sil(.62,.1,K,1.35,.66,-1.0,0,0,.62,30)
      // ↓ kaki meja: tabung merah bata: jari jari 0,08, panjang 0,62. Letak: kanan 1,35, naik 0,32, mundur 1
      .sil(.08,.62,K,1.35,.32,-1.0)
      // ↓ alas meja: tabung merah bata: jari jari 0,4, panjang 0,06. Letak: kanan 1,35, naik 0,03, mundur 1
      .sil(.4,.06,K,1.35,.03,-1.0,0,0,.4,24)
    const wb=['#a8505a','#e6c2b8',C,'#a8505a',U,M,'#a8505a',C,'#d99a6c',M,'#a8505a'], // warna 11 bunga di buket
      bg=wb.map((w,i)=>{                             // untuk tiap bunga
        const m=bunga(new Cetak(),0,0,0,.24,w).sil(.02,.5,'#6f8b6c',0,-.25,0,0,0,.02,5).jadi(mat); // bunga dan tangkainya
        g.add(m);                                    // pasang m ke ruang
        const a=i*2.4,r=i?.17+.11*Math.sqrt(i)*.9:0; // arah dan jarak dari tengah buket
        return {m,x:Math.cos(a)*r,z:Math.sin(a)*r,y:1.25-r*.35} // letak akhirnya di buket
      })                                             // akhir dari: untuk tiap bunga
    // HP dengan tiga layar aplikasi
    // ↓ judul tiga layar aplikasi dalam dua bahasa
    const L={id:['Pilih buket','Bayar','Dikirim'],en:['Pick a bouquet','Pay','On the way']},
      ly=papan(1.28,2.6,440,(x,w,h,k)=>{                     // gambar layar HP, k = layar ke berapa
        const D='#8a4a50';                                   // warna merah tua toko
        x.fillStyle='#fdf8f1';                               // warna isi: putih
        x.beginPath();                                       // mulai bentuk baru
        x.roundRect(0,0,w,h,52);                             // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
        x.fill();                                            // isi warnanya
        x.fillStyle=D;                                       // warna isi: merah bata
        x.font=`400 42px ${JUDUL}`;                          // tebal, ukuran, dan jenis huruf
        x.textAlign='left';                                  // tulisan rata kiri
        x.fillText(tr(L)[k],34,92);                          // tulis judul layarnya
        const bs=(X,Yy,s,q)=>{                               // menggambar bunga kecil di layar
          for(let a=0;a<6;a++){                              // 6 kelopak
            x.fillStyle=q;                                   // warna kelopak
            x.beginPath();                                   // mulai bentuk baru
            x.ellipse(X+Math.cos(a*1.047)*s*.55,Yy+Math.sin(a*1.047)*s*.55,s*.42,s*.3,a*1.047,0,7); // satu kelopak
            x.fill()                                         // isi warnanya
          }                                                  // akhir dari: 6 kelopak
          x.fillStyle=Y;                                     // warna tengah bunga
          x.beginPath();                                     // mulai bentuk baru
          x.arc(X,Yy,s*.26,0,7);                             // lingkaran: letak tengah dan jari jarinya
          x.fill()                                           // isi warnanya
        };                                                   // akhir dari: menggambar bunga kecil di layar
        if(k===0){                                           // layar 1: pilih buket
          for(let i=0;i<4;i++){                              // 4 kartu buket
            const X=34+(i%2)*196,Yy=130+Math.floor(i/2)*320; // letak kartu
            x.fillStyle=['#f3e0da','#efe6d3','#e3e8dd','#ece0ea'][i]; // warna kartu
            x.beginPath();                                   // mulai bentuk baru
            x.roundRect(X,Yy,176,296,24);                    // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
            x.fill();                                        // isi warnanya
            bs(X+88,Yy+110,62,[D,O,U,M][i]);                 // bunga di kartu
            x.fillStyle='#cbb9a6';                           // warna isi: cokelat muda
            x.fillRect(X+22,Yy+214,110,12);                  // garis nama buket
            x.fillStyle=D;                                   // warna isi: merah bata
            x.fillRect(X+22,Yy+242,76,16)                    // garis harga
          }                                                  // akhir dari: 4 kartu buket
        }else if(k===1){                                     // layar 2: cara bayar
            ['QRIS','E-wallet','Transfer','COD'].forEach((s,i)=>{ // empat cara bayar. Boleh diganti
              x.fillStyle=i===0?'#f3e0da':'#f4eee0';         // yang pertama terpilih
              x.beginPath();                                 // mulai bentuk baru
              x.roundRect(34,130+i*122,w-68,100,22);         // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
              x.fill();                                      // isi warnanya
              x.strokeStyle=D;                               // warna garis: merah bata
              x.lineWidth=6;                                 // tebal garis
              x.beginPath();                                 // mulai bentuk baru
              x.arc(80,180+i*122,17,0,7);                    // lingkaran: letak tengah dan jari jarinya
              x.stroke();                                    // gambar garisnya
              if(i===0){x.fillStyle=D;x.beginPath();x.arc(80,180,9,0,7);x.fill()} // titik tanda terpilih
              x.fillStyle=H;                                 // warna isi: biru kehijauan tua
              x.font=`700 36px ${HURUF}`;                    // tebal, ukuran, dan jenis huruf
              x.fillText(s,122,193+i*122)                    // tulis cara bayarnya
            });                                              // akhir dari: empat cara bayar
            x.fillStyle=D;                                   // warna isi: merah bata
            x.beginPath();                                   // mulai bentuk baru
            x.roundRect(34,h-150,w-68,92,46);                // tombol bayar
            x.fill();                                        // isi warnanya
            x.fillStyle='#fff';                              // warna isi: putih
            x.textAlign='center';                            // tulisan rata tengah
            x.font=`400 38px ${JUDUL}`;                      // tebal, ukuran, dan jenis huruf
            x.fillText(tr({id:'Bayar',en:'Pay'}),w/2,h-92)   // tulisan tombolnya
          }else{                                             // layar 3: status pengiriman
              // ↓ empat status dalam dua bahasa
              const S={id:['Diterima','Dirangkai','Dikirim','Sampai'],en:['Received','Arranged','On the way','Arrived']};
              tr(S).forEach((s,i)=>{         // untuk tiap status
                const Yy=170+i*150;          // tinggi barisnya
                if(i<3){x.fillStyle=i<2?D:'#e5d5c6';x.fillRect(66,Yy,8,150)} // garis penghubung
                x.fillStyle=i<3?D:'#e5d5c6'; // berwarna kalau sudah lewat
                x.beginPath();               // mulai bentuk baru
                x.arc(70,Yy,24,0,7);         // lingkaran: letak tengah dan jari jarinya
                x.fill();                    // isi warnanya
                if(i<3){                     // gambar centang kalau sudah lewat
                  x.strokeStyle='#fff';      // warna garis: putih
                  x.lineWidth=6;             // tebal garis
                  x.lineCap='round';         // ujung garis membulat
                  x.beginPath();             // mulai bentuk baru
                  x.moveTo(60,Yy);           // awal centang
                  x.lineTo(68,Yy+8);         // bawah centang
                  x.lineTo(82,Yy-8);         // ujung centang
                  x.stroke()                 // gambar garisnya
                }                            // akhir dari: gambar centang kalau sudah lewat
                x.fillStyle=i<3?H:'#b5a897'; // warna tulisannya
                x.font=`700 36px ${HURUF}`;  // tebal, ukuran, dan jenis huruf
                x.fillText(s,118,Yy+13)      // tulis statusnya
              })                             // akhir dari: untuk tiap status
        }                                    // akhir dari: layar 2
      });                                    // akhir dari: gambar layar HP, k = layar ke berapa
    const hp=ponsel(mat,ly,1.42,H);          // HP dengan layar itu
    g.add(hp)                                // pasang hp ke ruang
    const lr=layar('fl-logo',.7,.7,{r:.35}); // logo toko di dinding
    lr.position.set(.75,3.05,-2.68);         // letak lr: kanan 0,75, naik 3,05, mundur 2,68
    g.add(lr)                                // pasang lr ke ruang
    // kurir
    const mt=motor(mat,'#8a4a50',{jaket:'#7f9b82',helm:C,kotak:Y}); // motor kurir dengan kotak kiriman
    mt.scale.setScalar(1.05);               // besar mt: 1,05 kali ukuran asli
    g.add(mt);                              // pasang mt ke ruang
    const bk=bunga(bunga(new Cetak(),0,0,0,.13,'#a8505a'),.14,.02,.08,.12,C).jadi(mat); // dua bunga di kotak kiriman
    bk.position.set(-.52,1.08,0);           // letak bk: kiri 0,52, naik 1,08
    mt.add(bk)                              // taruh di motor
    const o=chandra(mat,{rompi:'#8a4a50'}); // Chandra memakai rompi toko
    o.scale.setScalar(1.05);                // besar o: 1,05 kali ukuran asli
    g.add(o)                                // pasang o ke ruang
    return {langkah({t,m,f}){               // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a1=ke(f,1),a2=ke(f,2);          // a1 = tab Tugas saya, a2 = tab Hasil
      const kb=ss(.2,1,m);                  // kemajuan merangkai buket
      bg.forEach((q,i)=>{                   // untuk tiap bunga
        const e=eio(clamp(kb*1.9-i*.085));  // masuk ke buket bergantian
        const a=t*.8+i*.6;                  // arah melayangnya
        // ↓ melayang lalu masuk ke buket
        q.m.position.set(lerp(1.35+Math.cos(a)*1.3,1.35+q.x,e),lerp(2.3+Math.sin(a*1.3)*.4,.75+q.y,e),lerp(-1.0+Math.sin(a)*.7,-1.0+q.z,e));
        q.m.rotation.set(q.z*1.2*e,t*.2*(1-e),-q.x*1.2*e);   // miring mengikuti letaknya di buket
        q.m.scale.setScalar(clamp(m*2-i*.06)*(1-a1*.0)+.001) // besar q.m, berubah mengikuti gerakan
      });                                                    // akhir dari: untuk tiap bunga
      bq.scale.setScalar(Math.max(.001,eback(m*1.3)));       // buket muncul
      hp.position.set(lerp(2.55,.15,ss(0,1,a1)),lerp(-3.2,1.36,eback(a1)),lerp(-.55,-.42,a1)); // HP naik dari bawah
      hp.position.x=lerp(.18,-.02,a2);                       // HP bergeser sedikit di tab Hasil
      hp.rotation.y=Math.sin(t*.7)*.12;                      // putar ke samping: hp
      hp.visible=a1>.02;                                     // terlihat mulai tab Tugas saya
      hp.scale.setScalar(.86);                               // besar hp: 0,86 kali ukuran asli
      ly.lukis(a2>.6?2:Math.floor(t*.45)%2)                  // ganti layar bergantian, tab Hasil menampilkan pengiriman
      const u=(t*.14)%1;                                     // kemajuan kurir
      mt.position.set(lerp(4.4,-4.2,u),0,-.12-.1);           // kurir melintas dari kanan ke kiri
      mt.rotation.y=Math.PI;                                 // putar ke samping: mt
      mt.position.y=Math.abs(Math.sin(t*13))*.02;            // motor bergetar sedikit
      mt.visible=a2>.35&&Math.abs(mt.position.x)<3.0;        // hanya terlihat di tab Hasil
      mt.scale.setScalar(1.05*ss(.35,.8,a2)+.001)            // besar mt, berubah mengikuti gerakan
      o.position.set(2.55,.02,-.75);                         // letak orang
      o.rotation.y=-.9;                                      // putar ke samping: o
      o.tangan[0].rotation.x=-1.2+Math.sin(t*4)*.25;         // tangan merangkai bunga
      o.tangan[1].rotation.x=-1.2+Math.cos(t*4)*.25          // tangan merangkai bunga
    }}                                                       // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                          // akhir dari: membangun isi ruang ini
}                                                            // akhir dari: ruang 7

// 8. Bike sharing
export const bike={               // ruang 8: penyewaan sepeda
  dind:'#b8c9cf',                 // warna dinding: biru kehijauan muda
  lant:'#6e8f86',                 // warna lantai: hijau
  kayu:'#6f8a90',                 // warna tiang kayu: biru kehijauan
  buat({g,c,n,mat,nyala,R,t:tr}){ // membangun isi ruang ini
    // pulau empat musim yang berputar
    const pl=new THREE.Group();                         // pulau bundar empat musim
    pl.position.set(-.75,.0,-1.3);                      // letak pl: kiri 0,75, mundur 1,3
    g.add(pl);                                          // pasang pl ke ruang
    const wt=['#a9c29a','#8fae7f','#d2a878','#e8ece6'], // warna tanah tiap musim: semi, panas, gugur, dingin
      wd=['#e6c2b8','#7f9b82',O,'#cfdad6'],             // warna daun tiap musim
      q=new Cetak();                                    // penampung potongan pulau
    q.sil(1.72,.22,K,0,.11,0,0,0,1.6,48); // dasar pulau: tabung merah bata: jari jari 1,72, panjang 0,22. Letak: naik 0,11
    // ↓ empat bagian tanah
    for(let i=0;i<4;i++)q.tambah(new THREE.CylinderGeometry(1.7,1.7,.08,22,1,false,i*Math.PI/2,Math.PI/2),wt[i],0,.26,0);
    // ↓ jalur sepeda: cincin abu abu yang dibentuk khusus. Letak: naik 0,29
    q.tambah(new THREE.TorusGeometry(1.28,.17,3,60),'#5d6a6c',0,.29,0,Math.PI/2,0,0,1,1,.12)
    for(let i=0;i<4;i++)for(let k=0;k<3;k++){           // tiga pohon tiap musim
      const a=i*Math.PI/2+.35+k*.42,r=.42+k%2*.36;      // arah dan jarak pohon
      const x=Math.sin(a)*r,z=Math.cos(a)*r,s=.62+k*.1; // letak dan besar pohon
      // ↓ batang pohon: tabung merah bata: jari jari .045*s, panjang .5*s. Letak: kanan kiri x, tinggi .3+.25*s, depan belakang z
      q.sil(.045*s,.5*s,K,x,.3+.25*s,z,0,0,.06*s,8)
        // ↓ daun: bola sesuai pilihan: jari jari .26*s. Letak: kanan kiri x, tinggi .3+.68*s, depan belakang z
        .bola(.26*s,wd[i],x,.3+.68*s,z,1.05,10)
        // ↓ daun: bola sesuai pilihan: jari jari .18*s. Letak: kanan kiri x+.14*s, tinggi .3+.55*s, depan belakang z+.08*s
        .bola(.18*s,wd[i],x+.14*s,.3+.55*s,z+.08*s,1,8);
      if(i===3)q.bola(.2*s,'#ffffff',x,.3+.84*s,z,.5,9) // salju di pohon musim dingin
    }                                                   // akhir dari: tiga pohon tiap musim
    pl.add(q.jadi(mat));                                // gabungkan semua potongan jadi satu benda lalu pasang
    const sp=[O,B,Y,H].map((w,i)=>{                     // empat sepeda dengan warnanya
      const b=sepeda(mat,w,.62);                        // sepedanya
      const p=tokoh(mat,{baju:[C,Y,O,G2][i],helm:w});   // pengendaranya
      p.scale.setScalar(.5);                            // besar p: 0,5 kali ukuran asli
      p.position.set(-.12,.42,0);                       // letak p: kiri 0,12, naik 0,42
      p.rotation.y=Math.PI/2;                           // putar ke samping: p
      b.add(p);                                         // dudukkan di sepeda
      p.tangan.forEach(k=>k.rotation.x=-1.0);           // tangan memegang setang
      g.add(b);                                         // pasang b ke ruang
      return b                                          // kembalikan bendanya
    })                                                  // akhir dari: empat sepeda dengan warnanya
    // jam besar
    const jm=new THREE.Group();      // jam dinding
    jm.position.set(-1.6,3.25,-2.6); // letak jm: kiri 1,6, naik 3,25, mundur 2,6
    g.add(jm);                       // pasang jm ke ruang
    // ↓ badan jam: 2 potongan: tabung biru kehijauan tua, tabung krem
    const jc=new Cetak().sil(.86,.12,H,0,0,0,Math.PI/2,0,.86,48).sil(.76,.14,C,0,0,.0,Math.PI/2,0,.76,48);
    // ↓ 12 garis angka jam
    for(let i=0;i<12;i++)jc.kotak(.045,i%3?.09:.16,.02,i%3?'#a9b9b6':O,Math.sin(i/12*6.283)*.63,Math.cos(i/12*6.283)*.63,.08,0,0,-i/12*6.283);
    jc.bola(.06,O,0,0,.1,1); // tengah jam: bola merah bata: jari jari 0,06. Letak: maju 0,1
    jm.add(jc.jadi(mat));    // gabungkan semua potongan jadi satu benda lalu pasang
    // ↓ jarum pendek: balok bersudut bulat biru kehijauan tua: lebar 0,07, tinggi 0,42, tebal 0,03. Letak: naik 0,19, lalu digabung jadi satu benda
    const j1=new Cetak().bulat(.07,.42,.03,.012,H,0,.19,0).jadi(mat),
      // ↓ jarum panjang: balok bersudut bulat merah bata: lebar 0,045, tinggi 0,6, tebal 0,03. Letak: naik 0,27, lalu digabung jadi satu benda
      j2=new Cetak().bulat(.045,.6,.03,.012,O,0,.27,0).jadi(mat);
    j1.position.z=.1;                   // letak depan belakang j1: 0,1
    j2.position.z=.13;                  // letak depan belakang j2: 0,13
    jm.add(j1,j2);                      // pasang j1, j2 ke jm
    const jl=teks('08.00',1.15,.42,H);  // jam ramai pertama. Ganti kalau hasil analisisnya berubah
    jl.position.set(0,-1.12,.05);       // letak jl: turun 1,12, maju 0,05
    jm.add(jl);                         // pasang jl ke jm
    const jl2=teks('17.00',1.15,.42,H); // jam ramai kedua
    jl2.position.copy(jl.position);     // letaknya sama dengan tulisan pertama
    jm.add(jl2)                         // pasang jl2 ke jm
    // awan, matahari, hujan
    // ↓ matahari: bola cokelat muda: jari jari 0,34, lalu digabung jadi satu benda
    const mh=new Cetak().bola(.34,Y,0,0,0,1,20).jadi(mat);
    g.add(mh);            // pasang mh ke ruang
    const aw=new Cetak(); // awan
    // ↓ gumpalan awan: bola putih: jari jari .24+R()*.12. Letak: kanan kiri (k-2)*.27, tinggi R()*.1
    for(let k=0;k<5;k++)aw.bola(.24+R()*.12,'#ffffff',(k-2)*.27,R()*.1,0,.8,10);
    const am=aw.jadi(mat);               // gabungkan awannya
    g.add(am);                           // pasang am ke ruang
    const hj=[...Array(14)].map((_,i)=>{ // 14 tetes hujan
      // ↓ satu tetes: bola biru: jari jari 0,035, lalu digabung jadi satu benda
      const m=new Cetak().bola(.035,'#8fb3c5',0,0,0,1.9,7).jadi(mat);
      g.add(m); // pasang m ke ruang
      return m  // kembalikan bendanya
    })          // akhir dari: 14 tetes hujan
    // batang tiap musim, tinggi sesuai rata rata harian
    const MS=[                                   // rata rata sewa harian tiap musim. Ganti angkanya kalau datanya berubah
      [2604,{id:'Semi',en:'Spring'},'#d9a9a0'],  // musim semi: jumlah, nama, warna
      [4992,{id:'Panas',en:'Summer'},'#7f9b82'], // musim panas: jumlah, nama, warna
      [5644,{id:'Gugur',en:'Fall'},O],           // musim gugur: jumlah, nama, warna
      [4728,{id:'Dingin',en:'Winter'},'#8fb3c5'] // musim dingin: jumlah, nama, warna
    ],                                           // akhir dari: rata rata sewa harian tiap musim
      bt=MS.map(([v,nm,w],i)=>{                  // satu batang untuk tiap musim
        // ↓ wadah dan batangnya: balok bersudut bulat sesuai pilihan: lebar 0,78, tinggi 1, tebal 0,66. Letak: naik 0,5, lalu digabung jadi satu benda
        const gg=new THREE.Group(),b=new Cetak().bulat(.78,1,.66,.03,w,0,.5,0).jadi(mat);
        gg.add(b);                                          // pasang b ke gg
        const l=teks(v.toLocaleString(tr({id:'id-ID',en:'en-US'})),.92,.32,H,{isi:.9}); // tulisan jumlahnya
        gg.add(l);                                          // pasang l ke gg
        const l2=teks(tr(nm),.76,.26,'#ffffff',{px:220});   // tulisan nama musimnya
        l2.position.set(0,.2,.34);                          // letak l2: naik 0,2, maju 0,34
        gg.add(l2);                                         // pasang l2 ke gg
        g.add(gg);                                          // pasang gg ke ruang
        return {gg,b,l,h:v/5644*2.35}                       // simpan bagiannya, 5644 = angka tertinggi
      })                                                    // akhir dari: satu batang untuk tiap musim
    const o=chandra(mat);                                   // orang bernama Chandra
    g.add(o)                                                // pasang o ke ruang
    return {langkah({t,m,f}){                               // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a1=ke(f,1),a2=ke(f,2);                          // a1 = tab Tugas saya, a2 = tab Hasil
      pl.rotation.y=-t*.12;                                 // pulau berputar
      const s=Math.max(.001,eback(m*1.2)*(1-a2));           // pulau hilang di tab Hasil
      pl.scale.setScalar(s);                                // besar pl, berubah mengikuti gerakan
      pl.visible=s>.01;                                     // kapan pl terlihat
      sp.forEach((b,i)=>{                                   // untuk tiap sepeda
        const a=t*.55+i*1.57;                               // arah sepeda di jalur
        b.position.set(-.75+Math.sin(a)*1.28*s,.3*s,-1.3+Math.cos(a)*1.28*s); // jalan mengelilingi pulau
        b.rotation.y=a;                                     // menghadap ke arah jalannya
        b.roda.forEach(r=>r.rotation.z=-t*6);               // roda berputar
        b.scale.setScalar(.62*s+.001);                      // besar b, berubah mengikuti gerakan
        b.visible=s>.02                                     // kapan b terlihat
      })                                                    // akhir dari: untuk tiap sepeda
      jm.position.y=3.25+a2*.38;                            // jam naik di tab Hasil
      jm.position.x=-1.6-a2*.55;                            // jam bergeser ke kiri di tab Hasil
      jm.scale.setScalar(Math.max(.001,eback(m*1.3-.2)*(1+a1*.08)*(1-a2*.42))); // besar jam menyesuaikan tab
      const u=(t*.16)%1,sg=(Math.floor(t*.16)%2);           // kemajuan dan giliran jam 8 atau jam 5 sore
      const jam=a1>.3?(sg?lerp(8,17,eio(clamp(u*2))):lerp(17,32,eio(clamp(u*2)))):t*.8; // jam yang ditunjukkan
      j1.rotation.z=-jam/12*6.283;                          // putar jarum pendek
      j2.rotation.z=-jam*6.283;                             // putar jarum panjang
      jl.visible=a1>.5&&a2<.2&&!sg&&u>.42;                  // tulisan 08.00 tampil saat jarumnya sampai
      jl2.visible=a1>.5&&a2<.2&&!!sg&&u>.42                 // tulisan 17.00 tampil saat jarumnya sampai
      const cu=(Math.sin(t*.4)+1)/2;                        // seberapa cerah cuacanya
      mh.position.set(1.75+Math.sin(t*.4)*.5,3.55+cu*.25,-2.3); // matahari bergerak
      mh.rotation.z=t*.3;                                   // matahari berputar
      am.position.set(1.95+Math.sin(t*.4)*-.35,3.3+Math.sin(t)*.05,-1.9); // awan bergerak
      hj.forEach((q,i)=>{                                   // untuk tiap tetes hujan
        const v=(t*1.1+i/14)%1;                             // kemajuan jatuhnya
        q.position.set(am.position.x+((i*5)%14)/14*1.2-.6,am.position.y-.2-v*1.6,-1.9); // jatuh dari awan
        q.scale.setScalar(cu<.45&&a2<.5?1-v*.4:.001)        // hujan hanya saat mendung
      })                                                    // akhir dari: untuk tiap tetes hujan
      bt.forEach((q,i)=>{                                   // untuk tiap batang musim
        const h=Math.max(.02,q.h*eo(a2*1.7-.35-.12*i));     // tinggi batang tumbuh
        q.gg.position.set(-2.08+i*.98,.02,-1.1);            // letak q.gg: kanan kiri -2.08+i*.98, naik 0,02, mundur 1,1
        q.b.scale.y=h;                                      // pasang tingginya
        q.l.position.set(0,h+.2,.1);                        // angka selalu di atas batang
        q.gg.visible=a2>.02;                                // hanya terlihat di tab Hasil
        q.l.scale.setScalar(clamp(a2*2-1,.001,1))           // angka muncul terakhir
      })                                                    // akhir dari: untuk tiap batang musim
      o.position.set(2.35,.02,-.8);                         // letak orang
      o.rotation.y=-.6;                                     // putar ke samping: o
      o.scale.setScalar(1.1);                               // besar o: 1,1 kali ukuran asli
      o.tangan[0].rotation.z=-.2-(a1*1.6)+Math.sin(t*3)*.12 // tangan menunjuk jam
    }}                                                      // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                         // akhir dari: membangun isi ruang ini
}                                                           // akhir dari: ruang 8
