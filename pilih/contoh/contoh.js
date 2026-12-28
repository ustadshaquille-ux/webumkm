/* Satu halaman contoh, enam gaya. Dipakai sebagai pratinjau di /pilih/ (iframe) dan bisa dibuka sendiri:
   contoh/?g=1&w=1&b=sehat&n=Klinik+Melati&h=Beranda,Tentang */
const HURUF = ['Source+Serif+4:opsz,wght@8..60,300;8..60,400&family=Instrument+Sans:wght@400;500;600', 'Cormorant+Garamond:wght@500;600&family=DM+Sans:wght@400;500;600', 'Archivo:wdth,wght@62..125,400..800', 'Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=Nunito+Sans:wght@400;600;700', 'Manrope:wght@400;500;600;700', 'Anton&family=Barlow:wght@400;500;600'];
const aman = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const foto = (k, i, cls = '') => `<picture class="${cls}"><source media="(max-width:700px)" srcset="../img/foto/${k}-${i}-s.webp"><img src="../img/foto/${k}-${i}-l.webp" alt="" ></picture>`;
let S = { g: 0, w: 0, b: 'kuliner', n: '', h: null }, kunci = '';

function menu() {
  const h = S.h && S.h.length > 1 ? S.h : ['Layanan', 'Galeri', 'Kontak'];
  const t = h.length > 6 ? h.slice(0, 5).concat('Lainnya') : h;
  return t.map((x) => `<a href="#${/kontak|cabang/i.test(x) ? 'kontak' : /galeri|portofolio|testimoni/i.test(x) ? 'galeri' : /beranda/i.test(x) ? 'situs' : 'layanan'}">${aman(x)}</a>`).join('');
}
function isi() {
  const d = BIDANG[S.b], N = '<span data-nama></span>', c = `<a class="tb" href="#kontak">${d.c}</a>`, f = d.f;
  const nav = `<header class="nav"><a class="merek" href="#situs">${N}</a><nav>${menu()}</nav>${c}<span class="garis" aria-hidden="true"></span></header>`;
  const lay = (gb) => `<section class="lay" id="layanan"><h2>Layanan</h2><div class="kisi">${d.s.map((x, i) => `<article>${gb ? foto(f, i + 1) : ''}<h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('')}</div></section>`;
  const ten = `<section class="ten">${foto(f, 2)}<div><h2>Tentang ${N}</h2><p>Di bagian ini tertulis cerita usaha Anda: sejak kapan berdiri, siapa yang mengerjakan, dan alasan pelanggan memilih Anda.</p></div></section>`;
  const gal = `<section class="gal" id="galeri">${foto(f, 3)}${foto(f, 1)}${foto(f, 2)}</section>`;
  const kon = `<section class="kon" id="kontak"><h2>${d.c} lewat WhatsApp</h2><p>Alamat, jam buka, dan peta usaha Anda tampil di sini.</p>${c}</section><footer>${N}</footer>`;
  const h1 = `<h1>${d.j}</h1><p>${d.l}</p>`;
  return [
    () => nav + `<section class="hero"><div>${h1}<div class="aksi">${c}<a class="tk" href="#layanan">Lihat layanan</a></div></div>${foto(f, 1)}</section>` + lay() + ten + gal + kon,
    () => `<section class="hero">${foto(f, 1)}${nav}<div>${h1}<div class="aksi">${c}</div></div></section>` + ten + lay(1) + kon,
    () => nav + `<section class="hero"><h1>${d.j}</h1><div class="bw"><div><p>${d.l}</p><div class="aksi">${c}<a class="tk" href="#layanan">Lihat layanan</a></div></div>${foto(f, 1)}</div></section>` + lay() + ten + gal + kon,
    () => nav + `<section class="hero"><div>${h1}<div class="aksi">${c}<a class="tk" href="#layanan">Lihat layanan</a></div></div><div class="kolase">${foto(f, 1)}${foto(f, 2)}${foto(f, 3)}</div></section>` + lay(1) + ten + kon,
    () => nav + `<section class="hero"><div>${h1}<div class="aksi">${c}<a class="tk" href="#layanan">Lihat layanan</a></div></div>${foto(f, 1)}</section>` + lay(1) + ten + kon,
    () => nav + `<section class="hero"><strong class="raksasa">${N}</strong><div class="pt">${foto(f, 1)}<div>${h1}<div class="aksi">${c}</div></div></div></section>` + gal + lay() + kon,
  ][S.g]();
}
function nama() {
  const n = (S.n || '').trim() || 'Nama Usaha Anda';
  document.querySelectorAll('[data-nama]').forEach((e) => { e.textContent = n; });
  const r = document.querySelector('.raksasa');
  if (r) { // nama jadi judul raksasa: pecah per kata, ukuran mengikuti kata terpanjang dan jumlah baris
    const k = n.split(/\s+/), baris = []; k.forEach((x) => { const a = baris[baris.length - 1]; if (a && (a + ' ' + x).length <= 10) baris[baris.length - 1] = a + ' ' + x; else baris.push(x); });
    const e = r.firstChild; e.innerHTML = baris.slice(0, 4).map(aman).join('<br>');
    r.style.fontSize = '100px'; // ukur lebar asli, lalu paskan ke layar
    const kecil = innerWidth <= 700, lebar = innerWidth - (kecil ? 40 : 128), b = Math.min(baris.length, 4);
    r.style.fontSize = Math.min(100 * lebar / Math.max(e.offsetWidth, 1), kecil ? 150 : 250, (kecil ? 330 : 440) / b) + 'px';
  }
}
function terapkan(b) {
  S = Object.assign({}, S, b); S.g = Math.min(Math.max(+S.g || 0, 0), 5); S.w = Math.min(Math.max(+S.w || 0, 0), 3); if (!ada(BIDANG, S.b)) S.b = 'kuliner';
  const w = GAYA[S.g].w[S.w], r = document.documentElement.style, k = [S.g, S.b, (S.h || []).join()].join('|');
  r.setProperty('--a', w[1]); r.setProperty('--at', w[2]); r.setProperty('--s', w[3]);
  if (k !== kunci) {
    kunci = k; document.body.className = 'g' + (S.g + 1); document.getElementById('situs').innerHTML = isi();
    const id = 'huruf' + S.g; if (!document.getElementById(id)) { const l = document.createElement('link'); l.id = id; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + HURUF[S.g] + '&display=swap'; document.head.append(l); }
  }
  nama();
}
const q = new URLSearchParams(location.search);
terapkan({ g: (+q.get('g') || 1) - 1, w: (+q.get('w') || 1) - 1, b: q.get('b') || 'kuliner', n: (q.get('n') || '').slice(0, 60), h: q.get('h') ? q.get('h').split(',').filter((x) => HALAMAN.includes(x)) : null });
addEventListener('message', (e) => { if (e.origin === location.origin && e.data && e.data.pilih) terapkan(e.data.pilih); });
addEventListener('resize', nama); if (document.fonts) document.fonts.addEventListener('loadingdone', nama);
document.addEventListener('click', (e) => { // tautan contoh tidak ke mana-mana selain bergulir di dalam contoh
  const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const t = document.querySelector(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth' });
});
