/* =========================================================
   Cahaya99 Trans — main.js
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const rupiah = (n) => "Rp\u00a0" + Number(n).toLocaleString("id-ID");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const waLink = (text) => "https://wa.me/" + SITE.wa + "?text=" + encodeURIComponent(text);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Ilustrasi cadangan (dipakai kalau foto belum ada) ---------- */
  const C = { ink: "#111318", win: "#2A303C", body: "#FFFFFF", brand: "#FDB913", line: "#D5D9E0", red: "#E5484D", hub: "#C9CDD5" };
  const wheel = (cx, cy = 164, r = 23) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.ink}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.46}" fill="${C.hub}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.16}" fill="${C.ink}"/>`;
  const shadow = `<ellipse cx="200" cy="189" rx="172" ry="7" fill="rgba(17,19,24,.13)"/>`;
  const wrap = (inner) => `<svg viewBox="0 0 400 200" role="img" aria-label="Ilustrasi kendaraan" xmlns="http://www.w3.org/2000/svg">${shadow}${inner}</svg>`;

  const ILLUS = {
    mobil() {
      const body = "M46 158V132q0-18 18-22l52-6 40-32q8-8 22-8h120q16 0 24 12l24 32q14 4 14 20v30q0 8-8 8H54q-8 0-8-6z";
      return wrap(`
        <path d="${body}" fill="${C.body}"/>
        <rect x="46" y="132" width="314" height="8" fill="${C.brand}"/>
        <path d="M128 104l32-28h58v28z" fill="${C.win}"/><rect x="226" y="76" width="62" height="28" fill="${C.win}"/>
        <path d="M296 76h8q7 0 12 7l14 21h-34z" fill="${C.win}"/>
        <path d="M222 104v54" stroke="${C.line}" stroke-width="2"/>
        <rect x="346" y="116" width="14" height="7" rx="2" fill="${C.brand}"/><rect x="46" y="116" width="7" height="10" rx="2" fill="${C.red}"/>
        <path d="${body}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
        ${wheel(112)}${wheel(296)}`);
    },
    van() {
      const body = "M34 158V90q0-26 26-28l246-4q22 0 32 18l18 36q10 4 10 18v28q0 8-8 8H42q-8 0-8-6z";
      let w = "";
      [52, 112, 172, 232].forEach((x) => (w += `<rect x="${x}" y="74" width="52" height="34" rx="5" fill="${C.win}"/>`));
      return wrap(`
        <path d="${body}" fill="${C.body}"/>
        <rect x="34" y="124" width="332" height="8" fill="${C.brand}"/>
        ${w}<path d="M294 72h18q14 0 20 12l14 26h-52z" fill="${C.win}"/>
        <path d="M290 72v86" stroke="${C.line}" stroke-width="2"/>
        <rect x="352" y="134" width="14" height="7" rx="2" fill="${C.brand}"/><rect x="34" y="132" width="7" height="12" rx="2" fill="${C.red}"/>
        <path d="${body}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
        ${wheel(98)}${wheel(300)}`);
    },
    minibus() {
      const body = "M24 158V74q0-18 18-20h286q20 0 28 16l12 34q6 6 6 20v34q0 8-8 8H32q-8 0-8-8z";
      let w = "";
      [40, 86, 132, 178, 224, 270].forEach((x) => (w += `<rect x="${x}" y="66" width="40" height="36" rx="5" fill="${C.win}"/>`));
      return wrap(`
        <path d="${body}" fill="${C.body}"/>
        <rect x="24" y="116" width="350" height="8" fill="${C.brand}"/>
        ${w}<path d="M318 66h12q14 0 20 14l10 24h-42z" fill="${C.win}"/>
        <rect x="360" y="132" width="14" height="7" rx="2" fill="${C.brand}"/><rect x="24" y="128" width="7" height="14" rx="2" fill="${C.red}"/>
        <path d="${body}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
        ${wheel(86)}${wheel(312)}`);
    },
    bus() {
      const body = "M18 160V52q0-16 16-18h328q18 0 20 18v108q0 8-8 8H26q-8 0-8-8z";
      let w = "";
      [30, 74, 118, 162, 206, 250, 294].forEach((x) => (w += `<rect x="${x}" y="46" width="40" height="50" rx="5" fill="${C.win}"/>`));
      let bay = "";
      [128, 176, 224].forEach((x) => (bay += `<rect x="${x}" y="130" width="42" height="26" rx="3" fill="none" stroke="${C.line}" stroke-width="2"/>`));
      return wrap(`
        <path d="${body}" fill="${C.body}"/>
        ${w}<rect x="342" y="44" width="32" height="68" rx="7" fill="${C.win}"/>
        <rect x="18" y="106" width="364" height="9" fill="${C.brand}"/><rect x="18" y="118" width="364" height="3" fill="${C.ink}"/>
        ${bay}
        <rect x="366" y="140" width="16" height="8" rx="2" fill="${C.brand}"/><rect x="18" y="132" width="7" height="16" rx="2" fill="${C.red}"/>
        <path d="${body}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
        ${wheel(82, 166)}${wheel(306, 166)}`);
    }
  };
  const illusEl = (type) => {
    const d = document.createElement("span");
    d.className = "illus";
    d.innerHTML = (ILLUS[type] || ILLUS.van)();
    return d;
  };

  /* Pasang foto di atas gambar cadangan. Kalau file belum ada, cadangan tetap tampil. */
  function mountImage(container, src, alt, item, eager) {
    const img = new Image();
    img.alt = alt;
    img.decoding = "async";
    if (!eager) img.loading = "lazy";
    img.addEventListener("load", () => { container.classList.add("has-photo"); if (item) item._ok = true; }, { once: true });
    img.addEventListener("error", () => { img.remove(); if (item) item._broken = true; }, { once: true });
    img.src = src;
    container.appendChild(img);
    return img;
  }

  /* ---------- Link WhatsApp & Instagram ---------- */
  function bindWa(root = document) {
    $$("[data-wa]", root).forEach((a) => {
      a.href = waLink(a.dataset.wa);
      a.target = "_blank";
      a.rel = "noopener";
    });
  }
  bindWa();
  $$("[data-wa-number]").forEach((el) => (el.textContent = SITE.waTampil));
  $$("[data-ig]").forEach((a) => (a.href = "https://www.instagram.com/" + SITE.instagram + "/"));

  /* ---------- Hero ---------- */
  const heroFrame = $("#hero-frame");
  if (heroFrame) {
    heroFrame.appendChild(illusEl("bus"));
    mountImage(heroFrame, SITE.heroFoto, SITE.nama + " — armada pariwisata", null, true);
  }

  /* ---------- Armada ---------- */
  const list = $("#armada-list");
  const tabsEl = $("#tabs");
  let activeGroup = "semua";

  const chipsFor = (k) => {
    const yes = k.termasuk.map((t) => `<span class="chip chip--yes"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>${esc(t)}</span>`).join("");
    const no = k.belum.map((t) => `<span class="chip chip--no"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>${esc(t)}</span>`).join("");
    return `<span class="chip chip--info">${esc(k.catatan)}</span>${yes}${no}`;
  };

  function renderArmada() {
    // Tabs
    const tabs = [{ id: "semua", judul: "Semua" }].concat(KELOMPOK);
    tabsEl.innerHTML = tabs.map((t) => {
      const count = t.id === "semua" ? ARMADA.length : ARMADA.filter((a) => a.kelompok === t.id).length;
      return `<button class="tab" type="button" role="tab" aria-selected="${t.id === activeGroup}" aria-controls="armada-list" data-tab="${t.id}">${esc(t.judul)}<span class="tab__count">${count}</span></button>`;
    }).join("");

    // Groups
    list.innerHTML = "";
    KELOMPOK.forEach((k) => {
      const items = ARMADA.filter((a) => a.kelompok === k.id);
      if (!items.length) return;
      const g = document.createElement("section");
      g.className = "group";
      g.dataset.group = k.id;
      g.setAttribute("aria-labelledby", "grp-" + k.id);
      g.innerHTML = `
        <div class="group__head">
          <div class="group__title"><h3 id="grp-${k.id}">${esc(k.judul)}</h3><p>${esc(k.sub)}</p></div>
          <div class="group__note">${chipsFor(k)}</div>
        </div>
        <div class="cards"></div>`;
      const cards = $(".cards", g);
      items.forEach((a) => cards.appendChild(cardEl(a, k)));
      if (items.length % 4 !== 0) cards.appendChild(helpCard(k));
      list.appendChild(g);
    });
    applyFilter();
  }

  function cardEl(a, k) {
    const idx = ARMADA.indexOf(a);
    const el = document.createElement("article");
    el.className = "car" + (a.unggulan ? " car--featured" : "");
    const perk = a.kelompok === "mobil" ? "Driver · 12 jam" : "BBM + Driver";
    const msg = `Halo ${SITE.nama}, saya mau pesan *${a.nama}* (${rupiah(a.harga)}${a.satuan}).\nMohon info ketersediaannya untuk tanggal: `;
    el.innerHTML = `
      <button class="car__media" type="button" data-lb="armada" data-index="${idx}" aria-label="Lihat foto ${esc(a.nama)}">
        ${a.unggulan ? '<span class="car__badge">Unggulan</span>' : ""}
        <span class="car__zoom" aria-hidden="true"><svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg></span>
      </button>
      <div class="car__body">
        <h4 class="car__name">${esc(a.nama)}</h4>
        <p class="car__desc">${esc(a.deskripsi)}</p>
        <div class="car__meta">
          ${a.kursi ? `<span class="chip">${esc(a.kursi)}</span>` : ""}
          <span class="chip">${perk}</span>
        </div>
        <div class="car__foot">
          <div class="price"><small>Harga</small><strong>${rupiah(a.harga)}</strong><span>${esc(a.satuan)}</span></div>
          <a class="btn btn--dark car__btn" data-wa="${esc(msg)}">
            <svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"/></svg>
            Pesan<span class="long">&nbsp;sekarang</span>
          </a>
        </div>
      </div>`;
    const media = $(".car__media", el);
    media.prepend(illusEl(a.ilustrasi));
    mountImage(media, a.foto, a.nama, a);
    bindWa(el);
    return el;
  }

  function helpCard(k) {
    const el = document.createElement("div");
    el.className = "car car--help";
    el.innerHTML = `
      <span class="help__icon" aria-hidden="true"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/></svg></span>
      <h4>Bingung pilih armada?</h4>
      <p>Kirim jumlah peserta dan tujuanmu, admin bantu pilihkan ${esc(k.judul.toLowerCase())} yang paling pas.</p>
      <a class="btn btn--ghost" data-wa="Halo ${esc(SITE.nama)}, saya mau dibantu pilih armada ${esc(k.judul)}. Jumlah peserta: \nTujuan: \nTanggal: ">Tanya admin</a>`;
    bindWa(el);
    return el;
  }

  function applyFilter() {
    $$(".group", list).forEach((g) => (g.hidden = !(activeGroup === "semua" || g.dataset.group === activeGroup)));
    $$(".tab", tabsEl).forEach((t) => t.setAttribute("aria-selected", String(t.dataset.tab === activeGroup)));
  }

  tabsEl.addEventListener("click", (e) => {
    const t = e.target.closest(".tab");
    if (!t) return;
    activeGroup = t.dataset.tab;
    applyFilter();
  });
  tabsEl.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const tabs = $$(".tab", tabsEl);
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
    next.focus(); next.click();
  });
  $$("[data-filter]").forEach((a) => a.addEventListener("click", () => { activeGroup = a.dataset.filter; applyFilter(); }));

  renderArmada();

  /* ---------- Booking form → WhatsApp ---------- */
  const sel = $("#bk-armada");
  sel.innerHTML = `<option value="">Belum tahu, bantu pilihkan</option>` + KELOMPOK.map((k) =>
    `<optgroup label="${esc(k.judul)}">` + ARMADA.filter((a) => a.kelompok === k.id).map((a) =>
      `<option value="${esc(a.id)}">${esc(a.nama)} — ${rupiah(a.harga)}</option>`).join("") + `</optgroup>`).join("");
  const dateInput = $("#bk-tanggal");
  const today = new Date();
  dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  $("#booking").addEventListener("submit", (e) => {
    e.preventDefault();
    const a = ARMADA.find((x) => x.id === sel.value);
    let tgl = "-";
    if (dateInput.value) {
      const [y, m, d] = dateInput.value.split("-").map(Number);
      tgl = new Date(y, m - 1, d).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    }
    const tujuan = $("#bk-tujuan").value.trim() || "-";
    const lines = [
      `Halo ${SITE.nama}, saya mau cek ketersediaan armada:`,
      "",
      `• Armada: ${a ? `${a.nama} (${rupiah(a.harga)}${a.satuan})` : "Belum tahu, mohon dibantu pilihkan"}`,
      `• Tanggal berangkat: ${tgl}`,
      `• Lama sewa: ${$("#bk-lama").value}`,
      `• Tujuan: ${tujuan}`,
      "",
      "Terima kasih."
    ];
    const url = waLink(lines.join("\n"));
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    else location.href = url; // kalau popup diblokir browser
  });

  /* ---------- Galeri dokumentasi ---------- */
  const gallery = $("#gallery");
  DOKUMENTASI.forEach((d, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "shot";
    b.dataset.lb = "dok";
    b.dataset.index = i;
    b.setAttribute("aria-label", d.caption ? "Lihat foto: " + d.caption : "Lihat foto dokumentasi " + (i + 1));
    if (d.caption) b.insertAdjacentHTML("beforeend", `<span class="shot__cap">${esc(d.caption)}</span>`);
    b.insertAdjacentHTML("afterbegin", `<span class="shot__ph"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>Foto dokumentasi ${i + 1}</span>`);
    mountImage(b, d.kecil || d.foto, d.caption || "Dokumentasi tour " + SITE.nama, d);
    gallery.appendChild(b);
  });
  /* Tampilkan sebagian dulu, sisanya lewat tombol */
  const more = $("#gallery-more");
  if (more && DOKUMENTASI.length > 12) {
    more.hidden = false;
    more.querySelector("b").textContent = DOKUMENTASI.length;
    more.addEventListener("click", () => { gallery.classList.add("is-all"); more.hidden = true; });
  }

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox");
  const lbMedia = $("#lb-media");
  const lbCap = $("#lb-caption");
  let lbList = [], lbIndex = 0, lbKind = "";

  function lbRender() {
    const it = lbList[lbIndex];
    lbMedia.innerHTML = "";
    if (lbKind === "armada") {
      lbCap.textContent = `${it.nama} — ${rupiah(it.harga)}${it.satuan}`;
      if (it._broken) lbMedia.appendChild(illusEl(it.ilustrasi));
      else { const img = new Image(); img.src = it.foto; img.alt = it.nama; img.onerror = () => { img.remove(); lbMedia.appendChild(illusEl(it.ilustrasi)); }; lbMedia.appendChild(img); }
    } else {
      lbCap.textContent = it.caption || `Dokumentasi ${lbIndex + 1} dari ${lbList.length}`;
      const empty = () => (lbMedia.innerHTML = `<div class="illus" style="color:#9AA0AB;font-weight:600">Foto dokumentasi belum ditambahkan</div>`);
      if (it._broken) empty();
      else { const img = new Image(); img.alt = it.caption || "Dokumentasi tour"; img.onerror = () => { img.remove(); empty(); }; img.src = it.foto; lbMedia.appendChild(img); }
    }
    const multi = lbList.length > 1;
    $("[data-lb-prev]", lb).hidden = !multi;
    $("[data-lb-next]", lb).hidden = !multi;
  }
  function lbOpen(kind, index) {
    lbKind = kind;
    lbList = kind === "armada" ? ARMADA : DOKUMENTASI;
    lbIndex = index;
    lbRender();
    if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  }
  function lbClose() {
    if (typeof lb.close === "function") lb.close(); else lb.removeAttribute("open");
  }
  lb.addEventListener("close", () => (document.body.style.overflow = ""));
  const lbStep = (d) => { lbIndex = (lbIndex + d + lbList.length) % lbList.length; lbRender(); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-lb]");
    if (t) lbOpen(t.dataset.lb, Number(t.dataset.index));
  });
  $("[data-lb-close]", lb).addEventListener("click", lbClose);
  $("[data-lb-prev]", lb).addEventListener("click", () => lbStep(-1));
  $("[data-lb-next]", lb).addEventListener("click", () => lbStep(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lbClose(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") lbStep(-1);
    if (e.key === "ArrowRight") lbStep(1);
  });
  // geser (swipe) di HP
  let tx = null;
  lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50 && lbList.length > 1) lbStep(dx < 0 ? 1 : -1);
    tx = null;
  });

  /* ---------- Header & menu HP ---------- */
  const header = $("#header");
  const nav = $("#nav");
  const toggle = $(".menu-toggle");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("is-open") && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });

  /* Menu aktif sesuai bagian yang sedang dilihat */
  if ("IntersectionObserver" in window) {
    const links = $$('.nav a[href^="#"]');
    const map = new Map(links.map((l) => [l.getAttribute("href").slice(1), l]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((l) => l.classList.remove("is-active"));
          const l = map.get(en.target.id);
          if (l) l.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- Animasi muncul saat scroll ---------- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal");
    const els = $$(".section__head, .feature, .car, .service, .shot, .value, .stat, .step, .qa, .cta, .about__copy");
    els.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Lain-lain ---------- */
  $("#stat-armada").textContent = ARMADA.length;
  $("#year").textContent = new Date().getFullYear();
  if (SITE.alamat) $("#footer-kontak").insertAdjacentHTML("beforeend", `<span>${esc(SITE.alamat)}</span>`);
  if (SITE.nib) $$("[data-nib]").forEach((el) => (el.textContent = "NIB " + SITE.nib));
  if (SITE.email) $("#footer-kontak").insertAdjacentHTML("beforeend", `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`);
})();
