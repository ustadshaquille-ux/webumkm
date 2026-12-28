(() => {
  const $ = (s, a = document) => a.querySelector(s), $$ = (s, a = document) => [...a.querySelectorAll(s)];
  const aman = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const q = new URLSearchParams(location.search), LIMA = [0, 1, 2, 3, 4];
  const angka = (k, dari, sampai, bawaan) => { const v = parseInt(q.get(k), 10); return v >= dari && v <= sampai ? v : bawaan; };
  const deret = (k, maks) => (q.get(k) || '').split('.').filter((x) => /^\d+$/.test(x) && +x < maks).map(Number);
  const kode = ada(NOMOR, q.get('wa')) ? q.get('wa') : '', wa = NOMOR[kode || '038'];

  /* ---- keadaan: dibaca dari alamat halaman, supaya link pilihan bisa dibagikan ---- */
  const S = { n: (q.get('n') || '').slice(0, 60), b: ada(BIDANG, q.get('b')) ? q.get('b') : 'kuliner', w: angka('w', 1, 5, 1) - 1, h: [...new Set(deret('h', HALAMAN.length))], a: (q.get('a') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40), d: ALAMAT.some((x) => x.id === q.get('d')) ? q.get('d') : 'my.id', f: [...new Set(deret('f', FITUR.length))], lihat: 'pc' };
  S.g = angka('g', 1, 6, BIDANG[S.b].g + 1) - 1; let gPilih = q.has('g'), aPilih = !!S.a;
  if (!q.has('h')) S.h = [0]; else if (!S.h.includes(0)) S.h.unshift(0);
  S.h.sort((x, y) => x - y);

  const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^\s*(pt|cv|ud)[.\s]+/, '').replace(/[^a-z0-9]/g, '').slice(0, 30);
  const ext = () => ALAMAT.find((x) => x.id === S.d), alamat = () => S.a || slug(S.n) || 'namausaha', penuh = () => S.d === 'punya' ? 'Alamat milik Anda' : alamat() + '.' + S.d;
  const total = () => hargaHalaman(S.h.length) + ext().t, namaHal = () => S.h.length > 1 ? S.h.map((i) => HALAMAN[i]) : null;
  const kirimIsi = (g, w) => ({ g, w: w > 3 ? 0 : w, b: S.b, n: S.n, h: namaHal() });

  /* ---- pratinjau ---- */
  const bingkai = new Map(), kecil = matchMedia('(max-width:900px)');
  const url = (x) => 'contoh/?' + new URLSearchParams({ g: x.g + 1, w: x.w + 1, b: x.b, n: x.n, ...(x.h ? { h: x.h.join() } : {}) });
  function buat(wadah, isi, judul) {
    const f = document.createElement('iframe'); f.title = judul; f.loading = 'lazy'; f.tabIndex = -1; f.src = url(isi());
    f.addEventListener('load', () => kabari(f)); bingkai.set(f, isi); wadah.append(f); return f;
  }
  const kabari = (f) => { try { f.contentWindow.postMessage({ pilih: bingkai.get(f)() }, location.origin); } catch (e) { /* belum siap, dikirim lagi saat load */ } };
  function ukur() {
    const u = $('#utama'), f = $('iframe', u), hp = kecil.matches || S.lihat === 'hp', L = hp ? 390 : 1280, W = u.clientWidth, H = u.clientHeight;
    const s = hp && !kecil.matches ? H / 780 : W / L; f.style.cssText = `width:${L}px;height:${Math.ceil(H / s)}px;transform:translateX(${Math.max(0, (W - L * s) / 2)}px) scale(${s})`;
    $$('.mini').forEach((m) => { const s2 = m.clientWidth / 390; $('iframe', m).style.cssText = `width:390px;height:${Math.ceil(m.clientHeight / s2)}px;transform:scale(${s2})`; });
  }

  /* ---- isi pilihan dari data.js ---- */
  $$('[data-rp]').forEach((e) => { e.textContent = rupiah(HARGA[e.dataset.rp]); });
  $('#hcom').textContent = '+' + rupiah(ALAMAT.find((x) => x.id === 'com').t);
  const pil = (tipe, nama, nilai, teks, ya, mati) => `<label><input type="${tipe}" name="${nama}" value="${aman(nilai)}"${ya ? ' checked' : ''}${mati ? ' disabled' : ''}><span>${aman(teks)}</span></label>`;
  $('#b').innerHTML = Object.entries(BIDANG).map(([k, v]) => pil('radio', 'b', k, v.label, k === S.b)).join('');
  $('#h').innerHTML = HALAMAN.map((x, i) => pil('checkbox', 'h', i, x, S.h.includes(i), !i)).join('');
  $('#f').innerHTML = FITUR.map((x, i) => pil('checkbox', 'f', i, x, S.f.includes(i))).join('');
  const BEBAS = { bahan: ['Logo', 'Foto usaha', 'Daftar layanan dan harga', 'Tulisan profil', 'Belum ada'], waktu: ['Secepatnya', 'Bulan ini', 'Belum terburu-buru'] };
  $$('[data-bebas]').forEach((e) => { const k = e.dataset.bebas; e.innerHTML = BEBAS[k].map((x) => pil('satu' in e.dataset ? 'radio' : 'checkbox', k, x, x)).join(''); });
  $('#d').innerHTML = ALAMAT.map((x) => `<label><input type="radio" name="d" value="${x.id}"${x.id === S.d ? ' checked' : ''}><span><b>${x.label || '.' + x.id}</b><small>${x.ket}</small></span><span>${x.t ? '+' + rupiah(x.t) : 'Tanpa tambahan'}</span></label>`).join('');
  $('#g').innerHTML = GAYA.map((x, i) => `<label><input type="radio" name="g" value="${i}"><div class="mini" aria-hidden="true"></div><b>${i + 1}. ${x.n}</b><small>${x.ket}</small><em></em></label>`).join('');
  $('#klien').innerHTML = GAYA.map((x, i) => `<a href="${x.asli[2]}" target="_blank" rel="noopener"><img src="img/klien/${x.asli[0]}.webp" width="1000" height="625" loading="lazy" alt="Halaman depan website ${x.asli[1]}"><b>${x.asli[1]}</b><small>Gaya ${i + 1}, ${x.n}</small></a>`).join('');
  $('#n').value = S.n; if (aPilih) $('#a').value = S.a;
  $$('.mini').forEach((m, i) => buat(m, () => kirimIsi(i, i === S.g ? S.w : 0), 'Gaya ' + GAYA[i].n));
  buat($('#utama'), () => kirimIsi(S.g, S.w), 'Pratinjau website').loading = 'eager';

  /* ---- pesan WhatsApp dan link pilihan ---- */
  const bebas = (k) => $$(`[name=${k}]:checked`).map((x) => x.value);
  const link = () => { const p = new URLSearchParams(); if (S.n.trim()) p.set('n', S.n.trim()); p.set('b', S.b); p.set('g', S.g + 1); p.set('w', S.w + 1); if (S.h.length > 1) p.set('h', S.h.join('.')); if (aPilih && S.a) p.set('a', S.a); if (S.d !== 'my.id') p.set('d', S.d); if (S.f.length) p.set('f', S.f.join('.')); if (kode) p.set('wa', kode); return location.origin + location.pathname + '?' + p; };
  const warna = () => S.w > 3 ? 'mengikuti logo' : GAYA[S.g].w[S.w][0].toLowerCase();
  function rincian() {
    const r = [['Nama usaha', S.n.trim() || 'Belum diisi'], ['Bidang', BIDANG[S.b].label], ['Gaya', `${S.g + 1}. ${GAYA[S.g].n}, warna ${warna()}`], ['Halaman', S.h.length > 1 ? `${S.h.length} halaman: ${namaHal().join(', ')}` : '1 halaman'], ['Alamat', S.d === 'punya' ? 'Sudah punya alamat sendiri' : penuh()]];
    if (S.f.length) r.push(['Fitur khusus', S.f.map((i) => FITUR[i]).join(', ') + ' (harga dibahas)']);
    return r;
  }
  function pesan() {
    const r = rincian().map(([a, b]) => `${a}: ${b}`); r.push(`Total tahun pertama: ${rupiah(total())}${S.f.length ? ', belum termasuk fitur khusus' : ''}`);
    const t = [['Bahan yang ada', bebas('bahan').join(', ')], ['Dibutuhkan', bebas('waktu').join('')], ['Website yang disukai', $('#suka').value.trim()], ['Catatan', $('#cat').value.trim()]].filter((x) => x[1]).map(([a, b]) => `${a}: ${b}`);
    return `Halo Baqil, ini pilihan website saya.\n\n${r.concat(t).join('\n')}\n\nLihat pilihan saya: ${link()}`;
  }
  const chat = (t) => `https://wa.me/${wa}?text=${encodeURIComponent(t)}`;

  /* ---- gambar ulang semua yang berubah ---- */
  let tunda;
  function segarkan() {
    const n = S.h.length, saran = BIDANG[S.b].g;
    $$('[name=g]').forEach((x, i) => { x.checked = i === S.g; $('em', x.parentNode).textContent = i === saran ? 'Disarankan untuk Anda' : ''; });
    $('#gnama').textContent = GAYA[S.g].n;
    $('#w').innerHTML = GAYA[S.g].w.map((x, i) => `<button type="button" data-w="${i}" aria-pressed="${i === S.w}"><i style="background:${x[1]}"></i>${x[0]}</button>`).join('') + `<button type="button" data-w="4" aria-pressed="${S.w === 4}">Ikuti logo saya</button>`;
    $('#asli').innerHTML = `Contoh asli dengan gaya ini: <a href="${GAYA[S.g].asli[2]}" target="_blank" rel="noopener">${GAYA[S.g].asli[1]}</a>`;
    $$('[name=p]').forEach((x) => { x.checked = x.value === '1' ? n === 1 : n > 1; }); $('#hbox').hidden = n === 1;
    $$('[name=h]').forEach((x, i) => { x.checked = S.h.includes(i); });
    $('#hket').textContent = n === 1 ? 'Halaman bisa ditambah kapan saja, ' + rupiah(HARGA.tambah) + ' per halaman.' : `${n} halaman, ${rupiah(hargaHalaman(n))}.` + (n === 4 ? ' Harga empat dan lima halaman sama, jadi Anda bisa menambah satu halaman lagi.' : n >= 5 ? ` Halaman berikutnya ${rupiah(HARGA.tambah)} per halaman.` : '');
    const s = ALAMAT.find((x) => x.id === S.d); $('#abox').hidden = S.d === 'punya'; $('#aext').textContent = '.' + s.id; if (!aPilih) $('#a').value = slug(S.n);
    $('#bar').textContent = S.d === 'punya' ? 'alamat website Anda' : penuh(); $('#lnama').textContent = S.n.trim() || 'Nama Usaha Anda';
    $$('[data-total]').forEach((e) => { e.textContent = rupiah(total()); });
    $$('[data-rinci]').forEach((e) => { e.textContent = `${n} halaman, ${S.d === 'punya' ? 'alamat sendiri' : '.' + S.d}${S.f.length ? ', fitur dibahas' : ''}`; });
    $('#daftar').innerHTML = rincian().map(([a, b]) => `<div><dt>${a}</dt><dd>${aman(b)}</dd></div>`).join('');
    $('#jket').textContent = 'Dibayar setelah website selesai dan Anda setujui.' + (S.f.length ? ' Fitur khusus belum termasuk dalam total ini.' : '');
    $('#hbox').disabled = n === 1; $('#tanyawa').href = chat('Halo Baqil, saya ingin bertanya soal pembuatan website.');
    tautan(); bingkai.forEach((_, f) => kabari(f));
    clearTimeout(tunda); tunda = setTimeout(() => { try { history.replaceState(null, '', link().slice(location.origin.length) + location.hash); } catch (e) { /* dibatasi peramban, tidak penting */ } }, 500);
  }
  const tautan = () => $$('[data-kirim]').forEach((e) => { e.href = S.n.trim() ? chat(pesan()) : '#n'; });

  /* ---- kejadian ---- */
  $('#n').addEventListener('input', (e) => { S.n = e.target.value; $('#n-salah').hidden = true; if (!aPilih) $('#ahasil').textContent = ''; segarkan(); });
  $('#a').addEventListener('input', (e) => { const v = e.target.value.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\.(my\.id|co\.id|sch\.id|com|id)\/?$/, '').replace(/[^a-z0-9-]/g, ''); S.a = v; aPilih = !!v; e.target.value = v; $('#ahasil').textContent = ''; const k = aPilih; segarkan(); if (!k) e.target.value = ''; });
  $('#a').addEventListener('blur', () => segarkan());
  document.addEventListener('change', (e) => {
    const t = e.target, v = t.value;
    if (t.name === 'b') { S.b = v; if (!gPilih && S.g !== BIDANG[v].g) { S.g = BIDANG[v].g; if (S.w < 4) S.w = 0; } }
    else if (t.name === 'g') { gPilih = true; S.g = +v; if (S.w < 4) S.w = 0; }
    else if (t.name === 'p') S.h = v === '1' ? [0] : [...LIMA];
    else if (t.name === 'h') S.h = $$('[name=h]').filter((x) => x.checked).map((x) => +x.value);
    else if (t.name === 'd') { S.d = v; $('#ahasil').textContent = ''; }
    else if (t.name === 'f') S.f = $$('[name=f]:checked').map((x) => +x.value);
    else if (t.name === 'bahan') { if (t.checked) $$('[name=bahan]').forEach((x) => { if ((v === 'Belum ada') !== (x.value === 'Belum ada')) x.checked = false; }); }
    else if (t.name !== 'waktu') return;
    segarkan();
  });
  ['#suka', '#cat'].forEach((s) => $(s).addEventListener('input', tautan));

  const layar = $('#layar'); let isiLayar;
  function ganti(v) { S.lihat = v; $$('[data-lihat]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.lihat === v)); $('#penuh').classList.toggle('hp', v === 'hp' && !kecil.matches); ukur(); }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-w],[data-lihat],[data-buka],[data-kirim]'); if (!t) return;
    if (t.dataset.w) { S.w = +t.dataset.w; segarkan(); const b = $(`[data-w="${S.w}"]`); if (b) b.focus({ preventScroll: true }); }
    else if (t.dataset.lihat) ganti(t.dataset.lihat);
    else if ('buka' in t.dataset) { if (!isiLayar) { isiLayar = buat($('#penuh'), () => kirimIsi(S.g, S.w), 'Pratinjau penuh'); isiLayar.tabIndex = 0; isiLayar.loading = 'eager'; } ganti(S.lihat); layar.showModal(); document.documentElement.style.overflow = 'hidden'; }
    else if (!S.n.trim()) { e.preventDefault(); $('#n-salah').hidden = false; $('#n').scrollIntoView({ block: 'center' }); $('#n').focus({ preventScroll: true }); }
  });
  $('#tutup').addEventListener('click', () => layar.close()); layar.addEventListener('close', () => { document.documentElement.style.overflow = ''; });

  $('#salin').addEventListener('click', async (e) => {
    const b = e.currentTarget, l = link(); let ok = false;
    try { await navigator.clipboard.writeText(l); ok = true; } catch (x) { const i = document.createElement('textarea'); i.value = l; document.body.append(i); i.select(); try { ok = document.execCommand('copy'); } catch (y) { /* tidak didukung */ } i.remove(); }
    b.textContent = ok ? 'Link sudah disalin' : 'Belum tersalin, salin dari kolom alamat di atas'; setTimeout(() => { b.textContent = 'Salin link pilihan ini'; }, 2600);
  });

  /* ---- cek alamat langsung ke pengelola domain (RDAP): 200 = sudah dipakai, 404 = masih kosong ---- */
  let giliran = 0;
  $('#cek').addEventListener('click', async () => {
    const h = $('#ahasil'), a = S.a || slug(S.n), no = ++giliran;
    if (!a) { h.textContent = 'Tuliskan dulu nama alamat yang Anda inginkan.'; $('#a').focus(); return; }
    if (a.length < 3 || /^-|-$/.test(a)) { h.textContent = 'Nama alamat minimal tiga huruf dan tidak diawali atau diakhiri tanda hubung.'; return; }
    const d = a + '.' + S.d, c = new AbortController(), w = setTimeout(() => c.abort(), 8000); h.textContent = 'Sedang memeriksa ' + d;
    let t;
    try { const r = await fetch((S.d === 'com' ? 'https://rdap.verisign.com/com/v1/domain/' : 'https://rdap.pandi.id/rdap/domain/') + d, { signal: c.signal }); t = r.status === 404 ? `${d} masih kosong. Kami pastikan sekali lagi saat mendaftarkannya.` : r.ok ? `${d} sudah dipakai orang lain. Coba tambahkan nama kota atau bidang usaha.` : ''; } catch (e) { t = ''; }
    clearTimeout(w); if (no === giliran) h.textContent = t || `Belum bisa diperiksa saat ini. Kami yang akan memeriksa ${d} untuk Anda.`;
  });

  new ResizeObserver(ukur).observe($('#utama')); new ResizeObserver(ukur).observe($('#g')); kecil.addEventListener('change', () => ganti(S.lihat));
  segarkan(); ukur();
})();
