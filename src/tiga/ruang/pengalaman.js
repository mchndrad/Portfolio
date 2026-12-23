// BERKAS INI: adegan 3D tiap ruang di halaman Pengalaman
// Adegan untuk halaman Pengalaman. f = babak: 0 cerita, 1 tugas, 2 hasil
import {THREE,clamp,lerp,ss,eo,eio,eback,HURUF,JUDUL} from '../inti.js' // alat dasar 3D, rumus gerakan, dan nama font
// ↓ alat pembuat benda
import {Cetak,mobil,label,teks,logo,chandra,tokoh,laptop,monitor,bingkai,papan,konveyor,ponsel,layar,gelembung,palem,taruhDiJalur,hurufGeo,plakat} from '../alat.js'
import {O,Y,C,H,B,G2,K,U,M} from './beranda.js'    // warna tema
import {PENGALAMAN} from '../../isi/pengalaman.js' // isi pengalaman, dipakai untuk papan tahun
const ke=(f,k,l=.75)=>ss(k-l,k-.1,f)               // 0 sebelum tab k dibuka, lalu jadi 1
const WB=['#7f9b82','#c9a0a0','#7d99ad','#d2b179','#8a7391','#c08a76'] // enam pilihan warna baju

// pembuka: rel berkelok, tiap tingkat satu pengalaman
export const lapisan={                   // ruang 0: rel berkelok, untuk pembuka halaman Pengalaman
  dind:'#c9a68c',                        // warna dinding: cokelat muda
  lant:'#8a6150',                        // warna lantai: merah bata
  buat({g,c,n,mat,R}){                   // membangun isi ruang ini
    const ti=[],hh=3.72,l=-2.55,rr=2.55; // daftar titik rel, tinggi total, dan batas kiri kanan
    for(let i=0;i<5;i++){                // lima tingkat, satu untuk tiap pengalaman teratas
      // ↓ tinggi tingkat, arah, titik awal, dan titik akhir rel
      const y=.3+hh*(4-i)/4.35,z=-1.35,kr=i%2===0,a=[kr?l:rr,y,z],b=[kr?rr:l,y-.07,z];
      ti.push(a,[(a[0]+b[0])/2,y-.03,z],b); // tambahkan ke daftar titik
      // ↓ papan tingkat: balok bersudut bulat merah bata: lebar 5, tinggi 0,13, tebal 0,85. Letak: tinggi y-.14, depan belakang z
      c.bulat(5.0,.13,.85,.03,'#7d574a',0,y-.14,z);
      // ↓ bantalan kayu rel: balok cokelat: lebar 0,1, tinggi 0,05, tebal 0,66. Letak: kanan kiri q*.29, tinggi y-.055, depan belakang z
      for(let q=-8;q<=8;q++)c.kotak(.1,.05,.66,'#a87a5e',q*.29,y-.055,z);
      // ↓ dua batang rel: balok cokelat muda: lebar 4,9, tinggi 0,045, tebal 0,045. Letak: tinggi y-.01, depan belakang z+s
      for(const s of[-.2,.2])c.kotak(4.9,.045,.045,'#ead0a0',0,y-.01,z+s);
      // ↓ tiang penyangga: balok merah bata: lebar 0,09, tinggi dihitung otomatis, tebal 0,09. Letak: kanan kiri x, tinggi (y-.1)/2, depan belakang z-.5
      for(const x of[-2.0,2.0])c.kotak(.09,Math.max(.2,y-.1),.09,'#7d574a',x,(y-.1)/2,z-.5)
      const p=PENGALAMAN[i],gg=new THREE.Group(); // data pengalaman dan wadah papannya
      // ↓ papan tahun: balok bersudut bulat sesuai pilihan: lebar 0,86, tinggi 0,38, tebal 0,1, lalu digabung jadi satu benda
      gg.add(new Cetak().bulat(.86,.38,.1,.05,i===0?O:C).jadi(mat));
      const t2=teks(p.tahun,.74,.32,i===0?'#ffffff':'#7d574a'); // tulisan tahunnya, otomatis dari isi/pengalaman.js
      t2.position.z=.056;                        // letak depan belakang t2: 0,056
      gg.add(t2);                                // pasang t2 ke gg
      gg.position.set((kr?-1:1)*1.7,y-.16,z+.5); // letak gg: kanan kiri (kr?-1:1)*1.7, tinggi y-.16, depan belakang z+.5
      g.add(gg)                                  // pasang gg ke ruang
      // lambang kecil tiap pengalaman
      const lb=new THREE.Group();                 // wadah lambang
      lb.position.set((kr?1:-1)*1.25,y+.0,z-.28); // letak lb: kanan kiri (kr?1:-1)*1.25, tinggi y+.0, depan belakang z-.28
      lb.scale.setScalar(.62);                    // besar lb: 0,62 kali ukuran asli
      g.add(lb);                                  // pasang lb ke ruang
      const m=new Cetak()                         // penampung potongan lambang
      if(i===0)m.bulat(.8,.5,.06,.03,H,0,.42,0)   // lambang pengalaman 1: laptop
        // ↓ layar laptop: balok hijau muda: lebar 0,7, tinggi 0,4, tebal 0,062. Letak: naik 0,42, maju 0,003
        .kotak(.7,.4,.062,'#e9f0ea',0,.42,.003)
        // ↓ papan ketik laptop, lalu lambang 2: grafik batang, lambang 3: piala
        .bulat(.8,.05,.5,.02,'#d9d3c4',0,.12,.22); else if(i===1){for(let k=0;k<4;k++)m.bulat(.17,.25+k*.17,.17,.03,[B,Y,G2,O][k],-.36+k*.24,.12+(.25+k*.17)/2,0)} else if(i===2)m.sil(.13,.22,Y,0,.2,0,0,0,.2,16)
          .sil(.05,.2,Y,0,.38,0)  // leher piala: tabung cokelat muda: jari jari 0,05, panjang 0,2. Letak: naik 0,38
          .bola(.23,Y,0,.62,0,.9) // mangkuk piala: bola cokelat muda: jari jari 0,23. Letak: naik 0,62
          // ↓ gagang piala: cincin cokelat muda: jari jari 0,12, tebal 0,03. Letak: kiri 0,24, naik 0,64
          .cincin(.12,.03,Y,-.24,.64,0)
          // ↓ gagang piala: 2 potongan: cincin cokelat muda, balok bersudut bulat krem
          .cincin(.12,.03,Y,.24,.64,0); else if(i===3)m.bulat(.62,.6,.5,.04,C,0,.34,0)
            // ↓ lubang kotak suara: balok biru kehijauan tua: lebar 0,34, tinggi 0,03, tebal 0,07. Letak: naik 0,65
            .kotak(.34,.03,.07,H,0,.65,0)
            // ↓ kertas suara, lalu lambang 5: bus
            .bulat(.3,.36,.02,.01,'#ffffff',0,.82,0); else m.add?0:m.bulat(1.1,.5,.42,.1,Y,0,.38,0)
              // ↓ jendela bus: balok biru kehijauan tua: lebar 1, tinggi 0,2, tebal 0,44. Letak: naik 0,46
              .kotak(1.0,.2,.44,'#33454d',0,.46,0)
              // ↓ roda bus: tabung abu abu gelap: jari jari 0,1, panjang 0,46. Letak: kiri 0,3, naik 0,14
              .sil(.1,.46,'#2a2422',-.3,.14,0,Math.PI/2,0,.1,12)
              // ↓ roda bus: tabung abu abu gelap: jari jari 0,1, panjang 0,46. Letak: kanan 0,3, naik 0,14
              .sil(.1,.46,'#2a2422',.3,.14,0,Math.PI/2,0,.1,12)
      if(m.g.length)lb.add(m.jadi(mat)) // pasang kalau ada isinya
    }                                   // akhir dari: lima tingkat, satu untuk tiap pengalaman teratas
    const jl=new THREE.CatmullRomCurve3(ti.map(p=>new THREE.Vector3(...p)),false,'catmullrom',.16), // jalur yang dilewati lori
      lr=[0,1,2,3].map(i=>{             // empat lori
        // ↓ bak lori: 2 potongan: balok bersudut bulat sesuai pilihan, balok cokelat tua
        const k=new Cetak().bulat(.56,.32,.44,.06,[O,B,Y,H][i],0,.27,0).kotak(.48,.04,.36,'#3a2d27',0,.42,0);
        // ↓ muatan batu: batu sesuai pilihan: besar .08+R()*.05. Letak: kanan kiri (R()-.5)*.36, naik 0,46, depan belakang (R()-.5)*.26
        for(let q=0;q<9;q++)k.batu(.08+R()*.05,[Y,C,G2][q%3],(R()-.5)*.36,.46,(R()-.5)*.26,R()*6);
        for(const a of[-.17,.17])for(const z of[-.2,.2])k.sil(.075,.05,'#2a2422',a,.075,z,Math.PI/2); // empat roda
        const m=k.jadi(mat);       // gabungkan lorinya
        g.add(m);                  // pasang m ke ruang
        return m                   // kembalikan bendanya
      })                           // akhir dari: empat lori
    return {langkah({t,m}){        // gerakan di ruang ini, dijalankan tiap bingkai gambar
      lr.forEach((q,i)=>{          // untuk tiap lori
        const u=(t*.045+i/4)%1;    // kemajuan lori, 0,045 = kecepatannya
        taruhDiJalur(q,jl,u,-.01); // jalan mengikuti rel
        q.rotation.z*=.6;          // miringnya dikurangi supaya halus
        q.scale.setScalar((ss(0,.03,u)*ss(1,.97,u)+.001)*m+.001) // muncul dan hilang di ujung rel
      })                           // akhir dari: untuk tiap lori
    }}                             // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                // akhir dari: membangun isi ruang ini
}                                  // akhir dari: ruang 0

// 1. Asah 2026: kelas dan kerja tim
export const asah={         // ruang 1: Asah, kelas dan kerja tim
  dind:'#b9ccc6',           // warna dinding: hijau muda
  lant:'#8a7a6a',           // warna lantai: cokelat
  buat({g,c,n,mat,R,t:tr}){ // membangun isi ruang ini
    // papan tulis: titik data lalu garis regresi
    // ↓ bingkai papan tulis: balok bersudut bulat merah bata: lebar 3,5, tinggi 1,95, tebal 0,1. Letak: kiri 1, naik 3,05, mundur 2,74
    c.bulat(3.5,1.95,.1,.05,K,-1.0,3.05,-2.74);
    const T=[...Array(26)].map((_,i)=>{const x=R();return [x,clamp(.2+.6*x+(R()-.5)*.26)]}); // 26 titik data yang arahnya naik
    const pt=papan(3.3,1.75,900,(x,w,h,k,c2)=>{        // gambar papan tulis: k = kemajuan titik, c2 = jumlah centang
      x.fillStyle='#fbf8ef';                           // warna isi: putih
      x.fillRect(0,0,w,h);                             // kotak berwarna: kiri, atas, lebar, tinggi
      x.strokeStyle='#8fa3a0';                         // warna garis: abu abu
      x.lineWidth=5;                                   // tebal garis
      x.beginPath();                                   // mulai bentuk baru
      x.moveTo(60,30);                                 // mulai dari atas sumbu tegak
      x.lineTo(60,h-50);                               // turun ke sudut
      x.lineTo(w*.6,h-50);                             // ke ujung sumbu datar
      x.stroke();                                      // gambar garisnya
      T.forEach(([a,b],i)=>{                           // untuk tiap titik data
        if(i/T.length>k*1.4)return;                    // belum gilirannya
        x.fillStyle=i%3?B:O;                           // warna titik
        x.beginPath();                                 // mulai bentuk baru
        x.arc(70+a*w*.5,h-60-b*(h-110),10,0,7);        // lingkaran titik
        x.fill()                                       // isi warnanya
      });                                              // akhir dari: untuk tiap titik data
      const g2=clamp(k*1.8-.8);                        // kemajuan garis tren
      if(g2>0){                                        // setelah titiknya cukup
        x.strokeStyle=O;                               // warna garis: merah bata
        x.lineWidth=8;                                 // tebal garis
        x.lineCap='round';                             // ujung garis membulat
        x.beginPath();                                 // mulai bentuk baru
        x.moveTo(80,h-150);                            // awal garis tren
        x.lineTo(lerp(80,w*.57,g2),lerp(h-150,80,g2)); // tarik sesuai kemajuannya
        x.stroke()                                     // gambar garisnya
      }                                                // akhir dari: setelah titiknya cukup
      for(let i=0;i<7;i++){                            // 7 baris daftar tugas
        const X=w*.68,Yy=36+i*62;                      // letak barisnya
        x.strokeStyle=H;                               // warna garis: biru kehijauan tua
        x.lineWidth=5;                                 // tebal garis
        x.beginPath();                                 // mulai bentuk baru
        x.roundRect(X,Yy,36,36,8);                     // kotak centang
        x.stroke();                                    // gambar garisnya
        x.fillStyle='#c5cfca';                         // warna isi: abu abu terang
        x.fillRect(X+56,Yy+12,w*.18-(i%3)*18,12);      // garis tulisan tugas
        if(i<c2){                                      // kalau tugasnya sudah selesai
          x.strokeStyle=O;                             // warna garis: merah bata
          x.lineWidth=8;                               // tebal garis
          x.lineJoin=x.lineCap='round';                // ujung garis membulat
          x.beginPath();                               // mulai bentuk baru
          x.moveTo(X+7,Yy+18);                         // awal centang
          x.lineTo(X+16,Yy+28);                        // bawah centang
          x.lineTo(X+36,Yy-2);                         // ujung centang
          x.stroke()                                   // gambar garisnya
        }                                              // akhir dari: kalau tugasnya sudah selesai
      }                                                // akhir dari: 7 baris daftar tugas
    });                                                // akhir dari: gambar papan tulis
    pt.position.set(-1.0,3.05,-2.68);                  // letak pt: kiri 1, naik 3,05, mundur 2,68
    g.add(pt)                                          // pasang pt ke ruang
    // meja bundar dan enam orang
    // ↓ daun meja bundar: tabung cokelat: jari jari 1,5, panjang 0,1. Letak: kanan 0,1, naik 0,82, mundur 1,25
    c.sil(1.5,.1,'#b98868',.1,.82,-1.25,0,0,1.5,46)
      // ↓ kaki meja: tabung merah bata: jari jari 0,16, panjang 0,8. Letak: kanan 0,1, naik 0,4, mundur 1,25
      .sil(.16,.8,K,.1,.4,-1.25,0,0,.3,18)
      // ↓ alas meja: tabung merah bata: jari jari 0,7, panjang 0,06. Letak: kanan 0,1, naik 0,03, mundur 1,25
      .sil(.7,.06,K,.1,.03,-1.25,0,0,.7,30)
    // ↓ warna baju lima teman satu tim
    const op=[{baju:'#7f9b82'},{baju:'#c9a0a0',jilbab:'#8a7391'},{baju:'#7d99ad'},{baju:'#d2b179'},{baju:'#8a7391'}],
      tm=op.map((o,i)=>{   // untuk tiap orang
        const p=tokoh(mat,{celana:['#33454d','#5a4a52'][i%2],...o}); // buat orangnya
        g.add(p);          // pasang p ke ruang
        return p           // kembalikan bendanya
      });                  // akhir dari: untuk tiap orang
    tm.push(chandra(mat)); // Chandra jadi orang keenam
    g.add(tm[5]);          // pasang Chandra
    // ↓ letak dan arah hadap tiap orang
    const ps=[[-1.75,-1.55,1.1],[-.95,-2.25,.5],[.1,-2.42,0],[1.15,-2.25,-.5],[1.95,-1.5,-1.1],[2.5,-.5,-.7]];
    tm.forEach((p,i)=>{                    // untuk tiap orang
      p.position.set(ps[i][0],0,ps[i][1]); // letak p: kanan kiri ps[i][0], depan belakang ps[i][1]
      p.rotation.y=ps[i][2];               // putar ke samping: p
      p.scale.setScalar(1.05)              // besar p: 1,05 kali ukuran asli
    })                                     // akhir dari: untuk tiap orang
    // ↓ empat laptop: letak dan arahnya
    const lp=[[-.75,-1.1,.9],[-.15,-1.65,.25],[.75,-1.55,-.5],[.95,-.95,-1.0]].map(([x,z,r],i)=>{
      // ↓ laptop berisi gambar proyek. Gambarnya ada di public/gambar
      const l=laptop(mat,['mbah-chat','tp-moda','se-model','kr-roc'][i],.42);
      l.position.set(x,.87,z); // letak l: kanan kiri x, naik 0,87, depan belakang z
      l.rotation.y=r+Math.PI;  // putar ke samping: l
      g.add(l);                // pasang l ke ruang
      return l                 // kembalikan bendanya
    });                        // akhir dari: empat laptop
    c.sil(.07,.13,O,.2,.94,-.7,0,0,.06,14).sil(.07,.13,C,-.45,.94,-.62,0,0,.06,14) // dua cangkir di meja
    // dashboard dan medali
    const mo=monitor(mat,null,2.0,1.2,H);               // monitor dashboard
    const ds=papan(2.0,1.2,520,(x,w,h,q)=>{             // gambar dashboard, q = menu yang terpilih
      x.fillStyle='#fbf8ef';                            // warna isi: putih
      x.fillRect(0,0,w,h);                              // kotak berwarna: kiri, atas, lebar, tinggi
      x.fillStyle=H;                                    // warna isi: biru kehijauan tua
      x.fillRect(0,0,86,h);                             // menu di sisi kiri
      for(let i=0;i<4;i++){                             // empat tombol menu
        x.fillStyle=i===q%4?Y:'#5f8f92';                // yang terpilih berwarna kuning
        x.beginPath();                                  // mulai bentuk baru
        x.roundRect(22,30+i*66,42,42,10);               // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
        x.fill()                                        // isi warnanya
      }                                                 // akhir dari: empat tombol menu
      for(let i=0;i<3;i++){                             // tiga kotak ringkasan
        x.fillStyle=['#f3ddd3','#e4ecdf','#f3e7cb'][i]; // warna kotak
        x.beginPath();                                  // mulai bentuk baru
        x.roundRect(108+i*134,26,120,74,14);            // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
        x.fill();                                       // isi warnanya
        x.fillStyle=[O,'#7f9b82','#b8934f'][i];         // warna angkanya
        x.fillRect(126+i*134,60,66,18)                  // garis angkanya
      }                                                 // akhir dari: tiga kotak ringkasan
      for(let i=0;i<8;i++){                             // 8 batang grafik
        const b=.35+.6*Math.abs(Math.sin(i*1.3+q*.6));  // tinggi batang berubah
        x.fillStyle=i%2?B:O;                            // warna selang seling
        x.beginPath();                                  // mulai bentuk baru
        x.roundRect(116+i*49,h-22-b*160,32,b*160,8);    // satu batang
        x.fill()                                        // isi warnanya
      }                                                 // akhir dari: 8 batang grafik
    });                                                 // akhir dari: gambar dashboard, q = menu yang terpilih
    ds.position.z=.06;                                  // letak depan belakang ds: 0,06
    mo.add(ds);                                         // pasang ds ke mo
    g.add(mo)                                           // pasang mo ke ruang
    const md=new THREE.Group();                         // medali
    md.add(new Cetak()                                  // benda baru yang disusun dari potongan di bawah ini
      // ↓ pita medali: balok merah bata: lebar 0,2, tinggi 0,7, tebal 0,03. Letak: kiri 0,12, naik 0,62
      .kotak(.2,.7,.03,O,-.12,.62,0,0,0,.22)
      // ↓ pita medali: balok biru kehijauan: lebar 0,2, tinggi 0,7, tebal 0,03. Letak: kanan 0,12, naik 0,62
      .kotak(.2,.7,.03,B,.12,.62,0,0,0,-.22)
      // ↓ badan medali: tabung cokelat muda yang dibentuk khusus
      .tambah(new THREE.CylinderGeometry(.42,.42,.1,34),Y,0,0,0,Math.PI/2)
      .cincin(.36,.035,C,0,0,.05)                      // tepi medali: cincin krem: jari jari 0,36, tebal 0,035. Letak: maju 0,05
      .jadi(mat));                                     // gabungkan semua potongan jadi satu benda
    const l7=teks('7/7',.56,.34,H);                    // tulisan di medali. Ganti kalau hasilnya berubah
    l7.position.z=.06;                                 // letak depan belakang l7: 0,06
    md.add(l7);                                        // pasang l7 ke md
    g.add(md)                                          // pasang md ke ruang
    const pk=plakat(mat,['lg-asah'],1.86,.82);         // papan logo Asah: nama gambar, lebar, tinggi
    g.add(pk)                                          // pasang pk ke ruang
    return {langkah({t,m,f}){                          // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a1=ke(f,1),a2=ke(f,2);                     // a1 = tab Tugas saya, a2 = tab Hasil
      pk.position.set(1.95,lerp(3.2,6,eo(a1)),-2.25);  // papan logo naik keluar setelah tab Cerita
      pk.rotation.z=Math.sin(t*1.1)*.018;              // papan logo bergoyang
      pk.visible=a1<.98;                               // hanya terlihat di tab Cerita
      pt.lukis(Math.round(clamp(m*1.05)*30)/30,Math.round(a1*7)); // gambar titik, garis, dan centang bergantian
      tm.forEach((p,i)=>{                              // untuk tiap orang
        p.position.y=Math.sin(t*1.6+i)*.012;           // bernapas naik turun
        p.tangan[0].rotation.x=-1.05+Math.sin(t*(5+i*.4)+i)*.14; // tangan kanan mengetik
        p.tangan[1].rotation.x=-1.05+Math.cos(t*(5+i*.3)+i)*.14; // tangan kiri mengetik
        p.rotation.y=ps[i][2]+Math.sin(t*.7+i*1.4)*.12 // menoleh pelan
      });                                              // akhir dari: untuk tiap orang
      const c6=tm[5];                                  // Chandra
      c6.tangan[1].rotation.z=.16+Math.max(0,Math.sin(t*.9))*2.0*(1-a1); // melambai di tab Cerita
      c6.tangan[1].rotation.x=-.3;                     // miring ke depan atau belakang: c6.tangan[1]
      c6.rotation.y=-.75                               // putar ke samping: c6
      mo.position.set(1.9,lerp(6,3.25,eo(a2)),-2.3);   // monitor turun dari atas saat tab Hasil
      mo.visible=a2>.02;                               // hanya terlihat di tab Hasil
      ds.lukis(Math.floor(t*.7)%4);                    // menu berganti sendiri
      md.position.set(1.95,lerp(6,3.2,eback(a1*(1-a2))),-1.9); // medali turun saat tab Tugas saya
      md.visible=a1>.02&&a2<.98;                       // hanya terlihat di tab Tugas saya
      md.rotation.y=Math.sin(t*1.4)*.5;                // medali berputar bolak balik
      lp.forEach((l,i)=>l.position.y=.87)              // laptop tetap di meja
    }}                                                 // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                    // akhir dari: membangun isi ruang ini
}                                                      // akhir dari: ruang 1

// 2. ID/X Partners: data mentah masuk corong, keluar rapi, lalu dipresentasikan
export const idx={                // ruang 2: ID/X Partners
  dind:'#c6bfae',                 // warna dinding: cokelat muda
  lant:'#7b6f6a',                 // warna lantai: abu abu
  buat({g,c,n,mat,nyala,R,t:tr}){ // membangun isi ruang ini
    const mc=new THREE.Group();   // mesin pengolah data
    g.add(mc);                    // pasang mc ke ruang
    const q=new Cetak();          // penampung potongan mesin
    // ↓ corong di atas mesin: tabung merah bata yang dibentuk khusus. Letak: naik 3,05
    q.tambah(new THREE.CylinderGeometry(1.0,.3,.95,4,1,true),O,0,3.05,0,0,Math.PI/4)
      // ↓ badan mesin: balok bersudut bulat biru kehijauan tua: lebar 1,5, tinggi 1,35, tebal 1,2. Letak: naik 1,95
      .bulat(1.5,1.35,1.2,.12,H,0,1.95,0)
      // ↓ panel depan: balok bersudut bulat krem: lebar 1,2, tinggi 0,5, tebal 0,06. Letak: naik 2,05, maju 0,61
      .bulat(1.2,.5,.06,.06,C,0,2.05,.61)
      // ↓ mulut keluar: balok bersudut bulat biru kehijauan: lebar 0,7, tinggi 0,4, tebal 0,7. Letak: naik 1,12
      .bulat(.7,.4,.7,.05,B,0,1.12,0);
    // ↓ empat kaki mesin: balok merah bata: lebar 0,1, tinggi 1,3, tebal 0,1. Letak: kanan kiri x, naik 0,65, depan belakang z
    for(const x of[-.55,.55])for(const z of[-.42,.42])q.kotak(.1,1.3,.1,K,x,.65,z);
    // ↓ bahan yang terlihat dari dua sisi
    mc.add(q.jadi(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.75,side:2})));
    mc.position.set(-1.35,0,-1.55);        // letak mc: kiri 1,35, mundur 1,55
    const jr=[0,1,2].map(i=>{              // tiga jarum penunjuk
      const m=new Cetak()                  // muka penunjuk
        .tambah(new THREE.CylinderGeometry(.14,.14,.03,20),[Y,'#7fae8c',O][i],0,0,0,Math.PI/2) // lingkaran berwarna
        .jadi(mat);                        // gabungkan semua potongan jadi satu benda
      m.position.set(-.38+i*.38,2.05,.65); // letak muka penunjuk
      mc.add(m);                           // pasang m ke mc
      // ↓ jarum: balok biru kehijauan tua: lebar 0,02, tinggi 0,11, tebal 0,02. Letak: naik 0,05, lalu digabung jadi satu benda
      const j=new Cetak().kotak(.02,.11,.02,H,0,.05,0).jadi(mat);
      j.position.set(-.38+i*.38,2.05,.675); // letak jarum
      mc.add(j);                            // pasang j ke mc
      return j                              // kembalikan bendanya
    })                                      // akhir dari: tiga jarum penunjuk
    const rw=[...Array(16)].map((_,i)=>{    // 16 batu data mentah
      // ↓ satu batu: batu sesuai pilihan: besar .14+R()*.05, lalu digabung jadi satu benda
      const m=new Cetak().batu(.14+R()*.05,['#9b8f83','#b3a28d','#857a72',Y][i%4],0,0,0,i,.9).jadi(mat);
      g.add(m);                          // pasang m ke ruang
      return {m,s:R()*6}                 // simpan batu dan arahnya
    })                                   // akhir dari: 16 batu data mentah
    konveyor(c,-1.9,1.2,.48,-1.55,.6,H); // ban berjalan
    const rp=[...Array(7)].map((_,i)=>{  // tujuh kotak data yang sudah rapi
      // ↓ satu kotak: balok bersudut bulat sesuai pilihan: lebar 0,27, tinggi 0,27, tebal 0,27. Letak: naik 0,14, lalu digabung jadi satu benda
      const m=new Cetak().bulat(.27,.27,.27,.04,[Y,G2,C][i%3],0,.14,0).jadi(mat);
      g.add(m); // pasang m ke ruang
      return m  // kembalikan bendanya
    })          // akhir dari: tujuh kotak data yang sudah rapi
    // tiga model diadu
    // ↓ tiga model, akurasinya, dan warnanya. Ganti kalau angkanya berubah
    const hs=[['Logistic',.66,O],['Forest',.616,B],['Tree',.613,G2]],
      tb=hs.map(([nm,v,w],i)=>{ // satu menara untuk tiap model
        // ↓ wadah dan menaranya: balok bersudut bulat sesuai pilihan: lebar 0,7, tinggi 1, tebal 0,6. Letak: naik 0,5, lalu digabung jadi satu benda
        const gg=new THREE.Group(),b=new Cetak().bulat(.7,1,.6,.04,w,0,.5,0).jadi(mat);
        gg.add(b);                                     // pasang b ke gg
        const l=teks(Math.round(v*100)+'%',.72,.32,H); // tulisan akurasi dalam persen
        gg.add(l);                                     // pasang l ke gg
        const l2=teks(nm,.66,.22,i===2?H:'#ffffff',{px:220}); // nama model
        l2.position.set(0,.16,.31);                    // letak l2: naik 0,16, maju 0,31
        gg.add(l2);                                    // pasang l2 ke gg
        g.add(gg);                                     // pasang gg ke ruang
        return {gg,b,l,h:lerp(.6,2.3,(v-.55)/.12)}     // simpan bagiannya, tinggi menara mengikuti akurasi
      });                                              // akhir dari: satu menara untuk tiap model
    // ↓ mahkota: 6 ujung lancip
    const mk=[0,1,2,3,4,5].reduce((c,i)=>c.kerucut(.085,.24,Y,Math.cos(i*1.047)*.19,.2,Math.sin(i*1.047)*.19,8)
      // ↓ dan 6 permata
      .bola(.035,O,Math.cos(i*1.047)*.19,.33,Math.sin(i*1.047)*.19,1,8),new Cetak().sil(.24,.14,Y,0,.05,0,0,0,.26,22))
      .jadi(mat); // gabungkan mahkotanya
    g.add(mk)     // pasang mk ke ruang
    // layar presentasi
    const pr=new THREE.Group(); // layar presentasi
    // ↓ kain layar dan tiangnya: 2 potongan: balok bersudut bulat putih, tabung merah bata, lalu digabung jadi satu benda
    pr.add(new Cetak().bulat(3.4,2.15,.08,.05,'#ffffff').sil(.05,3.6,K,0,1.12,.02,0,Math.PI/2,.05,12).jadi(mat));
    const ly=layar('kr-koefisien',3.1,1.9,{r:.02}); // gambar di layar, dari public/gambar/kr-koefisien.webp
    ly.position.z=.05;                              // letak depan belakang ly: 0,05
    pr.add(ly);                                     // pasang ly ke pr
    g.add(pr)                                       // pasang pr ke ruang
    const o=chandra(mat);                           // orang bernama Chandra
    o.scale.setScalar(1.15);                        // besar o: 1,15 kali ukuran asli
    g.add(o);                                       // pasang o ke ruang
    // ↓ tongkat penunjuk: tabung merah bata: jari jari 0,018, panjang 0,95. Letak: turun 0,8, lalu digabung jadi satu benda
    const tk=new Cetak().sil(.018,.95,K,0,-.8,0).jadi(mat);
    o.tangan[0].add(tk);                                    // pegang dengan tangan kanan
    const pn=[0,1,2].map(i=>{                               // tiga orang yang menonton
      const p=tokoh(mat,{baju:WB[i+1],celana:'#33454d',...(i===1?{jilbab:M}:{})}); // warna baju dan jilbab
      p.scale.setScalar(.92);                               // besar p: 0,92 kali ukuran asli
      g.add(p);                                             // pasang p ke ruang
      return p                                              // kembalikan bendanya
    })                                                      // akhir dari: tiga orang yang menonton
    const pk=plakat(mat,['lg-idx','lg-rakamin'],2.5,.56);   // papan logo ID/X dan Rakamin
    g.add(pk)                                               // pasang pk ke ruang
    return {langkah({t,m,f}){                               // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a1=ke(f,1),a2=ke(f,2),k=1-a2;                   // a1 = tab Tugas saya, a2 = tab Hasil, k = kebalikan a2
      pk.position.set(1.4,lerp(3.42,6,eo(a2)),-2.25);       // papan logo naik keluar di tab Hasil
      pk.rotation.z=Math.sin(t*1.1)*.014;                   // papan logo bergoyang
      pk.visible=a2<.98;                                    // sembunyi di tab Hasil
      mc.scale.setScalar(Math.max(.001,eback(m*1.2)*(1-a2))); // mesin mengecil di tab Hasil
      mc.visible=a2<.98;                                    // sembunyi di tab Hasil
      mc.position.x=-1.35;                                  // letak kanan kiri mc: -1,35
      mc.rotation.z=Math.sin(t*14)*.006;                    // mesin bergetar
      jr.forEach((j,i)=>j.rotation.z=Math.sin(t*(2+i)+i)*1.1) // jarum bergerak
      rw.forEach(({m:q,s},i)=>{                             // untuk tiap batu
        const u=(t*.2+i/16)%1;                              // kemajuan jatuhnya
        q.position.set(-1.35+Math.sin(s)*lerp(1.0,.12,u),lerp(5.1,2.95,u*u),-1.55+Math.cos(s)*lerp(.6,.1,u)); // jatuh ke corong
        q.rotation.set(t+s,t*1.3+s,0);                      // sambil berputar
        q.scale.setScalar(ss(0,.1,u)*ss(1,.93,u)*k*m+.001)  // muncul dan hilang halus
      });                                                   // akhir dari: untuk tiap batu
      rp.forEach((q,i)=>{                                   // untuk tiap kotak
        const u=(t*.12+i/7)%1;                              // kemajuan di ban
        q.position.set(lerp(-1.35,1.15,u),.55,-1.55);       // berjalan di ban
        q.scale.setScalar(ss(.02,.12,u)*ss(1,.94,u)*k*m+.001); // muncul dan hilang di ujung
        q.rotation.y=0                                      // putar ke samping: q
      })                                                    // akhir dari: untuk tiap kotak
      tb.forEach((q,i)=>{                                   // untuk tiap menara model
        const e=a1*k,h=Math.max(.02,q.h*eo(e*1.3-.12*i));   // tingginya tumbuh
        q.gg.position.set(.95+i*.82,.02,-.62);              // letak q.gg: kanan kiri .95+i*.82, naik 0,02, mundur 0,62
        q.b.scale.y=h;                                      // pasang tingginya
        q.l.position.set(0,h+.2,.1);                        // angka selalu di atas menara
        q.gg.visible=e>.02                                  // hanya terlihat di tab Tugas saya
      });                                                   // akhir dari: untuk tiap menara model
      mk.position.set(.95,tb[0].h*eo(a1*1.3)+.45+Math.sin(t*2)*.03,-.62); // mahkota di atas model terbaik
      mk.rotation.y=t;                                      // mahkota berputar
      mk.scale.setScalar(Math.max(.001,eback(a1*1.5-.6)*k)) // muncul setelah menaranya
      pr.position.set(-.55,lerp(6.4,2.75,eo(a2)),-2.3);     // layar turun saat tab Hasil
      pr.visible=a2>.02;                                    // hanya terlihat di tab Hasil
      o.position.set(lerp(lerp(.75,.1,a1),1.9,a2),.02,lerp(-.35,-1.35,a2)); // letak orang di tiap tab
      o.rotation.y=lerp(-.5,-.35,a2);                       // arah hadapnya
      o.tangan[0].rotation.z=-.16-a2*1.75+Math.sin(t*1.3)*.08*a2; // menunjuk layar di tab Hasil
      tk.visible=a2>.3;                                     // tongkat hanya di tab Hasil
      o.tangan[1].rotation.x=-.5-Math.sin(t*3)*.2;          // tangan bergerak saat menjelaskan
      pn.forEach((p,i)=>{                                   // untuk tiap penonton
        p.position.set(-2.1+i*1.05,.0,-.35);                // letak p: kanan kiri -2.1+i*1.05, mundur 0,35
        p.rotation.y=Math.PI-.15*(i-1);                     // menghadap ke layar
        p.scale.setScalar(.92*Math.max(.001,eback(a2*1.6-.5-.12*i))) // muncul bergantian di tab Hasil
      })                                                    // akhir dari: untuk tiap penonton
    }}                                                      // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                         // akhir dari: membangun isi ruang ini
}                                                           // akhir dari: ruang 2

// 3. HIMTI CUP: pertandingan di lapangan kecil
export const himti={              // ruang 3: HIMTI CUP, lapangan futsal kecil
  dind:'#a9c4cc',                 // warna dinding: biru kehijauan muda
  lant:'#7f9b7b',                 // warna lantai: hijau
  polos:true,                     // tanpa tiang kayu di dinding
  lampu:[-2.4,2.75],              // letak lampu gantung dari kiri ke kanan
  buat({g,c,n,mat,nyala,R,t:tr}){ // membangun isi ruang ini
    // ↓ rumput lapangan: balok bersudut bulat hijau: lebar 5,7, tinggi 0,12, tebal 2,15. Letak: naik 0,06, mundur 1,15
    c.bulat(5.7,.12,2.15,.03,'#8fb08a',0,.06,-1.15);
    // ↓ garis rumput yang lebih terang: balok hijau: lebar 0,95, tinggi 0,122, tebal 2,14. Letak: kanan kiri -2.37+i*.95+.0, naik 0,062, mundur 1,15
    for(let i=0;i<6;i+=2)c.kotak(.95,.122,2.14,'#9dbc97',-2.37+i*.95+.0,.062,-1.15);
    const gs=(w,d,x,z)=>c.kotak(w,.005,d,'#f7f5ee',x,.127,z); // membuat garis putih lapangan
    gs(5.4,.035,0,-.16);      // garis samping belakang
    gs(5.4,.035,0,-2.14);     // garis samping depan
    gs(.035,2.0,-2.68,-1.15); // garis ujung kiri
    gs(.035,2.0,2.68,-1.15);  // garis ujung kanan
    gs(.035,2.0,0,-1.15);     // garis tengah
    // ↓ lingkaran tengah: cincin putih yang dibentuk khusus. Letak: naik 0,127, mundur 1,15
    c.tambah(new THREE.TorusGeometry(.46,.018,4,40),'#f7f5ee',0,.127,-1.15,Math.PI/2,0,0,1,1,.2)
    for(const s of[-1,1]){ // gawang kiri dan kanan
      const x=s*2.72;      // letak gawang
      // ↓ tiang gawang: tabung putih: jari jari 0,03, panjang 0,78. Letak: kanan kiri x, naik 0,5, mundur 0,75
      c.sil(.03,.78,'#ffffff',x,.5,-.75)
        // ↓ tiang gawang: tabung putih: jari jari 0,03, panjang 0,78. Letak: kanan kiri x, naik 0,5, mundur 1,55
        .sil(.03,.78,'#ffffff',x,.5,-1.55)
        // ↓ palang gawang: tabung putih: jari jari 0,03, panjang 0,86. Letak: kanan kiri x, naik 0,89, mundur 1,15
        .sil(.03,.86,'#ffffff',x,.89,-1.15,Math.PI/2);
      // ↓ jaring gawang: tabung hijau muda: jari jari 0,008, panjang 0,78. Letak: kanan kiri x+s*.12, naik 0,5, depan belakang -.8-i*.175
      for(let i=0;i<5;i++)c.sil(.008,.78,'#e9efe9',x+s*.12,.5,-.8-i*.175)
    } // akhir dari: gawang kiri dan kanan
    // tribun penonton
    // ↓ tiga undakan tribun: balok bersudut bulat sesuai pilihan: lebar 5,8, tinggi 0,32, tebal 0,5. Letak: tinggi .5+b*.34, depan belakang dihitung
    for(let b=0;b<3;b++)c.bulat(5.8,.32,.5,.03,['#6f8a90','#7f9aa0','#8faab0'][b],0,.5+b*.34,-2.52-b*.0+(-.12*b));
    const pn=[...Array(33)].map((_,i)=>{ // 33 penonton
      const b=Math.floor(i/11),          // baris tempat duduknya
        w=WB[i%6],                       // warna bajunya
        m=new Cetak()                    // penampung potongan benda
          // ↓ badan: balok bersudut bulat sesuai pilihan: lebar 0,2, tinggi 0,26, tebal 0,16. Letak: naik 0,13
          .bulat(.2,.26,.16,.06,w,0,.13,0)
          .bola(.095,'#d9a077',0,.35,0) // kepala: bola cokelat muda: jari jari 0,095. Letak: naik 0,35
          // ↓ rambut: bola sesuai pilihan: jari jari 0,1. Letak: naik 0,385, mundur 0,015
          .bola(.1,i%3?'#1d1b1f':'#8a7391',0,.385,-.015,.75)
          .jadi(mat);                                       // gabungkan semua potongan jadi satu benda
      m.position.set(-2.6+(i%11)*.52,.66+b*.34,-2.5-b*.12); // letak duduknya
      m.y0=m.position.y;                                    // ingat tingginya
      g.add(m);                                             // pasang m ke ruang
      return m                                              // kembalikan bendanya
    })                                                      // akhir dari: 33 penonton
    // papan skor
    // ↓ papan skor: balok bersudut bulat biru kehijauan tua: lebar 3,1, tinggi 1,15, tebal 0,12. Letak: naik 3,45, mundur 2,75
    c.bulat(3.1,1.15,.12,.07,H,0,3.45,-2.75);
    const sk=papan(2.95,1.02,760,(x,w,h,a,b,s)=>{ // gambar papan skor: a dan b = skor, s = waktu
      x.textAlign='center';                       // tulisan rata tengah
      x.fillStyle=Y;                              // warna isi: cokelat muda
      x.font=`400 58px ${JUDUL}`;                 // tebal, ukuran, dan jenis huruf
      x.fillText('HIMTI CUP 2025',w/2,72);        // tulisan di papan skor. Ganti kalau nama acaranya berubah
      x.fillStyle='#ffffff';                      // warna isi: putih
      x.font=`400 118px ${JUDUL}`;                // tebal, ukuran, dan jenis huruf
      x.fillText(a,w*.24,206);                    // skor kiri
      x.fillText(b,w*.76,206);                    // skor kanan
      x.font=`400 74px ${JUDUL}`;                 // tebal, ukuran, dan jenis huruf
      x.fillStyle='#f0b98f';                      // warna isi: cokelat muda
      x.fillText(s,w/2,192)                       // waktu pertandingan
    });                                           // akhir dari: gambar papan skor
    sk.position.set(0,3.45,-2.68);                // letak sk: naik 3,45, mundur 2,68
    g.add(sk);                                    // pasang sk ke ruang
    // ↓ gantungan papan skor: tabung biru kehijauan tua: jari jari 0,02, panjang 0,5. Letak: kanan kiri x, naik 4,25, mundur 2,75
    for(const x of[-1.4,1.4])c.sil(.02,.5,H,x,4.25,-2.75,0,0,.02,6)
    // ↓ untaian bendera segitiga
    for(let i=0;i<19;i++)c.tambah(new THREE.ConeGeometry(.12,.24,3),[O,Y,C,B][i%4],-2.9+i*.322,4.18-Math.sin((i%6)/6*Math.PI)*.16,-1.9,Math.PI,0,0,1,1,.3)
    // pemain dan bola
    const pm=[...Array(6)].map((_,i)=>{                  // enam pemain, tiga di tiap tim
      const p=tokoh(mat,{baju:i<3?O:B,celana:i<3?C:H,rambut:['#1d1b1f','#3a2d27'][i%2]}); // warna baju, celana, dan rambut
      p.scale.setScalar(.62);                            // besar p: 0,62 kali ukuran asli
      g.add(p);                                          // pasang p ke ruang
      return p                                           // kembalikan bendanya
    });                                                  // akhir dari: enam pemain, tiga di tiap tim
    const bl=new Cetak().bola(.11,'#ffffff',0,0,0,1,16); // bola: bola putih: jari jari 0,11
    for(let i=0;i<8;i++){                                // delapan titik di bola
      const a=i*2.4,y=1-i/3.5,r=Math.sqrt(Math.max(0,1-y*y)); // letak titiknya
      // ↓ satu titik: bola biru kehijauan tua: jari jari 0,035. Letak: kanan kiri dihitung, tinggi y*.09, depan belakang dihitung
      bl.bola(.035,H,Math.cos(a)*r*.09,y*.09,Math.sin(a)*r*.09,1,6)
    }                      // akhir dari: delapan titik di bola
    const bm=bl.jadi(mat); // gabungkan bolanya
    g.add(bm)              // pasang bm ke ruang
    // koordinator lapangan
    const o=chandra(mat,{rompi:Y,topi:O}); // Chandra memakai rompi dan topi panitia
    o.scale.setScalar(1.12);               // besar o: 1,12 kali ukuran asli
    g.add(o);                              // pasang o ke ruang
    const cb=new Cetak()                   // papan jepit
      .bulat(.36,.48,.04,.02,K)            // papan: balok bersudut bulat merah bata: lebar 0,36, tinggi 0,48, tebal 0,04
      .kotak(.3,.4,.045,'#ffffff')         // kertas: balok putih: lebar 0,3, tinggi 0,4, tebal 0,045
      .kotak(.2,.025,.05,B,0,.1) // baris tulisan: balok biru kehijauan: lebar 0,2, tinggi 0,025, tebal 0,05. Letak: naik 0,1
      .kotak(.2,.025,.05,B,0,.02) // baris tulisan: balok biru kehijauan: lebar 0,2, tinggi 0,025, tebal 0,05. Letak: naik 0,02
      // ↓ baris tulisan: balok merah bata: lebar 0,14, tinggi 0,025, tebal 0,05. Letak: kiri 0,03, turun 0,06
      .kotak(.14,.025,.05,O,-.03,-.06)
      .jadi(mat);                       // gabungkan semua potongan jadi satu benda
    cb.position.set(0,-.42,.14);        // letak cb: turun 0,42, maju 0,14
    cb.rotation.x=-.4;                  // miring ke depan atau belakang: cb
    o.tangan[0].add(cb)                 // pegang dengan tangan kanan
    const pt=[...Array(8)].map((_,i)=>{ // delapan panitia
      // ↓ warna baju, rompi, dan jilbab
      const p=tokoh(mat,{baju:C,rompi:'#7fae8c',celana:'#33454d',...(i%3===1?{jilbab:[M,U,B][i%3]}:{})});
      p.scale.setScalar(.72); // besar p: 0,72 kali ukuran asli
      g.add(p);               // pasang p ke ruang
      return p                // kembalikan bendanya
    })                        // akhir dari: delapan panitia
    // piala dan pita
    const pl=new Cetak() // piala
      // ↓ alas piala: balok bersudut bulat biru kehijauan tua: lebar 0,7, tinggi 0,2, tebal 0,7. Letak: naik 0,1
      .bulat(.7,.2,.7,.04,H,0,.1,0)
      // ↓ alas piala: balok bersudut bulat merah bata: lebar 0,54, tinggi 0,16, tebal 0,54. Letak: naik 0,27
      .bulat(.54,.16,.54,.04,K,0,.27,0)
      .sil(.12,.14,Y,0,.42,0,0,0,.2,20) // leher piala: tabung cokelat muda: jari jari 0,12, panjang 0,14. Letak: naik 0,42
      .sil(.06,.26,Y,0,.6,0,0,0,.08,14) // leher piala: tabung cokelat muda: jari jari 0,06, panjang 0,26. Letak: naik 0,6
      // ↓ mangkuk piala: bola cokelat muda yang dibentuk khusus. Letak: naik 1,12
      .tambah(new THREE.SphereGeometry(.38,24,12,0,6.29,1.45,1.7),Y,0,1.12,0)
      // ↓ bibir piala: tabung cokelat muda: jari jari 0,385, panjang 0,05. Letak: naik 1,14
      .sil(.385,.05,'#ecd09a',0,1.14,0,0,0,.385,28)
      // ↓ gagang piala: cincin cokelat muda: jari jari 0,2, tebal 0,045. Letak: kiri 0,42, naik 1,02
      .cincin(.2,.045,Y,-.42,1.02,0)
      // ↓ gagang piala: cincin cokelat muda: jari jari 0,2, tebal 0,045. Letak: kanan 0,42, naik 1,02
      .cincin(.2,.045,Y,.42,1.02,0)
      .jadi(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35})); // bahan emas yang mengilap
    g.add(pl);                           // pasang pl ke ruang
    const kf=[...Array(46)].map((_,i)=>{ // 46 potong kertas pesta
      // ↓ satu potong: balok sesuai pilihan: lebar 0,07, tinggi 0,012, tebal 0,11, lalu digabung jadi satu benda
      const m=new Cetak().kotak(.07,.012,.11,[O,Y,C,B,M][i%5]).jadi(mat);
      g.add(m);                              // pasang m ke ruang
      return {m,x:(R()-.5)*5.4,z:-.3-R()*1.9,s:R()*6,v:.18+R()*.2} // letak, jeda, dan kecepatannya
    })                                       // akhir dari: 46 potong kertas pesta
    const pk=plakat(mat,['lg-ug'],1.46,.46); // papan logo Gunadarma
    g.add(pk)                                // pasang pk ke ruang
    const JP=[[-1.6,-.8],[-.7,-1.7],[-1.1,-.4],[1.5,-1.5],[.8,-.6],[1.7,-.9]] // letak dasar keenam pemain
    return {langkah({t,m,f}){                // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a1=ke(f,1),a2=ke(f,2);           // a1 = tab Tugas saya, a2 = tab Hasil
      pk.position.set(2.32,3.5,-2.3);        // letak pk: kanan 2,32, naik 3,5, mundur 2,3
      pk.rotation.z=Math.sin(t*1.1)*.018;    // papan logo bergoyang
      const js=[[-1.3,-.9],[-.35,-1.55],[.9,-.75],[2.45,-1.1],[1.2,-1.6],[-.2,-.6]], // enam titik tujuan bola
        T2=t*.75,                            // waktu operan
        i0=Math.floor(T2)%6,                 // operan ke berapa
        u=T2%1,                              // kemajuan operan ini
        A=js[i0],                            // titik asal
        D=js[(i0+1)%6];                      // titik tujuan
      // ↓ bola melambung dari asal ke tujuan
      bm.position.set(lerp(A[0],D[0],eio(u)),.24+Math.sin(u*Math.PI)*.5,lerp(A[1],D[1],eio(u)));
      bm.rotation.set(t*7,t*3,0);                   // bola berputar
      bm.visible=m>.1                               // kapan bm terlihat
      pm.forEach((p,i)=>{                           // untuk tiap pemain
        const dx=bm.position.x-JP[i][0],            // jarak kanan kiri ke bola
          dz=bm.position.z-JP[i][1],                // jarak depan belakang ke bola
          x=JP[i][0]+dx*.42+Math.sin(t*1.1+i*2)*.2, // bergerak mendekati bola
          z=clamp(JP[i][1]+dz*.4+Math.cos(t*.9+i)*.12,-2.0,-.35); // tapi tetap di dalam lapangan
        p.position.set(x,.13+Math.abs(Math.sin(t*8+i))*.05,z); // berlari
        p.rotation.y=Math.atan2(bm.position.x-x,bm.position.z-z); // menghadap ke bola
        p.tangan.forEach((q,k)=>q.rotation.x=Math.sin(t*8+i+k*3.14)*.9); // tangan berayun saat berlari
        p.scale.setScalar(.62*Math.max(.001,eback(m*1.4-.08*i)*(1-a2))) // muncul bergantian, hilang di tab Hasil
      });                                           // akhir dari: untuk tiap pemain
      bm.scale.setScalar(1-a2+.001)                 // bola hilang di tab Hasil
      // ↓ penonton melompat, lebih heboh di tab Hasil
      pn.forEach((p,i)=>p.position.y=p.y0+Math.max(0,Math.sin(t*(3+a2*3)+(i%11)*.55))*(.05+a2*.1));
      const sd=Math.floor(t)%60; // detik pertandingan
      // ↓ tulis skor dan waktunya
      sk.lukis(2,Math.floor(t/9)%2+1,`${String(12+Math.floor(t/60)%20).padStart(2,'0')}:${String(sd).padStart(2,'0')}`)
      o.position.set(2.35,.02,-.05-.15);                   // letak Chandra
      o.rotation.y=-.55;                                   // putar ke samping: o
      o.tangan[0].rotation.x=-1.0;                         // memegang papan jepit
      o.tangan[1].rotation.z=.2+(a1*1.5+Math.max(0,Math.sin(t*1.2))*.6); // tangan satunya memberi aba aba
      o.tangan[1].rotation.x=-.3;                          // tangan satunya memberi aba aba
      pt.forEach((p,i)=>{                                  // untuk tiap panitia
        const e=eback(a1*1.8-.1*i)*(1-a2*0);               // muncul bergantian
        p.position.set(-2.55+i*.58,.12,-.12-.05);          // letak p: kanan kiri -2.55+i*.58, naik 0,12, depan belakang -.12-.05
        p.rotation.y=Math.PI*0+.1*(3-i);                   // arah hadapnya
        p.scale.setScalar(.72*Math.max(.001,e)*(1-a2*.0)); // besar p, berubah mengikuti gerakan
        p.tangan[1].rotation.z=.2+Math.max(0,Math.sin(t*2-i*.6))*2.2; // melambai bergantian
        p.visible=a1>.02                                   // terlihat mulai tab Tugas saya
      })                                                   // akhir dari: untuk tiap panitia
      pl.position.set(0,lerp(-1.8,.13,eback(a2)),-1.15);   // piala naik di tab Hasil
      pl.rotation.y=t*.6;                                  // piala berputar
      pl.scale.setScalar(1.35);                            // besar pl: 1,35 kali ukuran asli
      pl.visible=a2>.02;                                   // hanya terlihat di tab Hasil
      kf.forEach(q=>{                                      // untuk tiap kertas pesta
        const v=(t*q.v+q.s)%1;                             // kemajuan jatuhnya
        q.m.position.set(q.x+Math.sin(t*2+q.s)*.2,lerp(4.4,.15,v),q.z); // melayang turun
        q.m.rotation.set(t*3+q.s,t*2,q.s);                 // sambil berputar
        q.m.scale.setScalar(a2*(v<.95?1:0)+.001)           // hanya di tab Hasil
      })                                                   // akhir dari: untuk tiap kertas pesta
    }}                                                     // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                        // akhir dari: membangun isi ruang ini
}                                                          // akhir dari: ruang 3

