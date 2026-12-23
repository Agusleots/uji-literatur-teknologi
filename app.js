'use strict';
const D=window.DATA,NS='http://www.w3.org/2000/svg',$=q=>document.querySelector(q);
const f=(x,d=1)=>x==null?'–':x.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d}).replace('-','−');
const fp=(x,d=1)=>(x>0?'+':'')+f(x,d);
const el=(t,a={},...k)=>{const e=document.createElement(t);for(const i in a)i==='class'?e.className=a[i]:e.setAttribute(i,a[i]);k.flat().forEach(c=>c!=null&&e.append(c));return e};
const sv=(t,a={},teks)=>{const e=document.createElementNS(NS,t);for(const i in a)e.setAttribute(i,a[i]);if(teks!=null)e.textContent=teks;return e};
const tip=$('#tip');
function pasangTip(n,isi){
  const tampil=(x,y)=>{tip.replaceChildren(...isi().map((s,i)=>el(i?'span':'b',{},s)));tip.style.display='block';const r=tip.getBoundingClientRect();tip.style.left=Math.max(8,Math.min(x+14,innerWidth-r.width-8))+'px';tip.style.top=(y+18+r.height>innerHeight?y-r.height-12:y+18)+'px'};
  n.addEventListener('pointermove',e=>tampil(e.clientX,e.clientY));n.addEventListener('pointerleave',()=>tip.style.display='none');
  n.addEventListener('focus',()=>{const r=n.getBoundingClientRect();tampil(r.left+r.width/2,r.top+r.height/2)});n.addEventListener('blur',()=>tip.style.display='none');
}
const IKON={terjadi:['Didukung data lain','var(--baik)','M3 8l3 3 7-7'],mulai:['Terjadi, lebih lambat','var(--baik)','M3 8l3 3 7-7'],campuran:['Hasilnya campur','var(--awas)','M8 2v7M8 12v1.5'],belum:['Belum terjadi','var(--serius)','M3 8h10'],tidak:['Tidak terjadi','var(--gawat)','M4 4l8 8M12 4l-8 8'],nanti:['Belum bisa dinilai','var(--abu)','M8 3v5l3 2'],ukuran:['Tidak dinilai','var(--abu)','M4 6h8M4 10h8'],
SEARAH:['Sesuai paper','var(--baik)','M3 8l3 3 7-7'],BERLAWANAN:['Berlawanan','var(--gawat)','M4 4l8 8M12 4l-8 8'],'BELUM TERLIHAT':['Belum terlihat','var(--serius)','M3 8h10'],'BELUM BISA DINILAI':['Belum bisa dinilai','var(--abu)','M8 3v5l3 2'],
Turun:['Turun','var(--gawat)','M8 3v9M4 8l4 4 4-4'],Menyusut:['Menyusut','var(--gawat)','M8 3v9M4 8l4 4 4-4'],'Mulai menyusut':['Mulai menyusut','var(--serius)','M8 3v9M4 8l4 4 4-4'],Bertambah:['Bertambah','var(--baik)','M8 13V4M4 8l4-4 4 4'],'Belum terlihat berubah':['Belum terlihat berubah','var(--abu)','M3 8h10'],
'Lebih tinggi di dua ukuran':['Lebih terpapar menurut kedua skor','var(--biru)','M8 13V4M4 8l4-4 4 4'],'Lebih rendah di dua ukuran':['Lebih rendah menurut kedua skor','var(--biru)','M8 3v9M4 8l4 4 4-4'],'Dua ukuran berlawanan':['Kedua skor berlawanan','var(--awas)','M4 4l8 8M12 4l-8 8'],'Lebih tinggi di satu ukuran saja':['Lebih terpapar menurut satu skor saja','var(--abu)','M8 13V4M4 8l4-4 4 4'],'Lebih rendah di satu ukuran saja':['Lebih rendah menurut satu skor saja','var(--abu)','M8 3v9M4 8l4 4 4-4'],'Sekitar rata-rata':['Bedanya belum cukup pasti','var(--abu)','M3 8h10'],'Responden sedikit, kasar':['Respondennya terlalu sedikit untuk disimpulkan','var(--abu)','M8 2v7M8 12v1.5']};
function tanda(k){const [t,c,p]=IKON[k],s=sv('svg',{viewBox:'0 0 16 16','aria-hidden':'true'});s.append(sv('path',{d:p,fill:'none',stroke:c,'stroke-width':2.6,'stroke-linecap':'round','stroke-linejoin':'round'}));return el('span',{class:'tanda'},s,t)}
const skala=(a,b,p,q)=>x=>p+(x-a)/(b-a)*(q-p);
function titik(a,b,n=5){const m=(b-a)/n,p=10**Math.floor(Math.log10(m)),s=[1,2,2.5,5,10].find(k=>k*p>=m)*p,r=[];for(let v=Math.ceil(a/s-1e-9)*s;v<=b+1e-9;v+=s)r.push(+v.toFixed(6));return r}
const ukur=document.createElement('canvas').getContext('2d');
/* Bungkus label menjadi beberapa baris selebar w piksel. */
function bungkus(t,w){ukur.font='13px system-ui,"Segoe UI",sans-serif';const R=[];let b='';t.split(' ').forEach(k=>{const c=b?b+' '+k:k;if(b&&ukur.measureText(c).width>w){R.push(b);b=k}else b=c});R.push(b);return R}
function label(s,x,y,anchor,B){B.forEach((b,j)=>s.append(sv('text',{x,y:y+j*15,'text-anchor':anchor,class:'kuat'},b)))}
function lebar(w){return Math.max(300,Math.round(w.clientWidth||600))}
const angka=v=>typeof v==='number'||(typeof v==='string'&&/^([+−-]?\d[\d.,]*%?( ?\([^)]*\))?|–|)$/.test(v));
function tabel(kol,brs){
  const N=kol.map((k,i)=>i>0&&brs.every(b=>b[i]==null||angka(b[i]))),des=kol.map((k,i)=>Math.max(0,...brs.map(b=>typeof b[i]==='number'?Math.min(3,(String(b[i]).split('.')[1]||'').length):0)));
  return el('div',{class:'gulir'},el('table',{},el('thead',{},el('tr',{},kol.map((k,i)=>el('th',{scope:'col',class:N[i]?'k':''},k)))),el('tbody',{},brs.map(b=>el('tr',{},b.map((v,i)=>el('td',{class:N[i]?'k':''},typeof v==='number'?f(v,des[i]):v==null?'–':v)))))));
}
/* Kartu grafik: judul, keterangan, grafik, dan kembaran tabel. */
function kartu(id,{judul,ket,catat,legenda,gambar,tbl}){
  const w=typeof id==='string'?$('#'+id):id;w.classList.add('kartu');let mode=false;
  const btn=el('button',{type:'button','aria-pressed':'false'},'Lihat tabel'),isi=el('div');
  const g=()=>{isi.replaceChildren();if(mode)isi.append(tabel(...tbl()));else{if(legenda)isi.append(el('div',{class:'legenda'},legenda.map(([c,t,b])=>{const i=el('i',{class:b?'bulat':''});i.style.background=c;if(b==='kosong'){i.style.background='var(--kartu)';i.style.boxShadow='inset 0 0 0 2px '+c}return el('span',{},i,t)})));const h=el('div');isi.append(h);gambar(h)}};
  btn.onclick=()=>{mode=!mode;btn.setAttribute('aria-pressed',mode);btn.textContent=mode?'Lihat grafik':'Lihat tabel';g()};
  w.replaceChildren(el('div',{class:'kepala'},el('h3',{},judul),btn),ket?el('p',{class:'ket'},ket):'',isi,catat?el('p',{class:'catat'},catat):'');
  g();let L=w.clientWidth;new ResizeObserver(()=>{if(Math.abs(w.clientWidth-L)>4){L=w.clientWidth;if(!mode)g()}}).observe(w);
  return g;
}
/* Titik dengan selang 95%. Titik penuh: selang tidak memuat nol. */
function selang(h,R,{min,max,satuan='%',des=1,taraf=false}){
  const fs=taraf?f:fp,su=satuan==='%'?'%':' '+satuan;
  const W=lebar(h),kecil=W<560,L=kecil?8:Math.min(270,W*.36),B=R.map(r=>bungkus(r.n,kecil?W-4:L-12)),m=Math.max(...B.map(b=>b.length)),t=kecil?31+15*m:Math.max(34,15*m+10),X=skala(min,max,L+8,W-58),H=R.length*t+34,s=sv('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':R.map(r=>`${r.n}: ${fs(r.v,des)}${su}`).join('; ')});
  titik(min,max,kecil?4:6).forEach(v=>{s.append(sv('line',{x1:X(v),x2:X(v),y1:0,y2:R.length*t,stroke:v===0?'var(--dua)':'var(--kisi)'}),sv('text',{x:X(v),y:R.length*t+20,'text-anchor':'middle'},fs(v,Number.isInteger(v)?0:max-min<.8?2:1)))});
  R.forEach((r,i)=>{const y=i*t+(kecil?15+15*m:t/2),nyata=taraf||r.lo>0||r.hi<0,a=Math.max(min,r.lo),b=Math.min(max,r.hi);
    label(s,kecil?0:L-8,kecil?i*t+14+15*(m-B[i].length):y+4-7.5*(B[i].length-1),kecil?'start':'end',B[i]);s.append(sv('line',{x1:X(a),x2:X(b),y1:y,y2:y,stroke:'var(--biru)','stroke-width':2,'stroke-linecap':'round'}),sv('circle',{cx:X(r.v),cy:y,r:5,fill:nyata?'var(--biru)':'var(--kartu)',stroke:'var(--biru)','stroke-width':2}),sv('text',{x:W,y:y+4,'text-anchor':'end',class:'kuat'},fs(r.v,des)));
    const q=sv('rect',{x:0,y:i*t,width:W,height:t,rx:4,class:'sasaran',tabindex:0});pasangTip(q,()=>[`${fs(r.v,des)}${su}`,r.n,r.lo===r.hi?'Rentang tidak tersedia':`Rentang 95%: ${fs(r.lo,des)} sampai ${fs(r.hi,des)}`,...(r.x||[])]);s.append(q)});
  h.append(s);
}
const tblSelang=(R,s,d=1)=>()=>[['Yang dihitung',`Nilai (${s})`,'Batas bawah','Batas atas','Hasil'],R.map(r=>[r.n,fp(r.v,d),fp(r.lo,d),fp(r.hi,d),r.lo>0||r.hi<0?'Cukup pasti':'Belum terlihat'])];
/* Batang mendatar, boleh dua seri. */
function batang(h,R,{min=0,max,satuan='%',des=1,warna=['var(--biru)'],seri=['']}){
  const W=lebar(h),kecil=W<560,L=kecil?0:Math.min(250,W*.34),n=seri.length,tb=n>1?12:16,B=R.map(r=>bungkus(r.n,kecil?W-4:L-12)),m=Math.max(...B.map(b=>b.length)),t=kecil?n*tb+19+15*m:Math.max(n*tb+16,15*m+8),X=skala(min,max,L+(min<0?46:4),W-52),H=R.length*t+4,s=sv('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':R.map(r=>`${r.n}: ${r.v.map(v=>f(v,des)).join(', ')} ${satuan}`).join('; ')});
  s.append(sv('line',{x1:X(0),x2:X(0),y1:0,y2:H-4,stroke:'var(--dasar)'}));
  R.forEach((r,i)=>{const y0=i*t+(kecil?7+15*m:(t-n*tb)/2);label(s,kecil?0:L-8,kecil?i*t+15+15*(m-B[i].length):y0+n*tb/2+4-7.5*(B[i].length-1),kecil?'start':'end',B[i]);
    r.v.forEach((v,j)=>{if(v==null)return;const a=X(0),b=X(v),w=Math.abs(b-a),y=y0+j*tb,hh=tb-2,c=Math.min(4,w),kanan=v>=0;
      s.append(sv('path',{d:kanan?`M${a} ${y}h${w-c}a${c} ${c} 0 0 1 ${c} ${c}v${hh-2*c}a${c} ${c} 0 0 1 ${-c} ${c}h${-(w-c)}z`:`M${a} ${y}h${-(w-c)}a${c} ${c} 0 0 0 ${-c} ${c}v${hh-2*c}a${c} ${c} 0 0 0 ${c} ${c}h${w-c}z`,fill:warna[r.w??j]}));
      s.append(sv('text',{x:kanan?b+6:b-6,y:y+hh/2+4,'text-anchor':kanan?'start':'end',class:'kuat'},(min<0?fp:f)(v,des)))});
    const q=sv('rect',{x:0,y:i*t,width:W,height:t,rx:4,class:'sasaran',tabindex:0});pasangTip(q,()=>[`${n===1?(min<0?fp:f)(r.v[0],des)+(satuan==='%'?'%':' '+satuan):r.n}`,...(n===1?[r.n]:r.v.map((v,j)=>`${seri[j]}: ${(min<0?fp:f)(v,des)}${satuan==='%'?'%':' '+satuan}`)),...(r.x||[])]);s.append(q)});
  h.append(s);
}
/* Garis waktu dengan garis bidik. */
function garis(h,T,S,{min=0,max,satuan='%',des=1,tinggi=250}){
  const W=lebar(h),R=54,X=skala(T[0],T[T.length-1],40,W-R),Y=skala(min,max,tinggi-26,10),s=sv('svg',{viewBox:`0 0 ${W} ${tinggi}`,role:'img',tabindex:0,'aria-label':S.map(r=>`${r.n}: ${f(r.v[0],des)} (${T[0]}) ke ${f(r.v[r.v.length-1],des)} (${T[T.length-1]})`).join('; ')});
  titik(min,max,4).forEach(v=>s.append(sv('line',{x1:40,x2:W-R,y1:Y(v),y2:Y(v),stroke:'var(--kisi)'}),sv('text',{x:32,y:Y(v)+4,'text-anchor':'end'},f(v,Number.isInteger(v)?0:1))));
  const lk=T.length>12?(W<560?10:5):1;T.forEach((t,i)=>{if(T.length>12?t%lk===0:(W>460||i%2===0))s.append(sv('text',{x:X(t),y:tinggi-6,'text-anchor':'middle'},t))});
  S.forEach(r=>{s.append(sv('path',{d:r.v.map((v,i)=>(i?'L':'M')+X(T[i]).toFixed(1)+' '+Y(v).toFixed(1)).join(''),fill:'none',stroke:r.c,'stroke-width':2,'stroke-linejoin':'round','stroke-linecap':'round'}));const n=T.length-1;s.append(sv('circle',{cx:X(T[n]),cy:Y(r.v[n]),r:4,fill:r.c,stroke:'var(--kartu)','stroke-width':2}))});
  const n=T.length-1,lb=S.map(r=>({r,y:Y(r.v[n])})).sort((a,b)=>a.y-b.y);lb.forEach((q,i)=>{if(i&&q.y<lb[i-1].y+13)q.y=lb[i-1].y+13});const lebih=lb.length?Math.max(0,lb[lb.length-1].y-(tinggi-26)):0;lb.forEach(q=>s.append(sv('text',{x:X(T[n])+9,y:q.y-lebih+4,class:'kuat'},f(q.r.v[n],des))));
  const g=sv('line',{y1:10,y2:tinggi-26,stroke:'var(--dua)',visibility:'hidden'}),q=sv('rect',{x:36,y:0,width:W-R-32,height:tinggi,fill:'transparent'});let k=T.length-1;s.append(g,q);
  const isi=()=>[String(T[k]),...S.map(r=>`${r.n}: ${f(r.v[k],des)}${satuan==='%'?'%':satuan?' '+satuan:''}`)],set=()=>{g.setAttribute('x1',X(T[k]));g.setAttribute('x2',X(T[k]));g.setAttribute('visibility','visible')};
  const cari=e=>{const b=s.getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width;k=T.reduce((m,t,i)=>Math.abs(X(t)-x)<Math.abs(X(T[m])-x)?i:m,0);set()};
  q.addEventListener('pointermove',cari);q.addEventListener('pointerleave',()=>g.setAttribute('visibility','hidden'));pasangTip(q,isi);
  s.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();k=Math.max(0,Math.min(T.length-1,k+(e.key==='ArrowLeft'?-1:1)));set();q.dispatchEvent(new Event('focus'))}});s.addEventListener('blur',()=>{g.setAttribute('visibility','hidden');tip.style.display='none'});
  h.append(s);
}
const LS=[['var(--biru)','Cukup pasti (rentang 95% tidak melewati nol)','penuh'],['var(--biru)','Belum terlihat (rentangnya melewati nol)','kosong']];

