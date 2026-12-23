// BERKAS INI: adegan 3D di halaman Kontak
// Ruang harta karun: tiga koin kontak yang bisa disentuh
import {THREE,clamp,lerp,ss,eo,eback} from '../inti.js' // alat dasar 3D dan rumus gerakan
import {Cetak,logo,chandra} from '../alat.js'           // alat pembuat benda
import {KONTAK} from '../../isi/umum.js'                // alamat kontak, dipakai sebagai link koin
import {O,Y,C,H,B,G2,K} from './beranda.js'             // warna tema
export const harta={                                    // ruang harta karun dengan tiga koin kontak
  dind:'#3f6068',                                       // warna dinding: biru kehijauan tua
  lant:'#345058',                                       // warna lantai: biru kehijauan tua
  polos:true,                                           // tanpa tiang kayu di dinding
  terang:10,                                            // kekuatan lampu ruang
  cahaya:'#fbe0ae',                                     // warna cahaya lampu: krem
  lampu:[-2.2,2.2],                                     // letak lampu gantung dari kiri ke kanan
  buat({g,c,n,mat,R}){                                  // membangun isi ruang ini
    const kr=new Cetak(),w=['#a9c9bf','#d2b179','#c08a76','#e9e3d3']; // penampung kristal dan empat pilihan warnanya
    for(let i=0;i<70;i++){                              // 70 kristal dari lantai
      const a=R(),x=lerp(-3.05,3.05,a),h=.4+R()*(.8+2.3*Math.abs(a-.5)); // letak dan tinggi kristal, di pinggir lebih tinggi
      // ↓ satu kristal yang tumbuh ke atas: tabung sesuai pilihan yang dibentuk khusus. Letak: kanan kiri x, tinggi h/2-.05, depan belakang -2.8+R()*.8
      kr.tambah(new THREE.CylinderGeometry(.01,.12+h*.07,h,6),w[i%4],x,h/2-.05,-2.8+R()*.8,(R()-.5)*.5,R()*3,(R()-.5)*.7)
    }                                      // akhir dari: 70 kristal dari lantai
    for(let i=0;i<34;i++){                 // 34 kristal dari langit langit
      const x=lerp(-3,3,R()),h=.3+R()*1.0; // letak dan panjang kristal
      // ↓ satu kristal yang menggantung: tabung sesuai pilihan yang dibentuk khusus. Letak: kanan kiri x, tinggi 4.5-h/2+.06, depan belakang -2.7+R()*1.5
      kr.tambah(new THREE.CylinderGeometry(.09+R()*.05,.01,h,5),w[i%4],x,4.5-h/2+.06,-2.7+R()*1.5,(R()-.5)*.3,0,(R()-.5)*.3)
    } // akhir dari: 34 kristal dari langit langit
    // ↓ bahan kristal yang berpendar
    const km=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.18,emissive:'#3a7378',emissiveIntensity:.4});
    g.add(kr.jadi(km)) // gabungkan semua kristal lalu pasang
    // peti
    const pt=new THREE.Group(); // wadah peti harta
    pt.position.set(0,0,-1.35); // letak pt: mundur 1,35
    g.add(pt);                  // pasang pt ke ruang
    // ↓ badan peti: balok bersudut bulat cokelat: lebar 1,9, tinggi 0,78, tebal 1,1. Letak: naik 0,4
    const p=new Cetak().bulat(1.9,.78,1.1,.06,'#8b5d48',0,.4,0);
    // ↓ tiga sabuk emas peti: balok cokelat muda: lebar 0,12, tinggi 0,8, tebal 1,14. Letak: kanan kiri x, naik 0,4
    for(const x of[-.72,0,.72])p.kotak(.12,.8,1.14,Y,x,.4,0);
    // ↓ bibir peti dan gemboknya: 2 potongan: balok bersudut bulat cokelat muda, balok bersudut bulat krem
    p.bulat(1.94,.1,1.14,.03,Y,0,.76,0).bulat(.26,.3,.06,.03,C,0,.62,.58);
    pt.add(p.jadi(mat));        // gabungkan semua potongan jadi satu benda lalu pasang
    const tu=new THREE.Group(); // tutup peti
    tu.position.set(0,.8,-.52); // letak tu: naik 0,8, mundur 0,52
    // ↓ lengkungan tutup peti: tabung cokelat yang dibentuk khusus. Letak: maju 0,52
    const q=new Cetak().tambah(new THREE.CylinderGeometry(.55,.55,1.88,20,1,false,0,Math.PI),'#8b5d48',0,0,.52,0,0,Math.PI/2);
    // ↓ tiga sabuk emas di tutup: tabung cokelat muda yang dibentuk khusus. Letak: kanan kiri x, maju 0,52
    for(const x of[-.72,0,.72])q.tambah(new THREE.CylinderGeometry(.57,.57,.12,20,1,false,0,Math.PI),Y,x,0,.52,0,0,Math.PI/2);
    tu.add(q.jadi(mat));  // gabungkan semua potongan jadi satu benda lalu pasang
    pt.add(tu)            // pasang tu ke pt
    const em=new Cetak(); // penampung uang emas
    // ↓ 90 keping emas di dalam peti
    for(let i=0;i<90;i++)em.sil(.1,.035,i%4?Y:'#ecd09a',(R()-.5)*1.7,.72+R()*.3*(1-Math.abs(R()-.5)),(R()-.5)*.85,(R()-.5)*1.4,(R()-.5)*1.4,.1,14);
    // ↓ bahan emas yang mengilap
    pt.add(em.jadi(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.32,emissive:'#5c4317',emissiveIntensity:.5})))
    for(let i=0;i<90;i++){           // 90 keping emas yang berserakan di lantai
      const a=R()*6.28,r=.9+R()*1.9; // arah dan jarak keping dari peti
      // ↓ satu keping emas: tabung sesuai pilihan: jari jari 0,1, panjang 0,035. Letak: kanan kiri Math.cos(a)*r, tinggi .03+R()*.05, depan belakang dihitung
      c.sil(.1,.035,i%4?Y:'#ecd09a',Math.cos(a)*r,.03+R()*.05,-1.3+Math.sin(a)*r*.55,(R()-.5)*.7,(R()-.5)*.7,.1,14)
    }                                             // akhir dari: 90 keping emas yang berserakan di lantai
    const wn=[[O,'#ffffff'],['#ddd2ba',H],[Y,H]], // warna koin dan warna logo untuk tiap kontak
      koin=KONTAK.map((k,i)=>{                    // satu koin besar untuk tiap kontak
        const gg=new THREE.Group();               // wadah benda
        gg.add(new Cetak()                        // benda baru yang disusun dari potongan di bawah ini
          // ↓ badan koin: tabung sesuai pilihan yang dibentuk khusus
          .tambah(new THREE.CylinderGeometry(.68,.68,.2,44),wn[i][0],0,0,0,Math.PI/2)
          .cincin(.61,.045,'#fff6dc',0,0,.1)  // tepi koin: cincin krem: jari jari 0,61, tebal 0,045. Letak: maju 0,1
          .cincin(.61,.045,'#fff6dc',0,0,-.1) // tepi koin: cincin krem: jari jari 0,61, tebal 0,045. Letak: mundur 0,1
          .jadi(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35}))); // bahan koin yang mengilap
        for(const s of[1,-1]){                // sisi depan dan belakang koin
          const l=logo(k.id,.86,wn[i][1]);    // logo di koin
          l.position.z=s*.112;                // tempel di permukaan koin
          if(s<0)l.rotation.y=Math.PI;        // sisi belakang menghadap ke belakang
          gg.add(l)                           // pasang l ke gg
        }                                     // akhir dari: sisi depan dan belakang koin
        g.add(gg);                            // pasang gg ke ruang
        return gg                             // kembalikan bendanya
      })                                      // akhir dari: satu koin besar untuk tiap kontak
    const o=chandra(mat,{helm:Y});            // orang bernama Chandra memakai helm
    o.scale.setScalar(.98);                   // besar o: 0,98 kali ukuran asli
    o.position.set(2.45,.02,-.8);             // letak o: kanan 2,45, naik 0,02, mundur 0,8
    o.rotation.y=-.4;                         // putar ke samping: o
    g.add(o)                                  // pasang o ke ruang
    const kl=[...Array(26)].map((_,i)=>{      // 26 kilau kecil
      const m=new Cetak()                     // penampung potongan benda
        // ↓ satu kilau: batu bersudut sesuai pilihan yang dibentuk khusus
        .tambah(new THREE.OctahedronGeometry(.05),i%3?'#fff0c4':'#cfe8dd')
        .jadi(new THREE.MeshBasicMaterial({vertexColors:true}),false); // bahan yang selalu terang
      g.add(m);                                            // pasang m ke ruang
      return {m,x:(R()-.5)*5.6,y:.8+R()*3.2,z:-.3-R()*1.8,f:R()*6} // letak acak tiap kilau
    })                                                     // akhir dari: 26 kilau kecil
    return {                                               // yang dikembalikan ke mesin 3D
      sasaran:koin.map((k,i)=>[k,KONTAK[i].url]),          // koin yang bisa diklik dan alamat linknya
      langkah({t,m,S,loncat}){                             // gerakan di ruang ini, dijalankan tiap bingkai gambar
        tu.rotation.x=-1.15*eo((m-.15)/.7);                // tutup peti terbuka
        koin.forEach((k,i)=>{                              // untuk tiap koin
          const e=eback((m*1.5-.3-.14*i)/.8),x=(i-1)*1.75; // muncul bergantian dan letak akhirnya
          // ↓ melayang keluar dari peti
          k.position.set(x*clamp(e),lerp(.9,2.4+(i===1?.6:0),clamp(e))+Math.sin(t*1.4+i*1.5)*.07,lerp(-1.35,-.72,clamp(e)));
          k.rotation.y=(1-clamp(e))*7+Math.sin(t*.9+i)*.34+S.ptr.x*.25; // berputar saat keluar, lalu mengikuti kursor
          k.scale.setScalar(Math.max(.001,e))               // membesar saat keluar
        });                                                 // akhir dari: untuk tiap koin
        km.emissiveIntensity=.36+.2*Math.sin(t*1.7);        // kristal berpendar terang redup
        o.tangan[1].rotation.z=2.5+Math.sin(t*5)*.32;       // orangnya melambai
        o.position.y=.02+Math.abs(Math.sin(t*2.5))*.03;     // orangnya melompat kecil
        kl.forEach(k=>{                                     // untuk tiap kilau
          k.m.position.set(k.x,k.y+Math.sin(t+k.f)*.1,k.z); // mengambang pelan
          k.m.scale.setScalar(Math.max(0,Math.sin(t*2+k.f))*1.1+.001); // berkedip
          k.m.rotation.y=t*2                                // berputar
        })                                                  // akhir dari: untuk tiap kilau
      }                                                     // akhir dari: gerakan di ruang ini, dijalankan tiap bingkai gambar
    }                                                       // akhir dari: yang dikembalikan ke mesin 3D
  }                                                         // akhir dari: membangun isi ruang ini
}                                                           // akhir dari: ruang harta karun dengan tiga koin kontak
