/* Himmelskind School Bintaro — perilaku halaman (dasar: template Sendang). */
(() => {
  "use strict";

  /* ---------- CONFIG: ganti per klien ---------- */
  const CONFIG = {
    wa: "6281388886450",              // nomor WhatsApp sekolah tanpa + dan tanpa 0 di depan
    nama: "Himmelskind School",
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

  /* ---------- Hero: satu momen terorkestrasi ---------- */
  const h1 = $("#heroH1");
  if (reduce) { reveal(); }
  else {
    const safe = setTimeout(reveal, 3200);
    let first = true;
    document.fonts.ready.then(() => {
      SplitText.create(h1, {
        type: "lines", mask: "lines", maskClass: "mask", autoSplit: true,
        onSplit(self) {
          if (!first) return; first = false; clearTimeout(safe);
          h1.style.visibility = "visible";
          return gsap.from(self.lines, { yPercent: 118, duration: 1.5, ease: "expo.out", stagger: 0.11, delay: 0.25 });
        },
      });
      gsap.fromTo(".hero__teks .kecil, .hero__sub, .hero__cta", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: "power3.out", stagger: 0.1, delay: 1.0 });
      gsap.from(".jendela figure", { yPercent: 34, autoAlpha: 0, duration: 1.7, ease: "expo.out", stagger: 0.12, delay: 0.35, clearProps: "transform,opacity,visibility" });
      gsap.from(".jendela img", { scale: 1.25, duration: 2.4, ease: "expo.out", stagger: 0.12, delay: 0.35 });
      gsap.from(".matahari", { scale: 0, duration: 1.6, ease: "expo.out", delay: 0.9 });
      gsap.from(".awan", { opacity: 0, duration: 2.2, ease: "power2.out" });
      nav.style.transition = "none";
      gsap.from(nav, { yPercent: -100, opacity: 0, duration: 1.3, ease: "expo.out", delay: 0.5, clearProps: "transform,opacity", onComplete: () => { nav.style.transition = ""; } });
    });
    gsap.to(".jendela", { yPercent: -6, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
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
        trigger: "#vila", start: "top top", end: () => "+=" + Math.round(Math.max(dist() * 1.5, 480)), pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true,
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

  /* ---------- Ulasan ---------- */
  const qs = $$(".kutip__i"), hit = $("#kHit"); let qi = 0;
  const qgo = n => { qs[qi].classList.remove("is-on"); qi = (n + qs.length) % qs.length; qs[qi].classList.add("is-on"); hit.textContent = `${qi + 1} dari ${qs.length}`; };
  $("#kPrev").addEventListener("click", () => qgo(qi - 1));
  $("#kNext").addEventListener("click", () => qgo(qi + 1));

  /* ---------- Galeri momen: tombol geser ---------- */
  const strip = $("#strip");
  if (strip) {
    const step = d => { const f = $("figure", strip); const w = f ? f.getBoundingClientRect().width + 20 : 400; strip.scrollBy({ left: d * w, behavior: reduce ? "auto" : "smooth" }); };
    $("#mPrev").addEventListener("click", () => step(-1));
    $("#mNext").addEventListener("click", () => step(1));
  }

  /* ---------- Kunjungan (kirim lewat WhatsApp) ---------- */
  const form = $("#form"), inOrtu = $("#ortu"), inAnak = $("#anak"), inTgl = $("#tgl");
  const out = $("#usia"), rKet = $("#rKet"), galat = $("#galat");
  let usia = 3; const USIA_MIN = 1, USIA_MAKS = 7;
  const tglId = d => new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const parse = v => (v ? new Date(v + "T00:00:00") : null);
  const program = () => $('input[name="program"]:checked', form).value;
  inTgl.min = iso(new Date());

  function susun() {
    const ortu = inOrtu.value.trim(), anak = inAnak.value.trim(), d = parse(inTgl.value), p = program();
    const minat = p === "Belum yakin" ? "dan ingin berkonsultasi mengenai program yang sesuai" : `dan tertarik dengan program ${p}`;
    return `Selamat pagi, ${CONFIG.nama}. Saya ${ortu || "(nama orang tua)"}, orang tua dari ${anak || "(nama anak)"} yang berusia ${usia} tahun, ${minat}. ` +
      (d ? `Apakah kami dapat berkunjung ke sekolah pada ${tglId(d)}? ` : "Kami ingin menjadwalkan kunjungan ke sekolah. ") + "Terima kasih.";
  }
  function hitung() { out.textContent = `${usia} tahun`; rKet.textContent = susun(); }
  [inOrtu, inAnak].forEach(el => el.addEventListener("input", () => { galat.textContent = ""; hitung(); }));
  inTgl.addEventListener("change", () => {
    const d = parse(inTgl.value);
    galat.textContent = d && d.getDay() === 0 ? "Sekolah tutup pada hari Minggu. Mohon pilih hari Senin hingga Sabtu." : "";
    hitung();
  });
  $$('input[name="program"]').forEach(r => r.addEventListener("change", hitung));
  $("#uKurang").addEventListener("click", () => { usia = Math.max(USIA_MIN, usia - 1); hitung(); });
  $("#uTambah").addEventListener("click", () => { usia = Math.min(USIA_MAKS, usia + 1); hitung(); });
  $$("[data-pilih]").forEach(a => a.addEventListener("click", () => {
    const r = $(`#p-${a.dataset.pilih}`); if (r) { r.checked = true; hitung(); }
  }));
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!inOrtu.value.trim()) { galat.textContent = "Mohon isi nama orang tua terlebih dahulu."; inOrtu.focus(); return; }
    if (!inAnak.value.trim()) { galat.textContent = "Mohon isi nama anak terlebih dahulu."; inAnak.focus(); return; }
    const d = parse(inTgl.value);
    if (d && d.getDay() === 0) { galat.textContent = "Sekolah tutup pada hari Minggu. Mohon pilih hari Senin hingga Sabtu."; inTgl.focus(); return; }
    galat.textContent = "";
    window.open(`https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(susun())}`, "_blank", "noopener");
    $("#rJudul").textContent = "WhatsApp terbuka di tab baru.";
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
  new IntersectionObserver(es => { inPesan = es[0].isIntersecting; upd(); }, { threshold: 0.15 }).observe($("#kunjungan"));

  /* ---------- Segarkan ukuran setelah font & foto siap ---------- */
  addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.HimmelRefresh = () => ScrollTrigger.refresh();
})();
