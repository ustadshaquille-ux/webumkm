(function () {
  var WA = "62895405551050";
  var $ = function (s, c) { return (c || document).querySelector(s); };

  // header: garis tipis saat digulir
  var nav = $(".nav");
  function cekGulir() { if (nav) nav.classList.toggle("is-scroll", window.scrollY > 8); }
  cekGulir();
  window.addEventListener("scroll", cekGulir, { passive: true });

  // menu ponsel
  var bg = $(".burger"), mn = $("#menu");
  function tutup() { if (!mn) return; mn.classList.remove("is-on"); bg.setAttribute("aria-expanded", "false"); bg.setAttribute("aria-label", "Buka menu"); }
  if (bg && mn) {
    bg.addEventListener("click", function () {
      var buka = mn.classList.toggle("is-on");
      bg.setAttribute("aria-expanded", buka ? "true" : "false");
      bg.setAttribute("aria-label", buka ? "Tutup menu" : "Buka menu");
    });
    mn.addEventListener("click", function (e) { if (e.target.closest("a")) tutup(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") tutup(); });
    window.addEventListener("resize", function () { if (window.innerWidth > 1080) tutup(); });
  }

  // tahun
  var th = $("[data-tahun]");
  if (th) th.textContent = new Date().getFullYear();

  // formulir -> WhatsApp
  var f = $("#form");
  if (f) {
    var tgl = $("#tgl");
    if (tgl) { try { tgl.min = new Date().toISOString().slice(0, 10); } catch (e) {} }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var nama = $("#nama").value.trim(), g = $("#galat");
      if (!nama) { g.textContent = "Mohon isi nama Anda."; $("#nama").focus(); return; }
      g.textContent = "";
      var tanggal = tgl && tgl.value ? new Date(tgl.value + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "";
      var baris = ["Halo, Cahaya99 Trans.", "Saya " + nama + " ingin memesan kendaraan."];
      if (tanggal) baris.push("Tanggal berangkat: " + tanggal);
      var tj = $("#tujuan").value.trim(); if (tj) baris.push("Tujuan: " + tj);
      var jml = $("#jml").value.trim(); if (jml) baris.push("Jumlah penumpang: " + jml + " orang");
      baris.push("Unit: " + $("#unit").value);
      var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(baris.join("\n"));
      // "noopener" di fitur window.open selalu mengembalikan null, jadi putus opener secara manual
      var w = window.open(url, "_blank");
      if (w) { try { w.opener = null; } catch (err) {} } else { location.href = url; }
    });
  }
})();
