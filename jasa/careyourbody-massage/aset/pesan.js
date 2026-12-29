// Penghitung biaya -> pesan WhatsApp. Data harga (window.CYB) ditulis build.py dari sumber yang sama dengan tabel.
(() => {
  const nav = document.querySelector('.nav'), buka = document.querySelector('.buka');
  const tutup = v => { nav.classList.toggle('ada', v); buka.setAttribute('aria-expanded', v); };
  buka.addEventListener('click', () => tutup(!nav.classList.contains('ada')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) tutup(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') tutup(false); });

  // Bar bawah di HP disembunyikan saat hero atau form terlihat: tombolnya sudah ada di situ, dan bar tidak membawa pilihan form.
  const bar = document.querySelector('.bawah'), lihat = new Set();
  const io = new IntersectionObserver(L => { L.forEach(e => e.isIntersecting ? lihat.add(e.target) : lihat.delete(e.target)); bar.classList.toggle('sembunyi', lihat.size > 0); });
  document.querySelectorAll('.hero .aksi, #kontak .aksi, #racik').forEach(e => io.observe(e));

  const f = document.querySelector('#racik'); if (!f) return;
  const { harga, wa, tampil } = window.CYB, rp = n => 'Rp' + n.toLocaleString('id-ID'), q = s => f.querySelector(s);
  const pilih = (n, v) => { const el = q(`[name=${n}][value="${v}"]`); if (el) el.checked = true; };
  // Tautan "Pakai kode" dari halaman lain: ?kode=CYB15
  const minta = new URLSearchParams(location.search).get('kode'); if (minta) pilih('kode', minta);
  let ingat = f.kode.value;
  function hitung() {
    const s = harga[+f.layanan.value];
    const m60 = q('[name=menit][value="60"]'); m60.disabled = !s.menit[60];
    if (!s.menit[f.menit.value]) pilih('menit', 90);
    const m = f.menit.value, bisa = +m >= 90;
    f.querySelectorAll('[name=kode]').forEach(e => { e.disabled = !bisa && e.value !== ''; });
    pilih('kode', bisa ? ingat : '');
    const kode = f.kode.value, [biasa, promo] = tampil ? s.menit[m] : [], bayar = kode === 'CYB25' ? promo : biasa;
    q('#n-layanan').textContent = s.nama; q('#n-menit').textContent = m + ' menit' + (kode === 'CYB15' ? ' + bonus 15 menit' : '');
    q('#n-kode').textContent = kode === 'CYB25' ? 'CYB25, potongan langsung' : kode === 'CYB15' ? 'CYB15, gratis transport' : bisa ? 'Tanpa voucher' : 'Berlaku mulai 90 menit';
    if (tampil) { q('#n-lama').textContent = bayar < biasa ? rp(biasa) : ''; q('#n-total').textContent = rp(bayar); }
    const jam = f.waktu.value.trim();
    const teks = ['Halo Admin CareYourBody, saya ingin memesan pijat panggilan.', '', 'Layanan: ' + s.nama, 'Durasi: ' + m + ' menit', 'Voucher: ' + (kode || 'tidak pakai'), ...(tampil ? ['Biaya di website: ' + rp(bayar)] : []),
      'Lokasi: ' + f.tempat.value + ', ' + f.area.value, 'Waktu: ' + (jam || 'mohon info jadwal terdekat'), '', 'Mohon dikirimkan pilihan terapis yang tersedia. Terima kasih.'].join('\n');
    q('#kirim').href = `https://wa.me/${wa}?text=${encodeURIComponent(teks)}`;
  }
  f.addEventListener('change', e => { if (e.target.name === 'kode') ingat = e.target.value; hitung(); });
  f.addEventListener('input', hitung); f.addEventListener('submit', e => { e.preventDefault(); q('#kirim').click(); });
  document.querySelectorAll('[data-kode]').forEach(a => a.addEventListener('click', () => { ingat = a.dataset.kode; if (+f.menit.value < 90) pilih('menit', 90); hitung(); }));
  hitung();
})();
