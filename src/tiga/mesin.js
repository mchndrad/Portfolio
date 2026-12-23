// BERKAS INI: mesin 3D: gulir, kamera, dan pindah ruang
// Mesin 3D: satu kanvas untuk semua halaman, gerakannya mengikuti gulir
import {THREE,aset,clamp,ss,TINGGI,HURUF,JUDUL,sabar} from './inti.js' // alat dasar 3D
import {buatDunia,ukurRuang,RW} from './dunia.js' // pembuat dunia
import {DUNIA} from './ruang/index.js'            // daftar isi 3D tiap halaman
import Lenis from 'lenis'                         // gulir halus
import {JudulTimbul} from './judul.js'            // judul 3D
import {NamaDiantar} from './nama.js'             // nama besar yang diantar kereta
const uji=/[?&]uji/.test(location.search)         // benar kalau alamatnya berisi ?uji
const SISA=.65                                    // pengatur jarak gulir tiap tab. Angkanya harus sama dengan .65 di gaya.css, bagian satu ruang
export class Mesin{                               // mesin yang menjalankan semua 3D
  constructor(kanvas){                            // dijalankan sekali saat web dibuka
    this.k=kanvas;                                // simpan bidang gambarnya
    // ↓ alat gambar 3D, pakai kartu grafis yang kuat
    const r=new THREE.WebGLRenderer({canvas:kanvas,antialias:true,powerPreference:'high-performance'});
    r.outputColorSpace=THREE.SRGBColorSpace; // warna mengikuti warna layar biasa
    r.toneMapping=THREE.NoToneMapping;       // tanpa pengubah warna tambahan
    r.shadowMap.enabled=true;                // nyalakan bayangan
    r.shadowMap.type=THREE.PCFShadowMap      // jenis bayangan yang pinggirnya halus
    this.r=r;                                // simpan alat gambarnya
    this.hp=matchMedia('(hover: none) and (pointer: coarse)').matches; // benar kalau dibuka di HP atau tablet
    if(this.hp&&!uji)r.shadowMap.autoUpdate=false; // di HP bayangan digambar ulang setiap dua bingkai saja
    // ↓ S = catatan keadaan: di HP atau bukan, ukuran layar, posisi gulir P, waktu t, kursor ptr
    this.S={r,hp:this.hp,w:1,h:1,aspek:1,L:1,tegak:false,P:0,Pt:0,fase:[],v:0,t:0,masuk:0,datang:0,ptr:{x:0,y:0,tx:0,ty:0,aktif:0}}
    this.tenang=matchMedia('(prefers-reduced-motion: reduce)'); // penanda kalau pengunjung meminta gerakan dikurangi
    this.seksi=[];  // daftar ruang di halaman
    this.D=null;    // dunia 3D yang sedang tampil
    this.pend=[];   // daftar tunggu
    this.ubah=null; // tugas saat nomor ruang berubah
    this.jeda=true; // gambar ditahan dulu
    this.kini='-'   // halaman yang sedang dibuka
    // terbuka: tulisan boleh tampil. pergi: sedang meninggalkan halaman. arah: 1 turun, -1 naik
    this.terbuka=uji; // teks boleh tampil atau belum
    this.pergi=false; // sedang meninggalkan halaman atau tidak
    this.arah=1;      // arah gerak: 1 turun, -1 naik
    this.S.keluar=0;  // kemajuan gerakan keluar
    this.S.arah=1;    // arah gerakan masuk
    this.diam=0;      // lama tidak digulir
    this.yl=0;        // posisi gulir sebelumnya
    this.sentuh=false // jari sedang menyentuh layar atau tidak
    this.otomatis=false; // benar kalau halaman sedang digerakkan web, bukan oleh pengunjung
    this.roda=0;         // kapan terakhir kali roda mouse atau trackpad digulir
    this.vg=0;           // pergeseran rata rata tiap bingkai, dipakai untuk tahu arah usapan jari
    this.ekor=0;         // sudah berapa lama trackpad tinggal meluncur pelan, dalam milidetik
    this.sudah=new WeakSet() // gambar tempel yang sudah dikirim ke kartu grafis
    // gulir pakai mouse dibuat meluncur, layar sentuh tetap memakai gulir bawaannya
    // ↓ gulir halus: lerp makin kecil makin lembut, wheelMultiplier = jauh tiap putaran roda
    this.lenis=uji||this.tenang.matches?null:new Lenis({autoRaf:false,lerp:.2,wheelMultiplier:.95,smoothWheel:true,syncTouch:false,virtualScroll:d=>this.saatRoda(d.event),prevent:n=>!!n.closest?.('[data-lenis-prevent]')})
    this._ts=()=>{                                          // jari mulai menyentuh
      // ↓ kalau halaman sedang digerakkan web, hentikan saat itu juga supaya langsung ikut jari
      if(this.otomatis)this.lenis?.scrollTo(scrollY,{immediate:true,force:true});
      if(!this.sentuh)this.vg=0;                            // mulai menghitung arah dari nol
      this.sentuh=true;                                     // tandai jari sedang menempel
      this.otomatis=false;                                  // bukan web lagi yang menggerakkan
      this.diam=0                                           // mulai hitung diam dari nol
    };                                                      // akhir dari: jari mulai menyentuh
    this._te=e=>{this.sentuh=e.touches.length>0;this.diam=0}; // jari diangkat
    addEventListener('touchstart',this._ts,{passive:true}); // dengarkan sentuhan
    addEventListener('touchend',this._te,{passive:true});   // dengarkan jari diangkat
    addEventListener('touchcancel',this._te,{passive:true}) // dengarkan sentuhan yang batal
    this._r=()=>{                                           // tugas saat ukuran jendela berubah
      clearTimeout(this.rz);                                // batalkan yang masih menunggu
      this.rz=setTimeout(()=>{                              // tunggu 90 milidetik
        // ↓ di HP, bilah alamat browser muncul dan hilang waktu digulir. Ukuran gambarnya tetap, jadi tidak perlu diukur ulang
        if(this.cap()===this.capLama)return;
        if(this.sibuk()){this._r();return}                  // sedang digulir, tunggu dulu supaya tidak tersendat
        this.ukur()                                         // ukur ulang
      },90)                                                 // akhir dari: tunggu 90 milidetik
    };                                                      // akhir dari: tugas saat ukuran jendela berubah
    addEventListener('resize',this._r)                      // dengarkan perubahan ukuran jendela
    const P=this.S.ptr,                                     // catatan kursor
      xy=e=>{                                               // mencatat letak kursor
        P.tx=e.clientX/this.S.w*2-1;                        // kanan kiri, dari -1 sampai 1
        P.ty=1-e.clientY/this.S.h*2;                        // atas bawah, dari -1 sampai 1
        P.aktif=3.5                                         // kursor dianggap aktif selama 3,5 detik
      };                                                    // akhir dari: mencatat letak kursor
    this._m=xy;                                             // tugas saat kursor bergerak
    this._d=e=>{xy(e);this.dx=e.clientX;this.dy=e.clientY}  // tugas saat ditekan: catat titik awalnya
    this._u=e=>{                                            // tugas saat dilepas
      // ↓ abaikan kalau digeser atau yang diklik adalah tombol
      if(Math.hypot(e.clientX-this.dx,e.clientY-this.dy)>9||e.target.closest?.('a,button,input,dialog,[role=dialog]'))return;
      const v=this.D?.kena(P.tx,P.ty);                      // cek apakah kena benda berlink
      if(v)this.saatKena?.(v);                              // buka linknya
      this.D?.ketuk(P.tx,P.ty)                              // beri tahu dunia bahwa ada klik
    }                                                       // akhir dari: tugas saat dilepas
    addEventListener('pointermove',this._m,{passive:true}); // dengarkan gerakan kursor
    addEventListener('pointerdown',this._d,{passive:true}); // dengarkan tekanan
    addEventListener('pointerup',this._u,{passive:true})    // dengarkan lepasan
    // ↓ kalau kartu grafis berhenti, pakai versi tanpa 3D
    kanvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.gagal?.()})
    this.ukur()                                 // ukur layar
    if(uji){                                    // saat pengecekan, gambar dijalankan dari luar
      window.__m=this;                          // buka mesinnya untuk pengecekan
      window.__langkah=(dt,n=1)=>{for(let i=0;i<n;i++)this.langkah(dt,i<n-1)} // maju sekian langkah
    } else {                                    // saat web dipakai biasa
        let l=performance.now(),buruk=0,hit=0,lama=0; // waktu terakhir, penghitung gambar yang lambat, dan jumlah waktunya
        const f=n=>{                            // dijalankan tiap bingkai gambar
          this.raf=requestAnimationFrame(f);    // minta bingkai berikutnya
          this.lenis?.raf(n);                   // jalankan gulir halus
          const dt=Math.min(.05,(n-l)/1000);    // lama sejak bingkai terakhir, paling lama 0,05 detik
          const asli=n-l;                       // lama sebenarnya
          l=n;                                  // catat waktunya
          if(this.jeda||document.hidden)return; // berhenti kalau ditahan atau tab sedang tidak dilihat
          // ↓ berhenti juga selama ada jendela terbuka di depan, supaya jendelanya ringan digulir
          if(document.documentElement.classList.contains('jendela'))return;
          // turunkan mutu gambar kalau perangkatnya kewalahan, supaya gerakannya tetap lancar
          hit++;                                // hitung bingkai
          lama+=asli;                           // jumlahkan waktunya
          if(asli>22)buruk++;                   // hitung bingkai yang lambat, di bawah 45 gambar per detik
          if(hit>=45||(lama>1100&&hit>=12)){    // nilai setiap 45 bingkai, atau setiap 1,1 detik kalau sangat lambat
            if(buruk>hit*.4)this.ringankan(lama/hit); // kalau sering lambat, ringankan
            hit=buruk=lama=0                    // mulai hitungan baru
          }                                     // akhir dari: nilai setiap 45 bingkai
          // ↓ di HP dan perangkat lemah, bayangan cukup digambar ulang setiap dua bingkai
          if(!this.r.shadowMap.autoUpdate)this.r.shadowMap.needsUpdate=hit%2===0;
          this.langkah(dt)                      // gerakkan semuanya
        };                                // akhir dari: dijalankan tiap bingkai gambar
        this.raf=requestAnimationFrame(f) // mulai
    }                                     // akhir dari: saat web dipakai biasa
  }                                       // akhir dari: dijalankan sekali saat web dibuka
  ringankan(rata){                        // menurunkan mutu gambar sedikit demi sedikit, rata = lama satu gambar dalam milidetik
    if(this.dibatasi)return;              // memang dibatasi perangkatnya, menurunkan mutu tidak ada gunanya
    this.awal??={rata,pr:this.pr};        // catat keadaan sebelum diturunkan
    // ↓ mutu sudah diturunkan tapi tidak jadi lebih cepat: berarti dibatasi 30 gambar per detik, misalnya mode hemat baterai
    if(this.pr<=1&&this.awal.pr>1&&!this.hemat&&rata<36&&rata>this.awal.rata*.93){
      this.dibatasi=true;                 // catat supaya tidak dicoba lagi
      this.pr=this.maks=this.awal.pr;     // kembalikan ketajaman semula
      this.r.setPixelRatio(this.pr);      // pasang ketajamannya
      return                              // selesai
    }                                     // akhir dari: memang dibatasi perangkatnya
    if(this.pr>1){                        // langkah pertama: ketajaman gambar 3D
      this.pr=this.maks=Math.max(1,this.pr-(rata>38?.5:.25)); // turunkan seperempat, atau setengah kalau sangat lambat
      this.r.setPixelRatio(this.pr)       // pasang ketajamannya
    }else if(!this.hemat){                // langkah kedua: bayangan dan efek kaca
      this.hemat=true;                    // tandai mode hemat
      this.r.shadowMap.autoUpdate=false;  // bayangan tidak digambar ulang tiap bingkai
      document.documentElement.classList.add('ringan') // matikan efek kaca di menu
    }else if(this.pr>.75){                // langkah terakhir: ketajaman paling rendah
      this.pr=this.maks=.75;              // tiga perempat
      this.r.setPixelRatio(this.pr)       // pasang ketajamannya
    }                                     // akhir dari: langkah terakhir
  }                                       // akhir dari: menurunkan mutu gambar sedikit demi sedikit
  cap(){ return [innerWidth,this.k.clientHeight,devicePixelRatio].join() } // tanda ukuran layar, untuk tahu benar benar berubah atau tidak
  nilai(){                                // di HP: menilai kekuatan kartu grafis selagi pintu tertutup, lalu memilih ketajaman yang pas
    if(!this.hp||this.dinilai||uji)return; // cukup sekali, dan hanya di HP
    this.dinilai=true;                    // catat
    const g=this.r.getContext(),titik=new Uint8Array(4),l=[]; // alat gambar, wadah satu titik, dan catatan waktu
    for(let i=0;i<5;i++){                 // gambar lima kali
      const t=performance.now();          // waktu mulai
      this.r.shadowMap.needsUpdate=true;  // sekalian bayangannya
      this.r.render(this.D.sc,this.D.cam); // gambar
      g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,titik); // baca satu titik supaya menunggu sampai gambarnya benar benar jadi
      l.push(performance.now()-t)         // catat lamanya
    }                                     // akhir dari: gambar lima kali
    const ms=l.sort((a,b)=>a-b)[1];       // ambil waktu tercepat kedua
    this.ms=ms;                           // simpan untuk pengecekan
    if(ms<5.5)this.maks=2;                // HP kuat: ketajaman 2
    else if(ms>22){this.maks=1;this.hemat=true;document.documentElement.classList.add('ringan')} // HP sangat lemah: ketajaman 1 tanpa efek kaca
    else if(ms>11)this.maks=1.25;         // HP lemah: ketajaman 1,25
    this.pr=Math.min(devicePixelRatio||1,this.maks||1.5); // selain itu 1,5
    this.r.setPixelRatio(this.pr)         // pasang ketajamannya
  }                                       // akhir dari: menilai kekuatan kartu grafis
  ukur(){                                 // mengukur layar dan menyesuaikan gambar
    const S=this.S,w=innerWidth,h=this.k.clientHeight||innerHeight,lt=S.tegak; // lebar, tinggi, dan bentuk layar sebelumnya
    S.w=w;                                // catat lebar
    S.h=h;                                // catat tinggi
    S.aspek=w/h;                          // perbandingan lebar dan tinggi
    S.L=TINGGI*S.aspek;                   // lebar pandangan di dunia 3D
    S.tegak=S.aspek<.95;                  // dianggap tegak kalau lebarnya kurang dari 0,95 tinggi
    S.pil=S.tegak?(this.kini==='proyek'||this.kini==='pengalaman'?this.pilTinggi():26):0 // tempat untuk tombol lift di HP
    this.capLama=this.cap();              // catat tanda ukurannya
    // ↓ ketajaman gambar: mulai dari 1,5. Di HP yang kuat dinaikkan jadi 2 oleh nilai()
    this.pr=uji?(+new URLSearchParams(location.search).get('dpr')||1):Math.min(devicePixelRatio||1,this.maks||1.5);
    this.r.setPixelRatio(this.pr); // pasang ketajamannya
    this.r.setSize(w,h,false)      // pasang ukurannya
    document.documentElement.classList.toggle('tegak',S.tegak) // beri tahu aturan tampilan kalau layarnya tegak
    // kolom teks mengisi ruang di kiri ruang 3D, dengan jarak yang sama di semua lebar layar
    if(!S.tegak){                                    // untuk laptop: hitung lebar kolom teks
      const {sk,X}=ukurRuang(S),                     // besar dan letak ruang 3D
        kiri=(S.L/2+X-(RW/2+.12)*sk)/S.L*w,          // tepi kiri ruang 3D di layar
        tepi=clamp(.046*w,18,72)+clamp(.03*w,16,60); // jarak teks dari tepi kiri layar
      // ↓ lebar kolom teks, paling lebar 760 piksel
      document.documentElement.style.setProperty('--kolom',`${Math.round(Math.min(760,kiri-tepi-clamp(.022*w,18,40)))}px`)
    } // akhir dari: untuk laptop
    // ↓ bangun ulang kalau berubah dari tegak ke lebar atau sebaliknya
    if(this.D&&lt!==S.tegak)this.bangunUlang(); else this.D?.ukur();
    this.ukurSeksi() // ukur letak semua ruang
    // kanvas jadi kosong tiap ukurannya diganti, jadi langsung digambar lagi supaya tidak berkedip
    if(this.D&&!this.jeda)this.langkah(0) // gambar ulang sekali
  }                                       // akhir dari: mengukur layar dan menyesuaikan gambar
  async siap(lapor){                      // menyiapkan gambar dan font, sambil melaporkan kemajuannya
    if(!this.A){                          // hanya kalau belum pernah
      lapor?.(.2);                        // kemajuan 20 persen
      this.A=await aset();                // muat foto
      lapor?.(.6);                        // kemajuan 60 persen
      // ↓ muat semua ketebalan font
      await Promise.all([[400,HURUF],[600,HURUF],[800,HURUF],[400,JUDUL]].map(([b,h])=>sabar(document.fonts.load(`${b} 40px ${h.split(',')[0]}`))));
      lapor?.(.8) // kemajuan 80 persen
    }             // akhir dari: hanya kalau belum pernah
    return this.A // kembalikan gambarnya
  }               // akhir dari: menyiapkan gambar dan font, sambil melaporkan kemajuannya
  // siapkan dunia untuk satu halaman
  async muat(hal,bahasa,mulaiDi=0){                       // memuat dunia untuk satu halaman
    await this.siap();                                    // tunggu semuanya siap
    this.kini=hal;                                        // catat halamannya
    this.bahasa=bahasa;                                   // catat bahasanya
    this.S.pil=this.S.tegak?(hal==='proyek'||hal==='pengalaman'?this.pilTinggi():26):0; // tempat untuk tombol lift di HP
    this.bangunUlang(mulaiDi)                             // bangun dunianya
  }                                                       // akhir dari: memuat dunia untuk satu halaman
  bangunUlang(mulaiDi=Math.round(this.S.P)){              // membangun ulang dunia 3D
    const S=this.S,l=this.D;                              // keadaan dan dunia yang lama
    this.D=null;                                          // kosongkan dulu
    l?.bersih();                                          // buang dunia yang lama dari memori
    const d=DUNIA[this.kini];                             // isi 3D halaman ini
    this.D=buatDunia(S,this.A,{...d,bahasa:this.bahasa}); // buat dunia baru
    this.J=new JudulTimbul(this.D,S,this.kini);           // buat judul 3D
    this.N=new NamaDiantar(this.D,S);                     // siapkan pengantar nama besar
    S.P=S.Pt=clamp(mulaiDi,0,this.D.N-1);                 // mulai dari ruang yang diminta
    S.fase=[...Array(this.D.N)].map(()=>0);               // semua ruang mulai dari tab pertama
    this.D.bangun(Math.round(S.P));                       // bangun ruang yang sedang dilihat dulu
    if(uji)for(let i=0;i<this.D.N;i++)this.D.bangun(i)    // saat pengecekan, bangun semuanya
  }                                                       // akhir dari: membangun ulang dunia 3D
  // huruf timbul mengikuti letak tulisan di halaman
  susunJudul(){                                        // menyusun judul 3D mengikuti letak teks
    if(!this.D||!this.seksi.length)return;             // lewati kalau belum siap
    this.D.lupa();                                     // lupakan hitungan lama
    this.J.susun(this.seksi);                          // susun hurufnya
    document.documentElement.classList.add('timbul3d') // tandai judul 3D sudah menyala
  }                                                    // akhir dari: menyusun judul 3D mengikuti letak teks
  // ruang lain dibangun dan digambar sekali selagi pintu masih tertutup, supaya tidak tersendat waktu langsung digulir
  async hangat(){                                           // menyiapkan ruang lain sebelum pintu dibuka
    const p=Math.round(this.S.P),D=this.D,napas=()=>new Promise(r=>setTimeout(r,4)); // ruang sekarang dan jeda 4 milidetik
    // ↓ batas waktunya: 0,7 detik waktu web dibuka (1 detik di HP), 0,32 detik waktu pindah halaman
    const batas=performance.now()+(this.pernah?320:this.hp?1000:700);
    this.pernah=true;                                       // web sudah pernah dibuka
    const u=[...Array(D.N).keys()].filter(i=>i!==p).sort((a,b)=>Math.abs(a-p)-Math.abs(b-p)),jadi=[]; // urutkan dari yang paling dekat
    for(const i of u){                                      // bangun satu per satu
      if(jadi.length>1&&performance.now()>batas)break;      // waktunya habis, sisanya disiapkan nanti waktu senggang
      await napas();                                        // beri jeda supaya pintunya tetap bergerak halus
      if(this.D!==D)return;                                 // berhenti kalau dunianya sudah berganti
      D.bangun(i);                                          // bangun ruangnya
      jadi.push(i)                                          // catat
    }                                                       // akhir dari: bangun satu per satu
    this.panaskan();                                        // siapkan semua warnanya
    // ↓ tunggu sampai siap, paling lama sekitar 0,4 detik
    for(let i=0;i<80&&this.r.info.programs.some(q=>!q.isReady());i++)await napas();
    for(const i of jadi){                                   // untuk tiap ruang yang baru dibangun
      await napas();                                        // jeda sebentar
      if(this.D!==D)return;                                 // berhenti kalau dunianya sudah berganti
      this.intip(i,false)                                   // gambar sekali di belakang pintu
    }                                                       // akhir dari: untuk tiap ruang yang baru dibangun
    this.r.shadowMap.needsUpdate=true;                      // gambar bayangannya juga
    this.langkah(0);                                        // gambar ruang sekarang di belakang pintu
    this.nilai()                                            // pilih ketajaman yang pas untuk HP ini
  }                                                         // akhir dari: menyiapkan ruang lain sebelum pintu dibuka
  // tanpa ini, tiap ruang yang baru pertama kali dilihat bikin gambarnya berhenti sebentar
  panaskan(){                                               // mengirim warna dan gambar semua ruang ke kartu grafis lebih awal
    const {sc,cam}=this.D;                                  // panggung dan kameranya
    sc.traverse(o=>[].concat(o.material||[]).forEach(m=>{   // untuk tiap bahan di semua benda
      if(!m.map?.image||this.sudah.has(m.map))return;       // lewati kalau tidak bergambar atau sudah dikirim
      this.sudah.add(m.map);                                // catat supaya tidak dikirim dua kali
      this.r.initTexture(m.map)                             // kirim gambarnya
    }));                                                    // akhir dari: untuk tiap bahan di semua benda
    this.r.compile(sc,cam)                                  // siapkan semua warna dan cahayanya
  }                                                         // akhir dari: mengirim warna dan gambar semua ruang lebih awal
  intip(i,timpa=true){                                      // menggambar ruang i sekali tanpa terlihat, supaya bendanya sudah siap di kartu grafis
    const D=this.D,k=D.intip(i);                            // dunia dan kamera yang diarahkan ke ruang itu
    if(!k)return;                                           // lewati kalau ruangnya belum ada
    this.r.shadowMap.needsUpdate=true;                      // gambar bayangannya juga
    this.r.render(D.sc,k);                                  // gambar ruang itu
    D.selesaiIntip(i);                                      // sembunyikan lagi kalau memang jauh
    if(timpa)this.r.render(D.sc,D.cam)                      // langsung timpa dengan gambar yang benar
  }                                                         // akhir dari: menggambar ruang i sekali tanpa terlihat
  sibuk(){ return !!this.lenis?.isScrolling||this.sentuh } // benar kalau halaman sedang digulir
  antre(baru){                                              // menyiapkan ruang lain satu per satu saat senggang. baru = ruang yang tinggal digambar sekali
    clearTimeout(this.q);                                   // batalkan yang masih menunggu
    const D=this.D;                                         // dunia yang sedang tampil
    this.q=setTimeout(()=>{                                 // jadwalkan
      if(!D||this.D!==D)return;                             // berhenti kalau dunianya sudah berganti
      const p=Math.round(this.S.P);                         // ruang yang sedang dilihat
      // ↓ sedang digulir dan ruang di sebelahnya sudah siap: tunggu dulu supaya gulirannya lancar
      if(this.sibuk()&&D.ada(p+1)&&D.ada(p-1)){this.antre(baru);return}
      if(baru!=null)this.intip(baru);                       // gambar sekali ruang yang tadi disiapkan
      const u=[...Array(D.N).keys()].sort((a,b)=>Math.abs(a-p)-Math.abs(b-p)); // urutkan dari yang paling dekat
      for(const i of u)if(D.bangun(i)){                     // bangun satu ruang
        // ↓ warnanya disiapkan sesaat kemudian, supaya kerjanya terbagi dua dan tidak terasa
        this.q=setTimeout(()=>{if(this.D===D){this.panaskan();this.antre(i)}},60);
        return                                              // sisanya giliran berikutnya
      }                                                     // akhir dari: bangun satu ruang
    },260)                                                  // jeda 260 milidetik
  }                                                         // akhir dari: membangun ruang lain satu per satu saat senggang
  pilTinggi(){ return innerHeight<730?62:84 }               // tinggi tempat tombol lift di HP
  // batas bawah teks di layar tegak, dalam piksel
  batasTeks(pembuka){ return this.D?.batas?.(pembuka)??innerHeight } // batas bawah teks di HP
  ukurSeksi(){ // mencatat letak dan tinggi tiap ruang di halaman
    // ↓ ambil semua ruang beserta ukurannya
    this.seksi=[...document.querySelectorAll('[data-ruang]')].map(el=>({el,l:el.querySelector('.layar'),b:+el.dataset.babakTotal||1,atas:el.offsetTop,t:el.offsetHeight,ada:el.dataset.ada,ak:el._ak}));
    this.lh=this.seksi[0]?.l?.offsetHeight||innerHeight // tinggi satu layar
  }                                                     // akhir dari: mencatat letak dan tinggi tiap ruang di halaman
  posisi(){                                             // menghitung sedang di ruang mana dan tab berapa
    const s=this.seksi,y=scrollY,h=this.lh;             // daftar ruang, posisi gulir, dan tinggi layar
    if(!s.length)return [0,0];                          // belum ada ruang
    for(let i=s.length-1;i>=0;i--){                     // cari dari ruang paling bawah
      const q=s[i];                                     // ruang yang diperiksa
      if(y>=q.atas-1||i===0){                           // ketemu ruangnya
        const tahan=Math.max(0,q.t-h),u=y-q.atas;       // sisa gulir untuk tab, dan sudah sejauh mana
        if(u<=tahan+.5||i===s.length-1)return [i,q.b>1&&tahan>0?this.babak(clamp(u/tahan),q.b):0]; // masih di dalam ruang ini
        return [i+clamp((u-tahan)/h),q.b-1]             // sedang menuju ruang berikutnya
      }                                                 // akhir dari: ketemu ruangnya
    }                                                   // akhir dari: cari dari ruang paling bawah
    return [0,0]                                        // kalau tidak ketemu, mulai dari awal
  }                                                     // akhir dari: menghitung sedang di ruang mana dan tab berapa
  babak(u,b){                                           // menghitung tab dari posisi gulir
    const x=u*(b-SISA), i=Math.min(b-1,Math.floor(x)), f=x-i; // tab dan sisanya
    if(this.hp)return i>=b-1?b-1:i+ss(.35,.95,f)        // di HP: tab baru berganti di tengah jalan, supaya tidak kelewat waktu halaman meluncur
    return i>=b-1?b-1:i+ss(0,.7,f)                      // di laptop: langsung mulai bergerak, lalu diam sebentar di tab berikutnya
  // ↓ akhir dari: menghitung tab dari posisi gulir
  }
  letak(q,b){ return q.atas+(b?Math.max(0,q.t-this.lh)*(b-.1)/(q.b-SISA):0) } // posisi gulir untuk ruang q dan tab b
  // tanpa ini, layar di HP terasa diam waktu jari sudah bergerak tapi tabnya belum berganti
  ikutJari(q,b,k){                                        // menggeser isi tab yang terbuka mengikuti gulir. q = ruangnya, b = nomor tab, k = kehalusan
    const x=clamp((scrollY-q.atas)/Math.max(1,q.t-this.lh))*(q.b-SISA); // posisi gulir dalam hitungan tab
    const awal=b?b-.35:0,akhir=b<q.b-1?b+.65:q.b-SISA;    // batas tab ini
    const diam=b?(awal+akhir)/2:0;                        // titik tenangnya: di tengah, atau di awal untuk tab pertama
    const o=clamp((x-diam)/(x>diam?akhir-diam:Math.max(.01,diam-awal)),-1,1); // sudah sejauh mana dari titik tenang, -1 sampai 1
    const y=o>0?-20*o:-34*o;                              // naik paling jauh 20 piksel, turun paling jauh 34 piksel
    if(q.pb!==b){                                         // kalau tabnya baru berganti
      q.pn&&(q.pn.style.translate='');                    // kembalikan letak tab yang lama
      q.pb=b;                                             // catat nomor tabnya
      q.pn=q.el.querySelector(`[data-panel="${b}"]`);     // ambil isi tab yang baru
      q.py=y                                              // mulai dari letak barunya
    }                                                     // akhir dari: kalau tabnya baru berganti
    q.py+=(y-q.py)*k;                                     // bergerak halus ke sana
    if(q.pn)q.pn.style.translate=`0 ${q.py.toFixed(1)}px` // pasang geserannya
  }                                                       // akhir dari: menggeser isi tab mengikuti gulir
  // tanpa ini, web harus menggerakkan halaman sendiri setelah luncuran berhenti, dan itu terasa telat
  kait(v){                                                // menyalakan atau mematikan kunci posisi bawaan browser, khusus HP
    if(!this.hp||v===this.terkait)return;                 // hanya di HP, dan hanya kalau berubah
    this.terkait=v;                                       // catat
    document.documentElement.classList.toggle('kait',v)   // aturannya ada di gaya.css
  }                                                       // akhir dari: menyalakan atau mematikan kunci posisi
  gulirKe(i,b=0,halus=true){                              // menggulir ke ruang i dan tab b
    this.kait(false);                                     // lepas dulu kuncinya, supaya tidak berebut dengan gerakan dari tombol
    const q=this.seksi[i];                                // ruang tujuannya
    if(!q)return;                                         // lewati kalau tidak ada
    this.gulirY(this.letak(q,b),halus)                    // gulir ke sana
  }                                                       // akhir dari: menggulir ke ruang i dan tab b
  gulirY(y,halus=true){                                   // menggulir ke posisi y
    if(!this.lenis){                                      // kalau gulir halus tidak dipakai
      scrollTo({top:y,behavior:halus&&!this.tenang.matches&&!uji?'smooth':'instant'}); // pakai gulir bawaan browser
      return                                              // selesai
    }                                                     // akhir dari: kalau gulir halus tidak dipakai
    if(!halus){                                           // kalau diminta langsung lompat
      this.otomatis=false;                                // tidak ada gerakan otomatis
      this.lenis.scrollTo(y,{immediate:true,force:true}); // lompat tanpa gerakan
      this.yl=scrollY;                                    // catat posisi barunya supaya lompatannya tidak dikira guliran
      return                                              // selesai
    }                                                     // akhir dari: kalau diminta langsung lompat
    this.otomatis=true;                                   // tandai sedang digerakkan web
    const selesai=()=>{this.otomatis=false};              // tugas saat sampai
    const j=Math.abs(y-scrollY)/this.lh;                  // jaraknya dalam jumlah layar
    // ↓ lama gerakannya 0,8 sampai 2,1 detik tergantung jarak
    this.lenis.scrollTo(y,{onComplete:selesai,duration:clamp(.75+j*.22,.8,2.1),easing:u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2})
  } // akhir dari: menggulir ke posisi y
  // kalau gulirnya berhenti di antara dua ruang, liftnya diteruskan sampai
  saatRoda(e){                                               // dijalankan tiap roda mouse atau trackpad digulir
    if(e.type!=='wheel')return true;                         // selain roda dan trackpad, biarkan seperti biasa
    const n=performance.now(),d=e.deltaMode?99:Math.abs(e.deltaY); // waktu sekarang dan jauh gulirannya
    this.ekor=d<=3?this.ekor+Math.min(50,n-this.roda):0;     // hitung lama trackpad meluncur pelan setelah jari diangkat
    this.roda=n;                                             // catat waktunya
    if(!this.otomatis)return true;                           // tidak sedang dibantu, biarkan seperti biasa
    if(d<=12&&Math.sign(e.deltaY)===this.ag){                // hanya sisa luncuran searah
      if(e.cancelable)e.preventDefault();                    // jangan sampai mengganggu gerakan yang sedang jalan
      return false                                           // abaikan
    }                                                        // akhir dari: hanya sisa luncuran searah
    this.otomatis=false;                                     // pengunjung menggulir lagi, ikuti pengunjung
    return true                                              // jalankan seperti biasa
  }                                                          // akhir dari: dijalankan tiap roda mouse atau trackpad digulir
  sampaikan(dt){                                             // kalau berhenti di antara dua ruang, bantu sampai ke ruang terdekat
    const y=scrollY,g=y-this.yl,L=this.lenis;                // posisi sekarang, pergeserannya, dan gulir halus
    this.yl=y;                                               // catat posisinya
    if(!L)return;                                            // tidak ada gulir halus
    if(this.otomatis&&L.isScrolling)return;                  // masih digerakkan web, tunggu sampai selesai
    this.otomatis=false;                                     // sudah selesai
    this.vg+=(g-this.vg)*.3;                                 // pergeseran rata rata, supaya jari yang bergetar sedikit tidak mengubah arah
    const geser=Math.abs(g)>.6,gr=this.sentuh?this.vg:g;     // benar kalau halaman masih bergeser, dan pergeseran yang dipakai menentukan arah
    if(Math.abs(gr)>.6)this.ag=Math.sign(gr);                // catat arahnya: 1 turun, -1 naik. Dicatat juga selama jari masih menempel
    if(this.sentuh||this.terkait)return;                     // jari masih menyentuh, atau browser yang mengatur berhentinya
    this.diam=geser?0:this.diam+dt;                          // hitung lama diamnya
    const halus=L.isScrolling==='smooth';                    // benar kalau digulir pakai roda atau trackpad
    // ↓ roda atau trackpad: mulai membantu begitu gulirannya selesai. Layar sentuh: tunggu sampai benar benar berhenti
    if(halus?performance.now()-this.roda<110&&this.ekor<80:this.diam<(this.hp?.15:.1))return;
    const s=this.seksi,u=halus?L.targetScroll:y;             // daftar ruang, dan posisi berhentinya nanti
    for(let i=0;i<s.length-1;i++){                           // periksa tiap celah antar ruang
      const q=s[i],a=q.atas+q.t-this.lh,b=q.atas+q.t;        // awal dan akhir celahnya
      if(u>a+1&&u<b-1){                                      // kalau berhentinya di dalam celah
        const f=(u-a)/(b-a);                                 // sudah sejauh mana
        // ↓ tujuannya sesuai arah gerak, tapi geseran yang kecil sekali dibiarkan
        // ↓ di HP: lewat 30 persen diteruskan, kurang dari itu dikembalikan. Di laptop geseran kecil dibiarkan
        const ke=this.hp?(this.ag>0?(f>.3?b:a):(f<.7?a:b)):this.ag>0?(f>.14?b:null):(f<.86?a:null);
        if(ke===null)return;                                 // tidak perlu dibantu
        this.otomatis=true;                                  // tandai sedang digerakkan web
        const j=Math.abs(ke-y)/this.lh,selesai=()=>{this.otomatis=false}; // jaraknya dalam jumlah layar, dan tugas saat sampai
        // ↓ di HP: berangkat dan berhenti pelan, 0,6 sampai 1,1 detik, supaya terasa seperti diantar bukan ditarik
        if(this.hp)L.scrollTo(ke,{duration:clamp(.55+j*.7,.6,1.1),easing:x=>.5-Math.cos(Math.PI*x)/2,onComplete:selesai});
        // ↓ di laptop: langsung melaju lalu berhenti pelan, lamanya 0,42 sampai 0,8 detik tergantung jarak
        else L.scrollTo(ke,{duration:clamp(.4+j*.4,.42,.8),easing:x=>1-Math.pow(1-x,3),onComplete:selesai});
        return                                               // selesai
      }                                                      // akhir dari: kalau berhentinya di dalam celah
    }                                                        // akhir dari: periksa tiap celah antar ruang
    if(!this.hp)return;                                      // sisanya khusus HP
    const z=s[s.length-1],kaki=document.documentElement.scrollHeight-innerHeight; // ruang terakhir dan ujung bawah halaman
    if(y<=z.atas+z.t-this.lh+1||y>=kaki-2)this.kait(true)    // sudah berhenti pas di tempatnya, usapan berikutnya diatur browser
  }                                                          // akhir dari: kalau berhenti di antara dua ruang, bantu sampai ke
  langkah(dt,tanpaGambar){                                   // menggerakkan semuanya satu langkah
    const S=this.S,D=this.D;                                 // keadaan dan dunia sekarang
    if(!D)return;                                            // berhenti kalau dunianya belum ada
    const tn=this.tenang.matches;                            // benar kalau gerakan dikurangi
    if(!uji&&!this.jeda&&this.terbuka)this.sampaikan(dt);    // bantu kalau berhenti di antara ruang
    if(!this.terbuka)this.kait(false);                       // waktu pindah halaman kuncinya dilepas
    S.t+=tn?0:dt;                                            // tambah waktu
    if(this.terbuka)S.datang=tn?4:S.datang+dt;               // berapa detik sejak web dibuka, dipakai kereta di Beranda
    const [P,f]=this.posisi();                               // ruang dan tab yang dituju
    S.Pt=P;                                                  // catat ruang yang dituju
    const l=S.P,kc=1-Math.exp(-dt*(tn?30:this.hp?120:15));  // seberapa cepat gambar mengejar gulir. Di HP 120 supaya menempel di jari, di laptop 15
    S.P+=(P-S.P)*kc;                                         // bergerak mendekati tujuan
    if(Math.abs(P-S.P)<.0005)S.P=P;                          // kalau sudah sangat dekat, anggap sampai
    const la=this.kini==='beranda'&&S.P<.63;                 // benar kalau sedang melihat langit di Beranda
    if(la!==this.la){                                        // hanya kalau berubah
      this.la=la;                                            // catat
      document.documentElement.classList.toggle('langit',la) // beri tahu aturan tampilan
    }                                                        // akhir dari: hanya kalau berubah
    S.v+=((S.P-l)/Math.max(dt,.001)-S.v)*(1-Math.exp(-dt*8)) // kecepatan gulir, dihaluskan
    D.bangun(Math.round(P));                                 // bangun ruang yang dituju kalau belum ada
    S.arah=this.arah;                                        // arah gerak
    if(!this.jeda||uji)S.masuk=tn?1:Math.min(1,S.masuk+dt/1.7); // kemajuan gerakan masuk, lamanya 1,7 detik. Langsung selesai kalau gerakan dikurangi
    S.keluar=this.pergi?Math.min(1,S.keluar+dt/.42):0        // kemajuan gerakan keluar, lamanya 0,42 detik
    const ki=Math.floor(P+.0001);                            // nomor ruang sekarang
    for(let i=0;i<S.fase.length;i++){                        // untuk tiap ruang
      const b=(this.seksi[i]?.b||1)-1, tj=i<ki?b:i>ki?0:f;   // tab yang dituju di ruang ini
      S.fase[i]+=(tj-S.fase[i])*(1-Math.exp(-dt*(tn?30:this.hp?13:9))) // bergerak halus ke tab itu
    }                                                        // akhir dari: untuk tiap ruang
    const p=S.ptr;                                           // catatan kursor
    p.aktif-=dt;                                             // kurangi waktu aktifnya
    let tx=p.tx,ty=p.ty;                                     // letak kursor
    if(p.aktif<=0){tx=Math.sin(S.t*.5)*.5;ty=Math.sin(S.t*.37+1)*.3} // kalau kursor diam, buat gerakan pelan sendiri
    const k=1-Math.exp(-dt*4);                               // kecepatan mengejar kursor
    p.x+=(tx-p.x)*k;                                         // kejar kanan kiri
    p.y+=(ty-p.y)*k                                          // kejar atas bawah
    // teks: masuk dan keluar mengikuti arah lift, panel berganti waktu pindah babak
    const laju=Math.abs(S.v);                     // kecepatan gulir tanpa arah
    for(let i=0;i<this.seksi.length;i++){         // untuk tiap ruang
      const q=this.seksi[i],d=S.P-i,a=Math.abs(d) // ruang ini dan jaraknya dari pandangan
      // ↓ teks tampil kalau ruangnya dekat dan gulirnya tidak terlalu cepat
      const ada=this.terbuka&&a<(q.ada==='ada'?.3:.6)&&(laju<3.4||a<.12),
        // ↓ keadaan teks: ada, belum datang, atau sudah lewat
        st=ada?'ada':!this.terbuka?(this.pergi?(this.arah>0?'lewat':'belum'):(this.arah>0||!q.ada?'belum':'lewat')):d>0?'lewat':'belum'
      if(st!==q.ada){                                  // hanya kalau berubah
        q.ada=st;                                      // catat
        q.el.dataset.ada=st;                           // beri tahu aturan tampilan
        if(ada)this.saatMasuk?.(q.el)                  // jalankan gerakan teksnya
      }                                                // akhir dari: hanya kalau berubah
      if(a<1.05&&!tn){                                 // teks ikut bergeser bersama dunia 3D
        const y=D.geserTeks(i);                        // jauh geserannya
        q.l.style.transform=Math.abs(y)<.3?'':`translate3d(0,${y.toFixed(1)}px,0)` // pasang geserannya
      }                                                // akhir dari: teks ikut bergeser bersama dunia 3D
      const b=Math.round(i===ki?f:i<ki?q.b-1:0);       // nomor tab sekarang
      if(this.hp&&!tn&&q.b>1&&a<1)this.ikutJari(q,b,kc); // di HP: isi tab ikut bergeser bersama jari
      if(b!==q.ak){                                    // hanya kalau berubah
        q.ak=q.el._ak=b;                               // catat
        q.el.dataset.babak=b;                          // beri tahu aturan tampilan
        q.el.querySelectorAll('[data-panel]')          // cari semua isi tab
          .forEach(e=>{                                // untuk tiap isi tab
            const k=+e.dataset.panel,y=k===b;          // nomornya, dan benar kalau ini yang dibuka
            e.classList.toggle('aktif',y);             // tandai yang aktif
            e.dataset.k=y?'aktif':k<b?'lewat':'belum'; // yang lain ditandai lewat atau belum
            e.inert=!y;                                // yang tertutup tidak bisa diklik
            e.setAttribute('aria-hidden',!y);          // yang tertutup tidak dibaca pembaca layar
            if(y&&ada)this.saatPanel?.(e)              // jalankan gerakan angkanya
          });                                          // akhir dari: untuk tiap isi tab
        // ↓ tandai tombol tab yang aktif
        q.el.querySelectorAll('[data-tab]').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.tab===b))
      }                                       // akhir dari: hanya kalau berubah
    }                                         // akhir dari: untuk tiap ruang
    const n=Math.round(P);                    // nomor ruang terdekat
    if(n!==this.nk){this.nk=n;this.ubah?.(n)} // beri tahu kalau berganti
    const q=this.seksi.at(-1);                // ruang terakhir
    // ↓ tandai kalau sudah sampai bagian paling bawah
    document.documentElement.classList.toggle('dikaki',!!q&&scrollY-(q.atas+q.t-this.lh)>90)
    document.documentElement.classList.toggle('turun',scrollY>40) // tandai kalau sudah digulir lebih dari 40 piksel
    D.langkah(dt,tn);                            // gerakkan dunia
    this.J.langkah(dt,tn);                       // gerakkan judul 3D
    this.N.langkah(tn);                          // antar huruf nama kalau web baru dibuka
    if(!tanpaGambar)this.r.render(D.sc,D.cam)    // gambar hasilnya ke layar
  }                                              // akhir dari: menggerakkan semuanya satu langkah
  lepas(){                                       // melepas semuanya saat web ditutup
    cancelAnimationFrame(this.raf);              // hentikan gambar
    removeEventListener('resize',this._r);       // berhenti mendengarkan ukuran jendela
    removeEventListener('pointermove',this._m);  // berhenti mendengarkan gerakan kursor
    removeEventListener('pointerdown',this._d);  // berhenti mendengarkan tekanan
    removeEventListener('pointerup',this._u);    // berhenti mendengarkan lepasan
    removeEventListener('touchstart',this._ts);  // berhenti mendengarkan sentuhan
    removeEventListener('touchend',this._te);    // berhenti mendengarkan jari diangkat
    removeEventListener('touchcancel',this._te); // berhenti mendengarkan sentuhan batal
    this.lenis?.destroy();                       // matikan gulir halus
    this.D?.bersih();                            // buang dunia dari memori
    this.r.dispose()                             // matikan alat gambar
  }                                              // akhir dari: melepas semuanya saat web ditutup
}                                                // akhir dari: mesin yang menjalankan semua 3D
