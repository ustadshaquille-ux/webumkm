const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const diam=matchMedia("(prefers-reduced-motion: reduce)").matches,gulir=diam?"auto":"smooth";
// Bar atas + penanda bagian aktif + menu HP
const atas=$("#atas"),buka=$(".buka"),nav=$$("#menu a"),tujuan=nav.map(a=>$(a.hash));
function menu(b){atas.classList.toggle("terbuka",b);buka.setAttribute("aria-expanded",b)}
function pantau(){atas.classList.toggle("isi2",scrollY>$("#awal").offsetHeight-80);
 let n=-1;tujuan.forEach((t,i)=>{if(t.getBoundingClientRect().top<innerHeight*.4)n=i});if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)n=nav.length-1;
 nav.forEach((a,i)=>i===n?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))}
let t=0;addEventListener("scroll",()=>{t||=requestAnimationFrame(()=>{t=0;pantau()})},{passive:true});addEventListener("resize",pantau);pantau();
buka.onclick=()=>menu(!atas.classList.contains("terbuka"));nav.forEach(a=>a.addEventListener("click",()=>menu(false)));
addEventListener("keydown",e=>{if(e.key==="Escape"&&atas.classList.contains("terbuka")){menu(false);buka.focus()}});
addEventListener("click",e=>{if(!atas.contains(e.target))menu(false)});
// Poster lainnya
const lebih=$(".lebih");lebih.onclick=()=>{const b=$("#poster").classList.toggle("semua");lebih.setAttribute("aria-expanded",b);lebih.textContent=b?"Tampilkan lebih sedikit":"Tampilkan 12 poster lainnya";
 if(b)$("#poster .lagi").focus({preventScroll:true});else $("#poster").scrollIntoView({behavior:gulir,block:"nearest"})};
// Rel video: saring + panah
const rel=$(".rel"),mundur=$(".mundur"),maju=$(".maju");
function ujung(){mundur.disabled=rel.scrollLeft<8;maju.disabled=rel.scrollLeft+rel.clientWidth>rel.scrollWidth-8}
const jalan=a=>rel.scrollBy({left:a*rel.clientWidth*.7,behavior:gulir});mundur.onclick=()=>jalan(-1);maju.onclick=()=>jalan(1);
rel.addEventListener("scroll",ujung,{passive:true});addEventListener("resize",ujung);addEventListener("load",ujung);ujung();
$$(".saring button").forEach(b=>b.onclick=()=>{$$(".saring button").forEach(x=>x.setAttribute("aria-pressed",x===b));$$("li",rel).forEach(l=>l.hidden=!!b.dataset.s&&l.dataset.j!==b.dataset.s);rel.scrollLeft=0;ujung()});
// Layar penuh, berurutan di dalam satu proyek
const d=$("#lihat"),isi=$(".isi",d),ket=$(".bar p",d);let L=[],i=0;
function tampil(n){i=(n+L.length)%L.length;const k=L[i],g=$("img",k),judul=k.dataset.t||g.alt;let e;
 if(k.dataset.v){e=document.createElement("iframe");e.style.backgroundImage=`url("${g.currentSrc||g.src}")`;e.src=`https://drive.google.com/file/d/${k.dataset.v}/preview`;e.allow="autoplay; fullscreen";e.allowFullscreen=true;e.title=judul}
 else{e=new Image();e.src=k.dataset.b;e.alt=judul}
 isi.replaceChildren(e);ket.textContent=`${judul} (${i+1} dari ${L.length})`}
$$(".k").forEach(k=>k.addEventListener("click",()=>{L=$$(`.k[data-g="${k.dataset.g}"]`).filter(x=>x.offsetParent);tampil(L.indexOf(k));d.showModal();document.body.classList.add("kunci")}));
$(".kiri").onclick=()=>tampil(i-1);$(".kanan").onclick=()=>tampil(i+1);$(".tutup").onclick=()=>d.close();
d.addEventListener("click",e=>{if(e.target===d||e.target===isi)d.close()});
d.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")tampil(i-1);if(e.key==="ArrowRight")tampil(i+1)});
let x0=null;isi.addEventListener("touchstart",e=>{x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
isi.addEventListener("touchend",e=>{if(x0===null)return;const s=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(s)>50)tampil(i+(s<0?1:-1))});
d.addEventListener("close",()=>{isi.replaceChildren();document.body.classList.remove("kunci");L[i].focus({preventScroll:true});if(L[i].dataset.v)L[i].scrollIntoView({block:"nearest",inline:"nearest"})});
// Salin email
const salin=$("#salin");salin.onclick=async()=>{try{await navigator.clipboard.writeText(salin.dataset.e);salin.textContent="Email tersalin"}catch{location.href="mailto:"+salin.dataset.e}setTimeout(()=>salin.textContent="Salin email",2200)};