// 4. Hitung cepat: TPS, kotak suara, dan tabulasi
export const tps={                // ruang 4: hitung cepat di TPS
  dind:'#cfc4a6',                 // warna dinding: cokelat muda
  lant:'#8c7a60',                 // warna lantai: cokelat
  buat({g,c,n,mat,nyala,R,t:tr}){ // membangun isi ruang ini
    // untaian bendera
    for(let k=0;k<2;k++){    // untaian bendera
      for(let i=0;i<17;i++){ // 17 bendera
        const x=-2.85+i*.356,y=4.05-k*.0-Math.sin(i/16*Math.PI)*.32; // letak bendera, talinya melengkung
        // ↓ bagian merah: balok merah bata: lebar 0,2, tinggi 0,13, tebal 0,015. Letak: kanan kiri x, tinggi y, depan belakang -1.6+k*.0
        c.kotak(.2,.13,.015,'#b8574a',x,y,-1.6+k*.0,0,0,.05)
          // ↓ bagian putih: balok putih: lebar 0,2, tinggi 0,13, tebal 0,015. Letak: kanan kiri x, tinggi y-.13, mundur 1,6
          .kotak(.2,.13,.015,'#ffffff',x,y-.13,-1.6,0,0,.05)
      }     // akhir dari: 17 bendera
      break // cukup satu untaian
    }       // akhir dari: untaian bendera
    // bilik suara
    for(let i=0;i<2;i++){   // dua bilik suara
      const x=-2.35+i*1.05; // letak bilik
      // ↓ meja bilik: balok bersudut bulat merah bata: lebar 0,92, tinggi 0,08, tebal 0,62. Letak: kanan kiri x, naik 0,92, mundur 2
      c.bulat(.92,.08,.62,.02,K,x,.92,-2.0);
      for(const s of[-1,1])c.kotak(.06,.9,.06,K,x+s*.38,.45,-1.78).kotak(.06,.9,.06,K,x+s*.38,.45,-2.25); // empat kaki meja
      // ↓ dinding belakang bilik: balok abu abu terang: lebar 0,9, tinggi 0,72, tebal 0,03. Letak: kanan kiri x, naik 1,32, mundur 2,3
      c.kotak(.9,.72,.03,'#e4e7e2',x,1.32,-2.3)
        // ↓ dinding samping bilik: balok abu abu terang: lebar 0,03, tinggi 0,72, tebal 0,5. Letak: kanan kiri x-.44, naik 1,32, mundur 2,06
        .kotak(.03,.72,.5,'#d5dad4',x-.44,1.32,-2.06)
        // ↓ dinding samping bilik: balok abu abu terang: lebar 0,03, tinggi 0,72, tebal 0,5. Letak: kanan kiri x+.44, naik 1,32, mundur 2,06
        .kotak(.03,.72,.5,'#d5dad4',x+.44,1.32,-2.06)
    }                                  // akhir dari: dua bilik suara
    const lb=teks('TPS',.6,.28,O);     // tulisan bilik pertama
    lb.position.set(-2.35,1.36,-2.28); // letak lb: kiri 2,35, naik 1,36, mundur 2,28
    g.add(lb);                         // pasang lb ke ruang
    const lb2=teks('TPS',.6,.28,O);    // tulisan bilik kedua
    lb2.position.set(-1.3,1.36,-2.28); // letak lb2: kiri 1,3, naik 1,36, mundur 2,28
    g.add(lb2)                         // pasang lb2 ke ruang
    // kotak suara
    const kt=new THREE.Group(); // kotak suara
    kt.add(new Cetak()          // benda baru yang disusun dari potongan di bawah ini
      // ↓ badan kotak: balok bersudut bulat hijau muda: lebar 1,05, tinggi 1, tebal 0,85. Letak: naik 0,5
      .bulat(1.05,1.0,.85,.03,'#e9ebe5',0,.5,0)
      // ↓ tutup kotak: balok bersudut bulat abu abu terang: lebar 1,1, tinggi 0,1, tebal 0,9. Letak: naik 1,03
      .bulat(1.1,.1,.9,.03,'#d5dad4',0,1.03,0)
      // ↓ lubang surat suara: balok biru kehijauan tua: lebar 0,5, tinggi 0,012, tebal 0,07. Letak: naik 1,086
      .kotak(.5,.012,.07,H,0,1.086,0)
      // ↓ tempat tulisan: balok bersudut bulat merah bata: lebar 0,5, tinggi 0,36, tebal 0,03. Letak: naik 0,55, maju 0,42
      .bulat(.5,.36,.03,.03,O,0,.55,.42)
      .cincin(.09,.025,Y,.0,.98,.46)       // gembok: cincin cokelat muda: jari jari 0,09, tebal 0,025. Letak: naik 0,98, maju 0,46
      .jadi(mat));                         // gabungkan semua potongan jadi satu benda
    const ts=teks(tr({id:'Suara',en:'Votes'}),.44,.2,'#ffffff',{px:180}); // tulisan di kotak dalam dua bahasa
    ts.position.set(0,.55,.44);            // letak ts: naik 0,55, maju 0,44
    kt.add(ts);                            // pasang ts ke kt
    kt.position.set(-1.35,0,-.8);          // letak kt: kiri 1,35, mundur 0,8
    g.add(kt);                             // pasang kt ke ruang
    const sr=[0,1,2].map(i=>{              // tiga surat suara
      const m=new Cetak()                  // penampung potongan benda
        .bulat(.36,.46,.025,.01,'#ffffff') // kertas: balok bersudut bulat putih: lebar 0,36, tinggi 0,46, tebal 0,025
        // ↓ baris tulisan: balok biru kehijauan: lebar 0,26, tinggi 0,03, tebal 0,028. Letak: naik 0,12
        .kotak(.26,.03,.028,B,0,.12)
        .kotak(.26,.03,.028,G2,0,.04)  // baris tulisan: balok hijau: lebar 0,26, tinggi 0,03, tebal 0,028. Letak: naik 0,04
        .kotak(.26,.03,.028,G2,0,-.04) // baris tulisan: balok hijau: lebar 0,26, tinggi 0,03, tebal 0,028. Letak: turun 0,04
        .jadi(mat);                    // gabungkan semua potongan jadi satu benda
      g.add(m);                        // pasang m ke ruang
      return m                         // kembalikan bendanya
    })                                 // akhir dari: tiga surat suara
    // papan tabulasi dengan turus
    // ↓ papan tabulasi: balok bersudut bulat merah bata: lebar 2,75, tinggi 1,95, tebal 0,09. Letak: kanan 1,35, naik 2,6, mundur 2,6
    c.bulat(2.75,1.95,.09,.04,K,1.35,2.6,-2.6)
      // ↓ kaki papan: balok merah bata: lebar 0,09, tinggi 2, tebal 0,09. Letak: kanan 0,35, naik 0,9, mundur 2,62
      .kotak(.09,2.0,.09,K,.35,.9,-2.62)
      // ↓ kaki papan: balok merah bata: lebar 0,09, tinggi 2, tebal 0,09. Letak: kanan 2,35, naik 0,9, mundur 2,62
      .kotak(.09,2.0,.09,K,2.35,.9,-2.62);
    const pt=papan(2.6,1.8,760,(x,w,h,k)=>{ // gambar hitungan, k = jumlah suara
      x.fillStyle='#fffdf5';                // warna isi: putih
      x.fillRect(0,0,w,h);                  // kotak berwarna: kiri, atas, lebar, tinggi
      x.strokeStyle='#d5ccb2';              // warna garis: cokelat muda
      x.lineWidth=4;                        // tebal garis
      for(let i=1;i<3;i++){                 // dua garis pemisah kolom
        x.beginPath();                      // mulai garis baru
        x.moveTo(w*i/3,20);                 // mulai garis dari titik ini
        x.lineTo(w*i/3,h-20);               // tarik garis ke titik ini
        x.stroke()                          // gambar garisnya
      }                                     // akhir dari: dua garis pemisah kolom
      ['A','B','C'].forEach((s,i)=>{        // tiga kolom calon
        x.fillStyle=H;                      // warna isi: biru kehijauan tua
        x.font=`400 64px ${JUDUL}`;         // tebal, ukuran, dan jenis huruf
        x.textAlign='center';               // tulisan rata tengah
        x.fillText(s,w*(i+.5)/3,82);        // nama kolom
        x.strokeStyle=[O,B,'#8a7391'][i];   // warna garis turusnya
        x.lineWidth=8;                      // tebal garis
        x.lineCap='round';                  // ujung garis membulat
        const nn=Math.max(0,Math.min(25,Math.floor((k-i)/3)+1)); // jumlah suara kolom ini
        for(let q=0;q<nn;q++){              // untuk tiap suara
          // ↓ kelompok lima, urutan, dan letaknya
          const g2=Math.floor(q/5),r=q%5,X=w*i/3+34+(g2%2)*118,Yy=122+Math.floor(g2/2)*106;
          x.beginPath(); // mulai bentuk baru
          // ↓ empat garis tegak lalu satu garis melintang
          if(r<4){x.moveTo(X+r*21,Yy);x.lineTo(X+r*21,Yy+66)}else{x.moveTo(X-10,Yy+54);x.lineTo(X+74,Yy+12)}
          x.stroke()                 // gambar garisnya
        }                            // akhir dari: untuk tiap suara
      })                             // akhir dari: tiga kolom calon
    });                              // akhir dari: gambar hitungan, k = jumlah suara
    pt.position.set(1.35,2.6,-2.55); // letak pt: kanan 1,35, naik 2,6, mundur 2,55
    g.add(pt)                        // pasang pt ke ruang
    // kaca pembesar, centang, dan sinyal
    const kp=new THREE.Group(); // kaca pembesar
    // ↓ cincin dan gagangnya: 2 potongan: cincin cokelat muda, tabung merah bata, lalu digabung jadi satu benda
    kp.add(new Cetak().cincin(.36,.06,Y,0,0,0).sil(.06,.62,K,.42,-.44,0,0,Math.PI/4,.06,12).jadi(mat));
    // ↓ kacanya yang tembus pandang
    const kc=new THREE.Mesh(new THREE.CircleGeometry(.34,28),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.3}));
    kp.add(kc);                                          // pasang kc ke kp
    g.add(kp)                                            // pasang kp ke ruang
    const ly=papan(.9,1.85,330,(x,w,h,k)=>{              // layar HP laporan, k = baris yang sudah dicentang
      x.fillStyle='#fbf8ef';                             // warna isi: putih
      x.beginPath();                                     // mulai bentuk baru
      x.roundRect(0,0,w,h,38);                           // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
      x.fill();                                          // isi warnanya
      x.fillStyle=H;                                     // warna isi: biru kehijauan tua
      x.beginPath();                                     // mulai bentuk baru
      x.roundRect(0,0,w,110,[38,38,0,0]);                // kepala aplikasi
      x.fill();                                          // isi warnanya
      x.fillStyle='#fff';                                // warna isi: putih
      x.textAlign='center';                              // tulisan rata tengah
      x.font=`400 42px ${JUDUL}`;                        // tebal, ukuran, dan jenis huruf
      x.fillText(tr({id:'Laporan',en:'Report'}),w/2,72); // judul laporan
      for(let i=0;i<4;i++){                              // empat baris laporan
        x.fillStyle='#e5dfcd';                           // warna isi: krem
        x.beginPath();                                   // mulai bentuk baru
        x.roundRect(28,146+i*92,w-56,70,16);             // kotak barisnya
        x.fill();                                        // isi warnanya
        x.fillStyle='#a8b5b0';                           // warna isi: abu abu
        x.fillRect(50,174+i*92,120,14);                  // garis tulisan
        if(k>i){                                         // kalau sudah dicentang
          x.strokeStyle='#5f9b74';                       // warna garis: hijau
          x.lineWidth=9;                                 // tebal garis
          x.lineCap=x.lineJoin='round';                  // ujung garis membulat
          x.beginPath();                                 // mulai bentuk baru
          x.moveTo(w-92,182+i*92);                       // awal centang
          x.lineTo(w-78,196+i*92);                       // bawah centang
          x.lineTo(w-52,164+i*92);                       // ujung centang
          x.stroke()                                     // gambar garisnya
        }                                                // akhir dari: kalau sudah dicentang
      }                                                  // akhir dari: empat baris laporan
      x.fillStyle=k>4?'#7fae8c':O;                       // hijau kalau sudah terkirim
      x.beginPath();                                     // mulai bentuk baru
      x.roundRect(28,h-132,w-56,86,43);                  // tombol kirim
      x.fill();                                          // isi warnanya
      x.fillStyle='#fff';                                // warna isi: putih
      x.font=`400 40px ${JUDUL}`;                        // tebal, ukuran, dan jenis huruf
      x.fillText(k>4?tr({id:'Terkirim',en:'Sent'}):tr({id:'Kirim',en:'Send'}),w/2,h-76) // tulisan tombolnya
    });                                                  // akhir dari: layar HP laporan, k = baris yang sudah dicentang
    const hp=ponsel(mat,ly,1.0,H);                       // HP dengan layar itu
    g.add(hp);                                           // pasang hp ke ruang
    const sg=[0,1,2].map(()=>{                           // tiga lengkung sinyal
      // ↓ satu lengkung
      const m=new THREE.Mesh(new THREE.TorusGeometry(.5,.035,8,40,2.0),new THREE.MeshBasicMaterial({color:Y,transparent:true}));
      m.rotation.z=.57;              // miring ke kiri atau kanan: m
      g.add(m);                      // pasang m ke ruang
      return m                       // kembalikan bendanya
    })                               // akhir dari: tiga lengkung sinyal
    const o=chandra(mat,{rompi:O});  // Chandra memakai rompi petugas
    o.scale.setScalar(1.12);         // besar o: 1,12 kali ukuran asli
    g.add(o);                        // pasang o ke ruang
    const cb=new Cetak()             // papan jepit
      .bulat(.38,.5,.04,.02,K)       // papan: balok bersudut bulat merah bata: lebar 0,38, tinggi 0,5, tebal 0,04
      .kotak(.32,.42,.045,'#ffffff') // kertas: balok putih: lebar 0,32, tinggi 0,42, tebal 0,045
      .kotak(.2,.025,.05,B,0,.1)     // baris tulisan: balok biru kehijauan: lebar 0,2, tinggi 0,025, tebal 0,05. Letak: naik 0,1
      .kotak(.2,.025,.05,B,0,.02)    // baris tulisan: balok biru kehijauan: lebar 0,2, tinggi 0,025, tebal 0,05. Letak: naik 0,02
      .jadi(mat);                    // gabungkan semua potongan jadi satu benda
    cb.position.set(0,-.42,.14);     // letak cb: turun 0,42, maju 0,14
    cb.rotation.x=-.45;              // miring ke depan atau belakang: cb
    o.tangan[1].add(cb);             // pegang dengan tangan kiri
    const wr=[0,1,2].map(i=>{        // tiga warga
      // ↓ warna baju, jilbab, dan rambut
      const p=tokoh(mat,{baju:WB[(i+1)%6],celana:'#4a4550',...(i===1?{jilbab:B}:{}),rambut:i===2?'#8f8a86':'#1d1b1f'});
      p.scale.setScalar(.98);                               // besar p: 0,98 kali ukuran asli
      g.add(p);                                             // pasang p ke ruang
      return p                                              // kembalikan bendanya
    })                                                      // akhir dari: tiga warga
    return {langkah({t,m,f}){                               // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a1=ke(f,1),a2=ke(f,2);                          // a1 = tab Tugas saya, a2 = tab Hasil
      sr.forEach((q,i)=>{                                   // untuk tiap surat suara
        const u=(t*.32+i/3)%1;                              // kemajuan masuknya
        q.position.set(-1.35,lerp(2.35,.8,u),-.8);          // turun ke lubang kotak
        q.rotation.set(0,Math.PI/2*0+.0,Math.sin(u*9)*.06); // bergoyang sedikit
        q.scale.setScalar(ss(0,.15,u)*(u<.93?1:0)*m+.001)   // hilang setelah masuk
      });                                                   // akhir dari: untuk tiap surat suara
      kt.rotation.y=Math.sin(t*.7)*.04                      // kotak bergoyang sedikit
      pt.lukis(Math.round(m*18+ss(0,1,f)*36+a2*18));        // jumlah suara di papan bertambah
      wr.forEach((p,i)=>{                                   // untuk tiap warga
        const e=1-a2*0;                                     // besarnya tetap
        p.position.set(-2.75+i*.0+[.0,.62,2.05][i],0,[-.35,-1.35,-1.35][i]); // letak ketiganya
        p.rotation.y=[1.2,Math.PI*.98,-.9][i];              // arah hadapnya
        p.position.y=Math.abs(Math.sin(t*1.8+i))*.015;      // bergerak kecil
        p.tangan[1].rotation.x=i===0?-1.2+Math.sin(t*1.5)*.2:-.3 // yang pertama memasukkan suara
      })                                                    // akhir dari: untuk tiap warga
      // ↓ kaca pembesar memeriksa papan
      kp.position.set(lerp(.55,2.15,(Math.sin(t*.7)+1)/2),lerp(1.95,3.15,(Math.cos(t*.9)+1)/2),-2.0);
      kp.scale.setScalar(Math.max(.001,eback(a1)*(1-a2)*1.15)); // hanya di tab Tugas saya
      o.position.set(lerp(1.05,2.45,a2),.02,-.75);         // letak Chandra
      o.rotation.y=lerp(.35,-.45,a2);                      // arah hadapnya
      o.tangan[1].rotation.x=-1.1;                         // memegang papan jepit
      o.tangan[0].rotation.x=-1.25+Math.sin(t*7)*.14;      // tangan menulis
      o.tangan[0].rotation.z=.35;                          // miring ke kiri atau kanan: o.tangan[0]
      hp.position.set(1.0,lerp(-2.4,1.42,eback(a2)),-.5);  // HP naik di tab Hasil
      hp.rotation.y=.1+Math.sin(t*.8)*.1;                  // HP bergoyang
      hp.visible=a2>.02;                                   // hanya terlihat di tab Hasil
      ly.lukis(a2>.5?Math.min(5,Math.floor((t*1.2)%8)):0); // baris laporan dicentang satu per satu
      sg.forEach((q,i)=>{                                  // untuk tiap lengkung sinyal
        const u=(t*.6+i/3)%1;                              // kemajuan sinyal
        q.position.set(1.0,2.5+u*.4,-.5);                  // naik dari HP
        q.scale.setScalar(.35+u*1.0);                      // makin besar
        q.material.opacity=(1-u)*a2;                       // makin pudar
        q.visible=a2>.4&&(t*1.2)%8>5                       // tampil setelah laporan terkirim
      })                                                   // akhir dari: untuk tiap lengkung sinyal
    }}                                                     // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                        // akhir dari: membangun isi ruang ini
}                                                          // akhir dari: ruang 4