/* ===== Literatur ===== */
const BACA={penuh:'Seluruh isinya',abstrak:'Ringkasan atau halaman resminya',sekunder:'Hanya kutipan dari sumber lain. Masih perlu dicek ke karya aslinya'};
function literatur(){
  const pj=$('#pilih-jenis'),pr=$('#pilih-rep'),w=$('#daftar-lit');
  [...new Set(D.literatur.map(x=>x.jenis))].forEach(j=>pj.append(el('option',{value:j},j)));
  const g=()=>{w.replaceChildren();const L=D.literatur.filter(x=>(!pj.value||x.jenis===pj.value)&&(!pr.value||(pr.value==='ya')===!!x.replikasi));$('#jml-lit').textContent=L.length+' karya';
    D.babak.forEach(b=>{const M=L.filter(x=>x.babak===b);if(!M.length)return;w.append(el('h3',{class:'babak'},b));M.forEach(x=>{
      const dl=el('dl',{});const tb=(a,...c)=>dl.append(el('dt',{},a),el('dd',{},...c));
      tb('Yang diklaim',x.klaim);tb('Jabatan yang disebut',x.jabatan);tb('Yang terjadi',x.realita);
      x.replikasi?tb('Hasil di Indonesia',D.paper[x.replikasi].hasil+' ',el('a',{href:'#paper-'+x.replikasi},'Buka hitungan lengkapnya')):tb('Belum dihitung ulang karena',x.alasan);
      tb('Yang sudah dibaca',BACA[x.baca]);tb('Sumber',x.sumber.flatMap(([n,u],i)=>[i?', ':'',el('a',{href:u,target:'_blank',rel:'noopener'},n)]));
      w.append(el('details',{class:'lit'},el('summary',{},el('span',{class:'th'},String(x.tahun)),el('span',{},el('span',{class:'jd'},x.judul),el('span',{class:'pn'},x.penulis)),tanda(x.status)),dl))})})};
  pj.onchange=pr.onchange=g;g();
}
/* ===== Jabatan ===== */
function jabatan(){
  const J=D.jabatan,U=[...J].sort((a,b)=>b.fo-a.fo),pf=r=>f(r.fo,r.fo<.1?3:2);
  kartu('g-us',{judul:'Amerika Serikat: perubahan porsi pekerja dari 2012-2014 ke 2023-2025',ket:'Dalam persen. Diurutkan dari jabatan yang peluangnya paling tinggi untuk digantikan komputer menurut Frey dan Osborne (angka dalam kurung, 0 sampai 1). Kalau skornya tepat, batang paling atas turun paling banyak.',
    gambar:h=>batang(h,U.map(r=>({n:`${r.nama} (${pf(r)})`,v:[r.us],x:[`Jumlah orang: ${fp(r.us_orang)}%`,`Porsi dari 2001-2003 ke 2012-2014: ${fp(r.pre)}%`]})),{min:-75,max:20}),
    tbl:()=>[['Jabatan','Peluang (paper)','Perubahan porsi (%)','Perubahan jumlah orang (%)','Perubahan porsi sebelum paper terbit (%)','Kesimpulan'],U.map(r=>[r.nama,pf(r),fp(r.us),fp(r.us_orang),fp(r.pre),r.vonis_us])],
    catat:'Yang dihitung pekerja upahan penuh waktu, dibagi semua pekerja penuh waktu, memakai rata-rata tiga tahun. Di tabel, kolom "sebelum paper terbit" membandingkan 2001-2003 dengan 2012-2014. Sampel telemarketer dan juru ketik kecil. Kode jabatan AS berubah sekitar 2011 dan 2020. Sumber: data BLS dari FRED.'});
  const I=J.filter(r=>r.idn!=null&&r.kode!==5244).sort((a,b)=>a.idn-b.idn);
  kartu('g-id',{judul:'Indonesia: perubahan porsi pekerja dari Agustus 2022 ke Agustus 2024',ket:'Dalam persen, untuk jabatan yang sama menurut KBJI 2014. Garis mendatar menunjukkan rentang 95%.',legenda:LS,gambar:h=>selang(h,I.map(r=>({n:r.nama,v:r.idn,lo:r.id_lo,hi:r.id_hi,x:[`${f(r.id22)} ribu → ${f(r.id24)} ribu orang`,`Sampel: ${r.n22} dan ${r.n24}`]})),{min:-60,max:80}),
    tbl:()=>[['Jabatan','2022 (ribu orang)','2024 (ribu orang)','Perubahan porsi (%)','Rentang 95%','Hasil'],I.map(r=>[r.nama,f(r.id22),f(r.id24),fp(r.idn),`${fp(r.id_lo)} sampai ${fp(r.id_hi)}`,r.vonis_id])],
    catat:'Karena ada beberapa jabatan yang diuji sekaligus, sebagian penurunan bisa muncul karena kebetulan. Setelah hal itu diperhitungkan (koreksi Holm), tidak satu pun penurunannya masih cukup pasti. Telemarketer tidak ditampilkan karena di Indonesia kodenya (5244) kebanyakan berisi penjual daring. Sumber: Sakernas Agustus, diolah.'});
  const p=$('#pilih-jab');J.forEach((r,i)=>p.append(el('option',{value:i},r.nama)));p.value=3;let r=J[3];
  const g=kartu('g-seri',{judul:'Lihat satu jabatan di Amerika Serikat dari tahun ke tahun',ket:'Porsi pekerja penuh waktu. Rata-rata 2012-2014 dijadikan 100, jadi angka 50 berarti tinggal separuhnya.',gambar:h=>garis(h,D.tahun_us,[{n:r.nama,v:r.indeks,c:'var(--biru)'}],{max:Math.ceil(Math.max(...r.indeks)/50)*50,satuan:'',des:0}),tbl:()=>[['Tahun','Indeks','Ribu orang'],D.tahun_us.map((t,i)=>[String(t),f(r.indeks[i],0),f(r.orang[i],0)])]});
  p.onchange=()=>{r=J[p.value];g()};
  kartu('g-kantor',{judul:'Pekerja kantor dan administrasi di Amerika Serikat',ket:'Persen dari semua pekerja, 1983 sampai 2025.',gambar:h=>garis(h,D.kantor.tahun,[{n:'Kantor dan administrasi',v:D.kantor.pangsa,c:'var(--biru)'}],{max:20}),tbl:()=>[['Tahun','Porsi (%)','Ribu orang'],D.kantor.tahun.map((t,i)=>[String(t),f(D.kantor.pangsa[i]),f(D.kantor.orang[i],0)])],catat:'Lompatan pada 2020 berasal dari pandemi dan pergantian kode jabatan sekaligus. Sumber: data BLS dari FRED, seri LNU02032207 dan LNU02000000.'});
  kartu('g-tu',{judul:'Pekerja tata usaha di Indonesia',ket:'Persen dari pekerja di luar pertanian.',gambar:h=>garis(h,D.tu.tahun,[{n:'Tata usaha',v:D.tu.pangsa,c:'var(--biru)'}],{max:10}),tbl:()=>[['Tahun','Porsi (%)'],D.tu.tahun.map((t,i)=>[String(t),f(D.tu.pangsa[i],2)])],catat:'Porsinya hampir tetap pada 2015 sampai 2018, lalu turun terutama antara 2018 dan 2021, sebelum ada AI generatif. Data 2016, 2017, 2019, dan 2020 tidak tersedia dengan kode jabatan yang sama.'});
}
/* ===== Replikasi per paper ===== */
const WARNA=[1,2,3,4,5,6,7].map(i=>`var(--s${i})`),ASLI={ya:'Dihitung ulang',sesuai:'Dihitung ulang dengan penyesuaian',pakai:'Memakai skor aslinya',tidak:'Tidak bisa atau belum diulang'};
function rentang(V,nol=true){let a=Math.min(...V),b=Math.max(...V);if(nol){a=Math.min(0,a);b=Math.max(0,b)}const s=(b-a||1)*.06;return[a<0||!nol?a-s:0,b>0||!nol?b+s:0]}
function blok(b,w){
  const S=b.satuan||'',ket=S&&S!=='%'?'Satuan: '+S+'.':S==='%'?'Dalam persen.':'';
  if(b.t==='tabel'){w.className='kartu'+(b.kolom.length>4?' penuh':'');w.append(el('h3',{},b.judul),tabel(b.kolom,b.baris));if(b.catat)w.append(el('p',{class:'catat'},b.catat));return w}
  if(b.t==='selang'){const[min,max]=rentang(b.baris.flatMap(r=>[r.lo,r.hi]));kartu(w,{judul:b.judul,ket,catat:b.catat,legenda:b.taraf?null:LS,gambar:h=>selang(h,b.baris,{min,max,satuan:S,des:b.des,taraf:b.taraf}),tbl:b.taraf?()=>[['Yang dihitung','Nilai','Batas bawah','Batas atas'],b.baris.map(r=>[r.n,f(r.v,b.des),f(r.lo,b.des),f(r.hi,b.des)])]:tblSelang(b.baris,S||'nilai',b.des)})}
  if(b.t==='garis'){const R=b.seri.map((r,i)=>({n:r.n,v:r.y,c:WARNA[i]})),V=R.flatMap(r=>r.v),[lo,hi]=rentang(V,b.min===0),min=b.min??lo;kartu(w,{judul:b.judul,ket,catat:b.catat,legenda:R.length>1?R.map(r=>[r.c,r.n]):null,gambar:h=>garis(h,b.x,R,{min,max:hi,satuan:S,des:b.des}),tbl:()=>[['Tahun',...R.map(r=>r.n)],b.x.map((t,i)=>[String(t),...R.map(r=>f(r.v[i],Math.max(1,b.des)))])]})}
  if(b.t==='batang'){const n=b.seri.length,V=b.baris.flatMap(r=>r.v).filter(v=>v!=null),[min,max]=rentang(V);kartu(w,{judul:b.judul,ket,catat:b.catat,legenda:n>1?b.seri.map((s,i)=>[WARNA[i],s]):null,gambar:h=>batang(h,b.baris,{min,max,satuan:S,des:b.des,seri:n>1?b.seri:[''],warna:WARNA}),tbl:()=>[['Yang dihitung',...(n>1?b.seri:['Nilai'])],b.baris.map(r=>[r.n,...r.v.map(v=>f(v,b.des))])]})}
  return w;
}
function vonis(v){return el('span',{class:'vns'},tanda(v.k),v.tergantung?el('span',{class:'syarat'},'berubah kalau cara hitungnya diganti'):null)}
function lembar(id){
  const p=D.paper[id],w=$('#lembar'),u=Object.entries(p.vonis.uji||{});
  const dl=el('dl',{class:'fakta'});const tb=(a,...c)=>dl.append(el('dt',{},a),el('dd',{},...c));
  tb('Klaim paper',p.klaim);tb('Yang diuji di sini',p.uji);tb('Hasil di Indonesia',p.hasil);tb('Kesimpulan',vonis(p.vonis));
  if(u.length)tb('Kalau cara hitungnya diganti',el('ul',{class:'uji'},u.map(([n,k])=>el('li',{},el('span',{},n),tanda(k)))));
  const kisi=el('div',{class:'kisi2 rapatkan bawah'});
  w.replaceChildren(el('div',{class:'kartu'},el('p',{class:'pn'},`${p.penulis}, ${p.tahun}`),el('h3',{class:'jp'},p.judul),dl,el('details',{class:'naskah'},el('summary',{},'Bagian paper mana yang dihitung ulang'),tabel(['Bagian paper','Isinya','Di sini','Keterangan'],p.asli.map(r=>[r[0],r[1],ASLI[r[2]],r[3]||''])))),kisi);
  p.blok.forEach(b=>{const k=el('div');kisi.append(k);blok(b,k)});
}
function replikasi(){
  const w=$('#daftar-paper'),ps=$('#pilih-paper'),B={};
  const pilih=(id,gulir)=>{ps.value=id;Object.entries(B).forEach(([k,b])=>b.setAttribute('aria-pressed',k===id));lembar(id);if(gulir)$('#paper').scrollIntoView()};
  D.kelompok.forEach(k=>{const og=el('optgroup',{label:k.n});ps.append(og);w.append(el('h3',{class:'babak'},k.n),el('p',{class:'ket'},k.k));k.id.forEach(id=>{const p=D.paper[id];og.append(el('option',{value:id},`${p.tahun}: ${p.penulis}`));
    const b=B[id]=el('button',{type:'button',class:'pap','aria-pressed':'false'},el('span',{class:'th'},String(p.tahun)),el('span',{},el('span',{class:'jd'},p.penulis),el('span',{class:'pn'},p.hasil)),vonis(p.vonis));b.onclick=()=>{location.hash==='#paper-'+id?pilih(id,true):location.hash='paper-'+id};w.append(b)})});
  const urut=D.kelompok.flatMap(k=>k.id),geser=d=>{const i=urut.indexOf(ps.value);location.hash='paper-'+urut[(i+d+urut.length)%urut.length]};
  ps.onchange=()=>location.hash='paper-'+ps.value;$('#paper-sebelum').onclick=()=>geser(-1);$('#paper-sesudah').onclick=()=>geser(1);
  const baca=()=>{const m=location.hash.match(/^#paper-(\w+)$/);if(m&&D.paper[m[1]]){pilih(m[1],true);return true}};
  addEventListener('hashchange',baca);if(!baca())pilih('alm2003',false);
}
/* ===== Pendidikan ===== */
function pendidikan(){
  const L=D.lulusan;
  kartu('g-nganggur',{judul:'Pengangguran lulusan S1, umur 22 sampai 29',ket:'Persen dari lulusan yang bekerja atau mencari kerja, Agustus 2022 dan 2024.',legenda:[['var(--abu)','2022'],['var(--biru)','2024']],gambar:h=>batang(h,L.map(r=>({n:r.n,v:r.nganggur,x:[`Sampel 2024: ${f(r.n24,0)}`]})),{max:22,seri:['2022','2024'],warna:['var(--abu)','var(--biru)']}),tbl:()=>[['Jurusan S1','2022 (%)','2024 (%)','Galat baku 2024'],L.map(r=>[r.n,f(r.nganggur[0]),f(r.nganggur[1]),f(r.se24)])],catat:D.selisih_nganggur});
  kartu('g-upah',{judul:'Upah tengah karyawan lulusan S1, umur 22 sampai 29',ket:'Juta rupiah per bulan. Kenaikan harga (inflasi) belum diperhitungkan.',legenda:[['var(--abu)','2022'],['var(--biru)','2024']],gambar:h=>batang(h,L.map(r=>({n:r.n,v:r.upah})),{max:5,satuan:' juta',seri:['2022','2024'],warna:['var(--abu)','var(--biru)']}),tbl:()=>[['Jurusan S1','2022 (juta Rp)','2024 (juta Rp)'],L.map(r=>[r.n,f(r.upah[0]),f(r.upah[1])])],catat:D.selisih_upah});
  const P=D.prodi;
  kartu('g-tutup',{judul:'Prodi yang pernah ditutup di 122 PTN',ket:'Persen prodi yang sudah tutup dari semua prodi yang pernah tercatat.',gambar:h=>batang(h,P.map(r=>({n:r.n,v:[r.tutup_pct[0]],w:r.n==='Semua prodi'?1:0,x:[`${f(r.tutup,0)} tutup dari ${f(r.total,0)}`,`Rentang 95%: ${f(r.tutup_pct[1])} sampai ${f(r.tutup_pct[2])}`]})),{max:45,warna:['var(--biru)','var(--abu)']}),tbl:()=>[['Bidang','Tercatat','Aktif','Tutup','Berubah bentuk','Tutup (%)','Rentang 95%'],P.map(r=>[r.n,f(r.total,0),f(r.aktif,0),f(r.tutup,0),f(r.alih,0),f(r.tutup_pct[0]),`${f(r.tutup_pct[1])} sampai ${f(r.tutup_pct[2])}`])],catat:'Datanya tidak menyebut kapan prodi ditutup. Prodi di kampus swasta belum tercakup.'});
  kartu('g-smk',{judul:'SMK yang membuka jurusan ini',ket:'Persen dari '+f(D.smk_n,0)+' SMK yang punya data jurusan, September 2026.',gambar:h=>batang(h,D.smk.map(r=>({n:r.n,v:[r.p],x:[f(r.j,0)+' sekolah']})),{max:55}),tbl:()=>[['Bidang','Sekolah','Persen'],D.smk.map(r=>[r.n,f(r.j,0),f(r.p)])],catat:'Datanya hanya dari satu waktu, jadi perubahan dari tahun ke tahun belum bisa dilihat.'});
}
/* ===== Paparan AI per jurusan ===== */
function jurusan(){
  const J=D.jurusan,B=J.daftar.filter(r=>r.resp>=100),pb=$('#pilih-bidang'),pj=$('#pilih-jurusan'),dua=B.filter(r=>/dua ukuran$/.test(r.s)&&r.s!=='Dua ukuran berlawanan');
  const P=[['Kelompok besar',J.kelompok],['Yang sama menurut kedua skor',dua],['Semua jurusan',B],...J.bidang.map(b=>[b,B.filter(r=>r.bid===b)])];
  P.forEach(([n,R],i)=>pb.append(el('option',{value:i},`${n} (${R.length})`)));let R;
  const susun=()=>{R=[...P[pb.value][1]].sort((a,b)=>b.b[0]+b.i[0]-a.b[0]-a.i[0]);$('#jml-jur').textContent='Diurutkan menurut rata-rata selisih dari kedua skor'};susun();
  const buat=(id,k,sk,judul,rata,catat)=>kartu(id,{judul,ket:`Selisih poin dari lulusan S1 lain yang bekerja, Agustus 2024. Skornya 0 sampai 100, dan rata-rata semua lulusan S1 ${f(rata)}.`,legenda:LS,catat,
    gambar:h=>{const V=R.flatMap(r=>[...r.b,...r.i]),[min,max]=rentang(V);selang(h,R.map(r=>({n:r.n,v:r[k][0],lo:r[k][1],hi:r[k][2],x:[`Skor: ${f(r[sk])}`,`Responden: ${f(r.resp,0)}`]})),{min,max,satuan:'poin'})},
    tbl:()=>[['Jurusan','Skor','Selisih','Batas bawah','Batas atas','Responden'],R.map(r=>[r.n,f(r[sk]),...r[k].map(v=>fp(v)),f(r.resp,0)])]});
  const G=[buat('g-jur-b','b','sb','Menurut skor Eloundou',J.rata.b,'Skor dari 3.189 uraian tugas KBJI, dinilai AI dan belum diperiksa manusia.'),buat('g-jur-i','i','si','Menurut skor ILO 2025',J.rata.i,'Skor per jabatan dari Gmyrek dkk. (2025).')];
  pb.onchange=()=>{susun();G.forEach(g=>g())};
  [...J.daftar].sort((a,b)=>a.n.localeCompare(b.n,'id')).forEach(r=>pj.append(el('option',{value:r.n},r.n)));pj.value='Akuntansi';
  const beda=(s,[v,a,b])=>`${f(s)}, selisihnya ${fp(v)} poin dari lulusan S1 lain (rentang 95%: ${f(a)} sampai ${f(b)})`;
  const g=()=>{const r=J.daftar.find(r=>r.n===pj.value),dl=el('dl',{class:'fakta'}),tb=(a,...c)=>dl.append(el('dt',{},a),el('dd',{},...c));
    tb('Kesimpulan',tanda(r.s));tb('Skor Eloundou',beda(r.sb,r.b));tb('Skor ILO',beda(r.si,r.i));tb('Di jabatan paling terpapar',`${f(r.g)}% bekerja di jabatan pada dua tingkat paparan AI tertinggi menurut ILO. Rata-rata lulusan S1 ${f(J.rata.g)}%.`);
    tb('Jabatan terbanyak',r.top.map(([n,p])=>`${n} (${p}%)`).join(', '));tb('Guru atau dosen',`${f(r.guru)}%`);tb('Dihitung dari',`${f(r.resp,0)} responden, mewakili sekitar ${f(r.pek)} ribu lulusan S1 yang bekerja.`+(r.resp<100?' Karena respondennya kurang dari 100, anggap angkanya sebagai perkiraan kasar.':''));
    $('#isi-jurusan').replaceChildren(el('h3',{class:'jp'},r.n),dl)};
  pj.onchange=g;g();
}
$('#tema').onclick=()=>{const r=document.documentElement,g=getComputedStyle(r).getPropertyValue('--bg').trim()==='#0b0b0b';r.dataset.tema=g?'terang':'gelap'};
literatur();jabatan();replikasi();pendidikan();jurusan();
