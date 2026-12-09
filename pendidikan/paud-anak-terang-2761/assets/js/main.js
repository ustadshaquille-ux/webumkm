/* PAUD Anak Terang — dari template web mewah. Semua perilaku halaman ada di sini.
   Bagian yang sering diganti per klien ada di CONFIG. */
(() => {
  "use strict";

  /* ---------- CONFIG: ganti per klien ---------- */
  const CONFIG = {
    wa: "6281287197805",
    nama: "PAUD Anak Terang",
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const reduce = root.classList.contains("reduce");
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const desktop = () => matchMedia("(min-width: 900px)").matches;
  const reveal = () => $$(".anim-hide").forEach(el => (el.style.visibility = "visible"));

  if (typeof gsap === "undefined") { reveal(); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText);

  /* ---------- Scroll halus (Lenis) ---------- */
  let lenis = null;
  if (!reduce && typeof Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const goTo = (el, dur = 1.6) => {
    if (lenis) lenis.scrollTo(el, { duration: dur, easing: t => 1 - Math.pow(1 - t, 4) });
    else el.scrollIntoView();
  };
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const id = a.getAttribute("href"); if (id.length < 2) return;
    const el = $(id); if (!el) return;
    e.preventDefault(); closeMenu(); goTo(id === "#top" ? 0 : el, id === "#top" ? 1.4 : 1.6);
    history.replaceState(null, "", id);
  }));

  /* ---------- Menu HP ---------- */
  const burger = $("#burger");
  function setMenu(open) {
    root.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    if (lenis) open ? lenis.stop() : lenis.start();
    $("#nav").classList.remove("is-hidden");
  }
  function closeMenu() { if (root.classList.contains("menu-open")) setMenu(false); }
  burger.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
  addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

  /* ---------- Navigasi: solid setelah hero, sembunyi saat turun ---------- */
  const nav = $("#nav"), hero = $("#top");
  let lastY = scrollY;
  function navState() {
    const y = scrollY, h = hero.offsetHeight;
    nav.classList.toggle("is-solid", y > h - 90);
    if (!root.classList.contains("menu-open")) {
      if (y > h * .5 && y > lastY + 4) nav.classList.add("is-hidden");
      else if (y < lastY - 4 || y <= h * .5) nav.classList.remove("is-hidden");
    }
    lastY = y;
  }
  addEventListener("scroll", navState, { passive: true }); navState();

  /* ---------- Hero: satu momen terorkestrasi — "Terang" ---------- */
  const h1 = $("#heroH1"), terang = $("#heroTerang"), cahaya = $("#heroCahaya");
  if (reduce) { reveal(); if (terang) terang.remove(); }
  else {
    const safe = setTimeout(() => { reveal(); if (terang) terang.remove(); }, 3600);
    let first = true;
    const start = () => {
      // titik cahaya membesar, gelap tersibak menjadi foto
      const tl = gsap.timeline({ onComplete: () => terang && terang.remove() });
      tl.fromTo("#heroTerang i", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .7, ease: "back.out(2)" })
        .to("#heroTerang i", { scale: 260, duration: 1.5, ease: "expo.in" }, "+=.15")
        .to(terang, { opacity: 0, duration: .5, ease: "power2.out" }, "-=.18");
      gsap.from(".hero__media", { scale: 1.18, duration: 3, ease: "expo.out", delay: 1.6 });
      SplitText.create(h1, {
        type: "lines", mask: "lines", maskClass: "mask", autoSplit: true,
        onSplit(self) {
          if (!first) return; first = false; clearTimeout(safe);
          h1.style.visibility = "visible";
          return gsap.from(self.lines, { yPercent: 118, duration: 1.5, ease: "expo.out", stagger: 0.11, delay: 2.0 });
        },
      });
      gsap.fromTo(".hero__ppdb", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out", delay: 1.9 });
      gsap.fromTo(".hero__sub, .hero__cta", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: "power3.out", stagger: 0.1, delay: 2.6 });
      nav.style.transition = "none";
      gsap.from(nav, { yPercent: -100, opacity: 0, duration: 1.3, ease: "expo.out", delay: 2.2, clearProps: "transform,opacity", onComplete: () => { nav.style.transition = ""; } });
      gsap.delayedCall(2.4, () => cahaya && cahaya.classList.add("is-on"));
    };
    document.fonts.ready.then(start);
    gsap.to("#heroMedia", { yPercent: 10, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });

    // cahaya mengikuti kursor (hanya mouse), diam saat tidak dipakai
    if (fine && cahaya) {
      const pos = { x: 70, y: 30 }, cur = { x: 70, y: 30 };
      let raf = 0;
      const step = () => {
        cur.x += (pos.x - cur.x) * .08; cur.y += (pos.y - cur.y) * .08;
        cahaya.style.setProperty("--cx", cur.x.toFixed(2) + "%"); cahaya.style.setProperty("--cy", cur.y.toFixed(2) + "%");
        raf = (Math.abs(pos.x - cur.x) + Math.abs(pos.y - cur.y) > .05) ? requestAnimationFrame(step) : 0;
      };
      hero.addEventListener("pointermove", e => {
        const r = hero.getBoundingClientRect();
        pos.x = (e.clientX - r.left) / r.width * 100; pos.y = (e.clientY - r.top) / r.height * 100;
        if (!raf) raf = requestAnimationFrame(step);
      });
    }
  }

  /* ---------- Pernyataan: kata menyala mengikuti gulir ---------- */
  const besar = $("#besar");
  if (besar && !reduce) {
    besar.innerHTML = besar.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(" ");
    gsap.to("#besar .w", { opacity: 1, ease: "none", stagger: 0.12, scrollTrigger: { trigger: besar, start: "top 84%", end: "bottom 50%", scrub: 0.5 } });
  }

  /* ---------- Foto: paralaks pelan ---------- */
  if (!reduce) {
    $$("[data-parallax]").forEach(fr => {
      const im = $("img", fr);
      gsap.fromTo(im, { yPercent: -7, scale: 1.14 }, { yPercent: 7, scale: 1.14, ease: "none", scrollTrigger: { trigger: fr, start: "top bottom", end: "bottom top", scrub: true } });
    });
    $$("[data-parallax-bg]").forEach(el => {
      gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }

  /* ---------- Vila: geser samping saat gulir (desktop), geser jari (HP) ---------- */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px)", () => {
    if (reduce) return;
    const track = $("#vilaTrack"), view = $("#vilaView"), bar = $("#vilaBar");
    const g = () => parseFloat(getComputedStyle(view).paddingLeft) || 0;
    const dist = () => Math.max(0, track.scrollWidth + 2 * g() - view.clientWidth);
    gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: {
        trigger: "#program", start: "top top", end: () => "+=" + Math.round(Math.max(dist() * 1.5, 480)), pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: s => { bar.style.transform = `scaleX(${s.progress})`; },
      },
    });
    return () => { bar.style.transform = ""; };
  });

  /* ---------- Pengalaman: daftar + foto bergantian ---------- */
  const items = $$("#pengList .item"), pimgs = $$(".peng__panel img");
  let rf = null;
  function setItem(i, toggle) {
    items.forEach((it, k) => {
      let on = k === i;
      if (toggle && on && !desktop() && it.classList.contains("is-on")) on = false;
      it.classList.toggle("is-on", on); $(".item__head", it).setAttribute("aria-expanded", on);
    });
    pimgs.forEach((im, k) => im.classList.toggle("is-on", k === i));
    clearTimeout(rf); rf = setTimeout(() => ScrollTrigger.refresh(), 900);
  }
  items.forEach((it, i) => {
    const b = $(".item__head", it);
    b.addEventListener("click", () => setItem(i, true));
    b.addEventListener("focus", () => { if (desktop()) setItem(i); });
    if (fine) it.addEventListener("mouseenter", () => { if (desktop()) setItem(i); });
  });

  /* ---------- Galeri kegiatan: tombol + seret dengan mouse ---------- */
  const strip = $("#gStrip");
  if (strip) {
    const by = d => { const it = $(".keg__i", strip); const w = it ? it.getBoundingClientRect().width + 24 : 360; strip.scrollBy({ left: d * w, behavior: reduce ? "auto" : "smooth" }); };
    $("#gPrev").addEventListener("click", () => by(-1));
    $("#gNext").addEventListener("click", () => by(1));
    if (fine) {
      let down = false, sx = 0, sl = 0, moved = false;
      strip.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = strip.scrollLeft; });
      addEventListener("pointermove", e => {
        if (!down) return; const dx = e.clientX - sx;
        if (Math.abs(dx) > 5) { moved = true; strip.classList.add("is-drag"); }
        if (moved) strip.scrollLeft = sl - dx;
      });
      addEventListener("pointerup", () => { if (!down) return; down = false; strip.classList.remove("is-drag"); });
      strip.addEventListener("click", e => { if (moved) { e.preventDefault(); moved = false; } }, true);
    }
    strip.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); by(1); } if (e.key === "ArrowLeft") { e.preventDefault(); by(-1); } });
  }

  /* ---------- Pendaftaran (kirim lewat WhatsApp) ---------- */
  const form = $("#form"), inAnak = $("#anak"), inOrtu = $("#ortu"), inLahir = $("#lahir"), inPerlu = $("#perlu");
  const rUsia = $("#rUsia"), rKet = $("#rKet"), galat = $("#galat");
  const tgl = d => new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(d);
  const kelas = () => $('input[name="kelas"]:checked', form);
  const AWAL_TA = new Date(2027, 6, 1); // Juli 2027, awal Tahun Ajaran 2027–2028
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const hariIni = new Date();
  inLahir.max = iso(hariIni); inLahir.min = iso(new Date(hariIni.getFullYear() - 9, 0, 1));
  function usiaPada(lahir, pada) {
    let th = pada.getFullYear() - lahir.getFullYear(), bl = pada.getMonth() - lahir.getMonth();
    if (pada.getDate() < lahir.getDate()) bl -= 1;
    if (bl < 0) { th -= 1; bl += 12; }
    return { th, bl };
  }
  function cocokKelas(th) { return th < 5 ? "pg" : th < 6 ? "tka" : "tkb"; }
  let auto = false;
  function hitung() {
    const k = kelas(); galat.textContent = "";
    const v = inLahir.value ? new Date(inLahir.value + "T00:00:00") : null;
    if (!v || isNaN(v)) {
      rUsia.textContent = `Kelas ${k.dataset.nama}`;
      rKet.textContent = `Untuk usia ${k.dataset.min}–${k.dataset.maks} tahun. Isi tanggal lahir si kecil agar kami dapat membantu memastikan kelas yang sesuai.`;
      return;
    }
    const u = usiaPada(v, AWAL_TA);
    if (u.th < 2 || (u.th === 2 && u.bl < 6)) {
      rUsia.textContent = `Usia ${Math.max(u.th, 0)} tahun ${Math.max(u.bl, 0)} bulan`;
      rKet.textContent = "Pada Juli 2027 si kecil masih di bawah usia Playgroup. Admin akan membantu menyarankan waktu pendaftaran yang tepat.";
      return;
    }
    rUsia.textContent = `Usia ${u.th} tahun ${u.bl} bulan`;
    const saran = cocokKelas(u.th), el = $(`#k-${saran}`);
    if (saran !== k.value && auto) { el.checked = true; }
    rKet.textContent = `Usia si kecil pada awal Tahun Ajaran 2027–2028 (Juli 2027). Kelas yang sesuai: ${kelas().dataset.nama}.`;
  }
  inLahir.addEventListener("change", () => { auto = true; hitung(); auto = false; });
  $$('input[name="kelas"]').forEach(r => r.addEventListener("change", hitung));
  [inAnak, inOrtu].forEach(i => i.addEventListener("input", () => { galat.textContent = ""; }));
  $$("[data-pilih]").forEach(a => a.addEventListener("click", () => {
    const r = $(`#k-${a.dataset.pilih}`); if (r) { r.checked = true; hitung(); }
  }));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const anak = inAnak.value.trim(), ortu = inOrtu.value.trim();
    if (!anak) { galat.textContent = "Mohon isi nama si kecil terlebih dahulu."; inAnak.focus(); return; }
    if (!ortu) { galat.textContent = "Mohon isi nama Ayah atau Bunda terlebih dahulu."; inOrtu.focus(); return; }
    const k = kelas(), v = inLahir.value ? new Date(inLahir.value + "T00:00:00") : null;
    const lahir = v && !isNaN(v) ? `, lahir ${tgl(v)}` : "";
    const perlu = inPerlu.value;
    const inti = perlu === "Mendaftarkan anak" ? `ingin mendaftarkan anak kami, ${anak}${lahir}, ke kelas ${k.dataset.nama} untuk Tahun Ajaran 2027–2028`
      : perlu === "Menanyakan biaya" ? `ingin menanyakan rincian biaya kelas ${k.dataset.nama} untuk anak kami, ${anak}${lahir}`
      : `ingin menjadwalkan kunjungan sekolah sebelum mendaftarkan anak kami, ${anak}${lahir}, ke kelas ${k.dataset.nama}`;
    const j = new Date().getHours(), salam = j < 11 ? "pagi" : j < 15 ? "siang" : j < 18 ? "sore" : "malam";
    const pesan = `Selamat ${salam}, ${CONFIG.nama}. Saya ${ortu} ${inti}. Mohon informasi selanjutnya. Terima kasih.`;
    galat.textContent = "";
    window.open(`https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(pesan)}`, "_blank", "noopener");
    rKet.textContent = "WhatsApp terbuka di tab baru. Silakan kirim pesannya, admin akan segera membalas.";
  });
  hitung();

  /* ---------- Tombol magnetis (hanya mouse) ---------- */
  if (fine && !reduce) {
    $$("[data-magnet]").forEach(el => {
      const qx = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" }), qy = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" });
      el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * 0.22); qy((e.clientY - r.top - r.height / 2) * 0.32); });
      el.addEventListener("pointerleave", () => { qx(0); qy(0); });
    });
  }

  /* ---------- Bar CTA bawah (HP) ---------- */
  const bar = $("#bar"); let pastHero = false, inPesan = false;
  const upd = () => bar.classList.toggle("is-on", pastHero && !inPesan);
  new IntersectionObserver(es => { pastHero = !es[0].isIntersecting; upd(); }, { threshold: 0.35 }).observe(hero);
  new IntersectionObserver(es => { inPesan = es[0].isIntersecting; upd(); }, { threshold: 0.15 }).observe($("#daftar"));

  /* ---------- Segarkan ukuran setelah font & foto siap ---------- */
  addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.SiteRefresh = () => ScrollTrigger.refresh();
})();
