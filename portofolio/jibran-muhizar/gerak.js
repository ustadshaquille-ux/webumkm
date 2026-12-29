// Bar atas ikut warna bagian yang sedang dilihat
const atas=document.getElementById("atas"),bagian=[...document.querySelectorAll("section[data-bg]")];
function warna(){const s=bagian.findLast(x=>x.getBoundingClientRect().top<=40)||bagian[0];const awal=s===bagian[0]&&scrollY<innerHeight*.5;
 atas.style.setProperty("--bg",awal?"transparent":s.dataset.bg);atas.style.setProperty("--fg",s.dataset.fg)}
let tunggu=0;addEventListener("scroll",()=>{if(!tunggu)tunggu=requestAnimationFrame(()=>{tunggu=0;warna()})},{passive:true});addEventListener("resize",warna);warna();
// Layar penuh: gambar atau video Google Drive
const d=document.getElementById("lihat"),isi=d.querySelector(".isi"),semua=[...document.querySelectorAll(".k")];let i=0;
function tampil(n){i=(n+semua.length)%semua.length;const k=semua[i];isi.replaceChildren();let e;
 if(k.dataset.v){e=document.createElement("iframe");e.src=`https://drive.google.com/file/d/${k.dataset.v}/preview`;e.allow="autoplay; fullscreen";e.allowFullscreen=true;e.title=k.getAttribute("aria-label")}
 else{e=new Image();e.src=k.dataset.b;e.alt=k.querySelector("img").alt}
 isi.append(e)}
semua.forEach((k,n)=>k.addEventListener("click",()=>{tampil(n);d.showModal();document.documentElement.style.overflow="hidden"}));
d.querySelector(".kiri").onclick=()=>tampil(i-1);d.querySelector(".kanan").onclick=()=>tampil(i+1);d.querySelector(".tutup").onclick=()=>d.close();
d.addEventListener("click",e=>{if(e.target===d)d.close()});
d.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")tampil(i-1);if(e.key==="ArrowRight")tampil(i+1)});
d.addEventListener("close",()=>{isi.replaceChildren();document.documentElement.style.overflow="";semua[i].focus({preventScroll:true})});