// 5. Minotour: dunia kecil yang dikelilingi bus dan pesawat
export const minotour={                           // ruang 5: MinoTour, dunia kecil yang dikelilingi bus dan pesawat
  dind:'#b5cdd3',                                 // warna dinding: biru kehijauan muda
  lant:'#8a7a66',                                 // warna lantai: cokelat
  kayu:'#7d6655',                                 // warna tiang kayu: cokelat
  buat({g,c,n,mat,nyala,R,t:tr}){                 // membangun isi ruang ini
    const pu=new THREE.Group();                   // pulau kecil
    g.add(pu);                                    // pasang pu ke ruang
    const q=new Cetak();                          // penampung potongan pulau
    q.sil(1.85,.24,K,0,.12,0,0,0,1.7,50)          // dasar pulau: tabung merah bata: jari jari 1,85, panjang 0,24. Letak: naik 0,12
      .sil(1.82,.1,'#8fb7c4',0,.27,0,0,0,1.82,50) // laut: tabung biru kehijauan: jari jari 1,82, panjang 0,1. Letak: naik 0,27
      // ↓ pantai: tabung cokelat muda yang dibentuk khusus. Letak: naik 0,34
      .tambah(new THREE.CylinderGeometry(1.3,1.42,.16,40),'#e3cfa2',0,.34,0)
      // ↓ rumput: tabung hijau yang dibentuk khusus. Letak: naik 0,44
      .tambah(new THREE.CylinderGeometry(1.12,1.22,.12,40),'#9bb893',0,.44,0)
    // ↓ gunung besar: kerucut abu abu: jari jari 0,55, tinggi 0,95. Letak: kiri 0,35, naik 0,96, mundur 0,35
    q.kerucut(.55,.95,'#7f8f86',-.35,.96,-.35,7)
      // ↓ salju gunung besar: kerucut putih: jari jari 0,22, tinggi 0,38. Letak: kiri 0,35, naik 1,27, mundur 0,35
      .kerucut(.22,.38,'#f7f5ee',-.35,1.27,-.35,7)
      // ↓ gunung kecil: kerucut abu abu: jari jari 0,42, tinggi 0,66. Letak: kanan 0,12, naik 0,82, mundur 0,55
      .kerucut(.42,.66,'#8d9c91',.12,.82,-.55,7)
      // ↓ salju gunung kecil: kerucut putih: jari jari 0,16, tinggi 0,25. Letak: kanan 0,12, naik 1,04, mundur 0,55
      .kerucut(.16,.25,'#f7f5ee',.12,1.04,-.55,7);
    palem(q,.78,.46,.32,.62); // pohon palem: letak dan besarnya
    palem(q,.98,.4,-.12,.52); // pohon palem: letak dan besarnya
    palem(q,-.85,.44,.45,.56) // pohon palem: letak dan besarnya
    // candi kecil
    // ↓ empat undakan candi: balok bersudut bulat sesuai pilihan: lebar .62-i*.13, tinggi 0,12, tebal .62-i*.13. Letak: kanan 0,12, tinggi .56+i*.12, maju 0,42
    for(let i=0;i<4;i++)q.bulat(.62-i*.13,.12,.62-i*.13,.02,['#b9a78f','#a8967f'][i%2],.12,.56+i*.12,.42);
    // ↓ kubah candi: bola cokelat yang dibentuk khusus. Letak: kanan 0,12, naik 1, maju 0,42
    q.tambah(new THREE.SphereGeometry(.13,14,8,0,6.29,0,1.6),'#a8967f',.12,1.0,.42)
      // ↓ puncak candi: kerucut cokelat: jari jari 0,045, tinggi 0,2. Letak: kanan 0,12, naik 1,18, maju 0,42
      .kerucut(.045,.2,'#a8967f',.12,1.18,.42,8);
    // ↓ jalan melingkar: cincin abu abu yang dibentuk khusus. Letak: naik 0,5
    q.tambah(new THREE.TorusGeometry(1.02,.12,3,54),'#5d6a6c',0,.5,0,Math.PI/2,0,0,1,1,.12);
    pu.add(q.jadi(mat));                 // gabungkan semua potongan jadi satu benda lalu pasang
    const bs=mobil(Y,C,'bus').jadi(mat); // bus wisata
    bs.scale.setScalar(.42);             // besar bs: 0,42 kali ukuran asli
    pu.add(bs);                          // pasang bs ke pu
    const pr=new Cetak()                 // perahu layar
      // ↓ badan perahu: balok bersudut bulat krem: lebar 0,42, tinggi 0,12, tebal 0,24. Letak: naik 0,05
      .bulat(.42,.12,.24,.05,C,0,.05,0)
      .kotak(.02,.34,.02,K,0,.28,0) // tiang layar: balok merah bata: lebar 0,02, tinggi 0,34, tebal 0,02. Letak: naik 0,28
      // ↓ layar perahu: kerucut merah bata yang dibentuk khusus. Letak: kanan 0,06, naik 0,3
      .tambah(new THREE.ConeGeometry(.2,.32,3),O,.06,.3,0,0,.5,0,1,1,.15)
      .jadi(mat);                   // gabungkan semua potongan jadi satu benda
    pu.add(pr)                      // pasang pr ke pu
    const ps=new THREE.Group();     // pesawat
    ps.add(new Cetak()              // benda baru yang disusun dari potongan di bawah ini
      .tambah(new THREE.CapsuleGeometry(.13,.6,6,14),C,0,0,0,0,0,Math.PI/2) // badan pesawat: bentuk khusus krem
      .kotak(.24,.03,1.1,O,.02,0,0) // sayap utama: balok merah bata: lebar 0,24, tinggi 0,03, tebal 1,1. Letak: kanan 0,02
      // ↓ sayap belakang: balok merah bata: lebar 0,13, tinggi 0,03, tebal 0,42. Letak: kiri 0,36, naik 0,05
      .kotak(.13,.03,.42,O,-.36,.05,0)
      // ↓ sirip ekor: balok merah bata: lebar 0,16, tinggi 0,24, tebal 0,03. Letak: kiri 0,38, naik 0,14
      .kotak(.16,.24,.03,O,-.38,.14,0,0,0,.3)
      // ↓ mesin: tabung biru kehijauan tua: jari jari 0,05, panjang 0,14. Letak: kanan 0,06, turun 0,07, maju 0,3
      .sil(.05,.14,H,.06,-.07,.3,0,Math.PI/2,.05,10)
      // ↓ mesin: tabung biru kehijauan tua: jari jari 0,05, panjang 0,14. Letak: kanan 0,06, turun 0,07, mundur 0,3
      .sil(.05,.14,H,.06,-.07,-.3,0,Math.PI/2,.05,10)
      .bola(.05,'#7fa4b2',.34,.05,0,.8) // jendela pilot: bola biru kehijauan: jari jari 0,05. Letak: kanan 0,34, naik 0,05
      .jadi(mat));                      // gabungkan semua potongan jadi satu benda
    g.add(ps);                          // pasang ps ke ruang
    const ja=[...Array(9)].map((_,i)=>{ // sembilan titik jejak pesawat
      const m=new Cetak()               // penampung potongan jejak
        .bola(.05,'#ffffff',0,0,0,1,7)  // satu titik: bola putih: jari jari 0,05
        .jadi(new THREE.MeshBasicMaterial({color:'#fff',transparent:true}),false); // bisa memudar
      g.add(m);                         // pasang m ke ruang
      return m                          // kembalikan bendanya
    })                                  // akhir dari: sembilan titik jejak pesawat
    // jendela browser dengan tampilan asli
    const br=new THREE.Group(); // jendela browser besar
    br.add(new Cetak()          // benda baru yang disusun dari potongan di bawah ini
      .bulat(3.3,2.25,.1,.07,H) // bingkai jendela: balok bersudut bulat biru kehijauan tua: lebar 3,3, tinggi 2,25, tebal 0,1
      // ↓ bagian atas jendela: balok bersudut bulat krem: lebar 3,3, tinggi 0,3, tebal 0,11. Letak: naik 0,98, maju 0,002
      .bulat(3.3,.3,.11,.05,C,0,.98,.002)
      .bola(.05,O,-1.48,.98,.06,1,8) // tombol jendela: bola merah bata: jari jari 0,05. Letak: kiri 1,48, naik 0,98, maju 0,06
      // ↓ tombol jendela: bola cokelat muda: jari jari 0,05. Letak: kiri 1,33, naik 0,98, maju 0,06
      .bola(.05,Y,-1.33,.98,.06,1,8)
      // ↓ tombol jendela: bola hijau: jari jari 0,05. Letak: kiri 1,18, naik 0,98, maju 0,06
      .bola(.05,'#7fae8c',-1.18,.98,.06,1,8)
      // ↓ kolom alamat: balok bersudut bulat krem: lebar 1,9, tinggi 0,15, tebal 0,02. Letak: kanan 0,1, naik 0,98, maju 0,065
      .bulat(1.9,.15,.02,.06,'#e2dac4',.1,.98,.065)
      .jadi(mat));                             // gabungkan semua potongan jadi satu benda
    const ly=['mt-landing','mt-katalog','mt-detail'].map(q=>{ // tiga gambar web MinoTour dari public/gambar
      const l=layar(q,3.12,1.84,{r:.03});      // layar untuk satu gambar
      l.position.set(0,-.12,.056);             // letak l: turun 0,12, maju 0,056
      br.add(l);                               // pasang l ke br
      return l                                 // kembalikan bendanya
    });                                        // akhir dari: tiga gambar web MinoTour dari public/gambar
    g.add(br);                                 // pasang br ke ruang
    const lo=layar('mt-logo',.62,.62,{r:.31}); // logo MinoTour
    g.add(lo)                                  // pasang lo ke ruang
    // tombol WhatsApp dan antrean
    const wa=new THREE.Group(); // tombol WhatsApp
    wa.add(new Cetak()          // benda baru yang disusun dari potongan di bawah ini
      // ↓ badan tombol: tabung hijau yang dibentuk khusus
      .tambah(new THREE.CylinderGeometry(.5,.5,.16,34),'#7fae8c',0,0,0,Math.PI/2)
      .cincin(.46,.04,C,0,0,.08)                // tepi tombol: cincin krem: jari jari 0,46, tebal 0,04. Letak: maju 0,08
      .jadi(mat));                              // gabungkan semua potongan jadi satu benda
    const wl=logo('whatsapp',.66,'#ffffff');    // logo di tombol
    wl.position.z=.086;                         // letak depan belakang wl: 0,086
    wa.add(wl);                                 // pasang wl ke wa
    g.add(wa);                                  // pasang wa ke ruang
    const bb=[0,1,2,3].map(i=>{                 // empat gelembung chat
      const m=gelembung(mat,.8,.44,['#ffffff','#e2efdf'][i%2],i%2?1:-1); // satu gelembung
      const l=label('',{                        // isi gelembung
        w:.66,                                  // lebar
        h:.3,                                   // tinggi
        px:180,                                 // ketajaman gambar
        gambar:(x,w,h)=>{                       // dua garis tulisan
          x.fillStyle=H;                        // warna isi: biru kehijauan tua
          x.beginPath();                        // mulai bentuk baru
          x.roundRect(8,14,w-16-(i%2)*30,18,9); // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
          x.roundRect(8,46,w-60,18,9);          // kotak bersudut bulat: kiri, atas, lebar, tinggi, kelengkungan
          x.fill()                              // isi warnanya
        }                                       // akhir dari: dua garis tulisan
      });                                       // akhir dari: isi gelembung
      l.position.z=.066;                        // letak depan belakang l: 0,066
      m.add(l);                                 // pasang l ke m
      g.add(m);                                 // pasang m ke ruang
      return m                                  // kembalikan bendanya
    })                                          // akhir dari: empat gelembung chat
    const wr=[0,1,2,3].map(i=>{                 // empat wisatawan
      // ↓ warna baju, jilbab, dan topi
      const p=tokoh(mat,{baju:WB[(i*2+1)%6],celana:'#5a5d68',...(i===1?{jilbab:M}:i===3?{topi:O}:{})});
      const k=new Cetak() // koper
        // ↓ badan koper: balok bersudut bulat sesuai pilihan: lebar 0,3, tinggi 0,42, tebal 0,18. Letak: kanan 0,42, naik 0,24, maju 0,05
        .bulat(.3,.42,.18,.05,[O,B,Y,U][i],.42,.24,.05)
        // ↓ gagang koper: balok biru kehijauan tua: lebar 0,03, tinggi 0,24, tebal 0,03. Letak: kanan 0,42, naik 0,56, maju 0,05
        .kotak(.03,.24,.03,H,.42,.56,.05)
        .jadi(mat);                                          // gabungkan semua potongan jadi satu benda
      p.add(k);                                              // taruh koper di sampingnya
      g.add(p);                                              // pasang p ke ruang
      return p                                               // kembalikan bendanya
    });                                                      // akhir dari: empat wisatawan
    const o=chandra(mat);                                    // orang bernama Chandra
    g.add(o);                                                // pasang o ke ruang
    const lt=laptop(mat,'mt-landing',.44);                   // laptop di tangan Chandra
    g.add(lt)                                                // pasang lt ke ruang
    return {langkah({t,m,f}){                                // gerakan di ruang ini, dijalankan tiap bingkai gambar
      const a1=ke(f,1),a2=ke(f,2);                           // a1 = tab Tugas saya, a2 = tab Hasil
      const s=Math.max(.001,eback(m*1.2));                   // kemajuan muncul
      const sx=lerp(1.12,.62,Math.max(a1,a2));               // pulau mengecil setelah tab Cerita
      pu.position.set(lerp(-.6,-2.05,Math.max(a1,a2)),0,lerp(-1.35,-.95,Math.max(a1,a2))); // pulau bergeser ke kiri
      pu.scale.setScalar(s*sx);                              // besar pu, berubah mengikuti gerakan
      pu.rotation.y=t*.16;                                   // pulau berputar
      const a=-t*.6;                                         // arah bus
      bs.position.set(Math.cos(a)*1.02,.5,Math.sin(a)*1.02); // bus mengelilingi pulau
      bs.rotation.y=-a+Math.PI/2;                            // menghadap ke arah jalannya
      pr.position.set(Math.cos(t*.3)*1.56,.33+Math.sin(t*2)*.015,Math.sin(t*.3)*1.56); // perahu mengelilingi pulau
      pr.rotation.y=-t*.3                                    // menghadap ke arah lajunya
      const pa=u=>{                                          // menghitung letak pesawat pada waktu u
        const b=u*.7;                                        // arahnya
        return [Math.cos(b)*2.3,lerp(2.75,3.75,Math.max(a1,a2))+Math.sin(b*2)*.22,-1.45+Math.sin(b)*.85] // letaknya di udara
      },                                                     // akhir dari: menghitung letak pesawat pada waktu u
        p=pa(t);                                             // letak sekarang
      ps.position.set(...p);                                 // pindahkan pesawat
      const p2=pa(t+.05);                                    // letak sesaat lagi
      ps.rotation.y=Math.atan2(-(p2[2]-p[2]),p2[0]-p[0]);    // menghadap ke arah terbangnya
      ps.rotation.x=.2;                                      // badannya miring sedikit
      ps.scale.setScalar(.95*m+.001);                        // muncul bersama ruangnya
      ja.forEach((q,i)=>{                                    // untuk tiap titik jejak
        const w=pa(t-.35-i*.16);                             // letak pesawat beberapa saat lalu
        q.position.set(...w);                                // taruh jejaknya di sana
        q.material.opacity=(1-i/9)*.7;                       // makin jauh makin pudar
        q.scale.setScalar(m+.001)                            // muncul bersama ruangnya
      })                                                     // akhir dari: untuk tiap titik jejak
      const e1=eback(a1)*(1-a2*0);                           // kemajuan jendela browser
      br.position.set(lerp(.55,.75,a2),lerp(-3,2.1,e1),lerp(-1.7,-2.0,a2)); // naik dari bawah
      br.scale.setScalar(lerp(1.05,.86,a2));                 // mengecil di tab Hasil
      br.position.y+=a2*.35;                                 // naik sedikit di tab Hasil
      br.visible=a1>.02;                                     // terlihat mulai tab Tugas saya
      br.rotation.y=Math.sin(t*.5)*.05;                      // bergoyang sedikit
      const k=Math.floor(t*.4)%3;                            // gambar yang tampil
      ly.forEach((l,i)=>l.visible=i===k);                    // berganti bergantian
      lo.position.set(-2.1,lerp(5.6,2.6,eo(a1)),-2.2);       // logo turun dari atas
      lo.rotation.y=Math.sin(t)*.3;                          // putar ke samping: lo
      lo.visible=a1>.02                                      // terlihat mulai tab Tugas saya
      wa.position.set(2.35,lerp(-1.2,2.35,eback(a2)),-1.0);  // tombol WhatsApp naik di tab Hasil
      wa.visible=a2>.02;                                     // hanya terlihat di tab Hasil
      wa.scale.setScalar(1+Math.max(0,Math.sin(t*3))*.07);   // tombol berdenyut
      bb.forEach((q,i)=>{                                    // untuk tiap gelembung
        const u=(t*.22+i/4)%1;                               // kemajuan naiknya
        q.position.set(2.2+Math.sin(i*2)*.4,2.75+u*1.35,-.9); // naik dari tombol
        q.scale.setScalar(Math.sin(u*Math.PI)*a2+.001)       // muncul lalu mengecil
      })                                                     // akhir dari: untuk tiap gelembung
      wr.forEach((q,i)=>{                                    // untuk tiap wisatawan
        // ↓ datang bergantian dari kanan
        q.position.set(lerp(4.5,-.75+i*.82,eo(a2*1.6-.12*i)),Math.abs(Math.sin(t*2+i))*.02,-.45);
        q.rotation.y=.2-i*.15;                        // arah hadapnya
        q.scale.setScalar(.95);                       // besar q: 0,95 kali ukuran asli
        q.visible=a2>.02&&q.position.x<3.0;           // hanya terlihat di tab Hasil
        q.tangan[0].rotation.x=-.9-Math.sin(t*2+i)*.3 // tangan memegang HP
      });                                             // akhir dari: untuk tiap wisatawan
      o.position.set(2.35,.02,-.6);                   // letak Chandra
      o.rotation.y=-.6;                               // putar ke samping: o
      o.scale.setScalar(1.1*(1-ss(.1,.5,a2))+.001);   // hilang di tab Hasil
      o.tangan.forEach((q,i)=>q.rotation.x=-1.15+Math.sin(t*8+i*2)*.1); // kedua tangan mengetik
      lt.position.set(1.98,.92,-.32);                 // letak laptop
      lt.rotation.y=-.6+Math.PI;                      // putar ke samping: lt
      lt.scale.setScalar(.44*(1-ss(.1,.5,a2))+.001)   // hilang di tab Hasil
    }}                                                // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
  }                                                   // akhir dari: membangun isi ruang ini
}                                                     // akhir dari: ruang 5
