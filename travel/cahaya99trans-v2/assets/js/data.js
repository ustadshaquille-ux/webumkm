/* =========================================================
   DATA WEBSITE CAHAYA99 TRANS
   Ubah harga, armada, foto, dan kontak cukup di file ini.
   ========================================================= */

const SITE = {
  nama: "Cahaya99 Trans",
  tahunBerdiri: 2018,
  // Nomor WhatsApp format internasional (tanpa +, tanpa 0 di depan)
  wa: "62895405551050",
  waTampil: "0895-4055-51050",
  instagram: "cahaya99trans",
  alamat: "Komplek Karang Tengah Permai, Jl. Mahoni No. 8A Blok TI, Karang Timur, Kec. Karang Tengah, Kota Tangerang, Banten 15157",
  email: "",    // isi kalau ada
  heroFoto: "assets/img/hero/hero.webp",
  nib: "2912220040572",
  tiktok: "cahaya99_trans"
};

/* Kelompok armada + catatan harganya */
const KELOMPOK = [
  {
    id: "hiace",
    judul: "Hiace & Elf",
    sub: "Untuk rombongan kecil sampai menengah",
    catatan: "City Tour Jakarta",
    termasuk: ["BBM", "Driver"],
    belum: ["Tol", "Parkir", "Makan", "Tip"]
  },
  {
    id: "bus",
    judul: "Bus Pariwisata",
    sub: "Untuk rombongan besar, study tour, dan outing kantor",
    catatan: "City Tour Jakarta",
    termasuk: ["BBM", "Driver"],
    belum: ["Tol", "Parkir", "Makan", "Tip"]
  },
  {
    id: "mobil",
    judul: "Mobil + Driver",
    sub: "Untuk perjalanan keluarga dan urusan bisnis",
    catatan: "Pemakaian 12 jam",
    termasuk: ["Driver"],
    belum: []
  }
];

/*
  ilustrasi: gambar cadangan kalau foto belum ada ("van" | "minibus" | "bus" | "mobil")
  kursi: kapasitas (perkiraan, sama dengan website utama; kosongkan = tidak tampil)
  satuan: tulisan setelah harga, persis format klien ("/Day" untuk bus & Hiace, " / 12 jam" untuk mobil)
*/
const ARMADA = [
  {
    id: "hiace-commuter", kelompok: "hiace", nama: "Hiace Commuter",
    harga: 1400000, satuan: "/Day",
    foto: "assets/img/armada/hiace-commuter.webp", ilustrasi: "van", kursi: "15 kursi",
    deskripsi: "Pilihan hemat untuk rombongan kecil, city tour, dan antar-jemput."
  },
  {
    id: "hiace-premio", kelompok: "hiace", nama: "Hiace Premio",
    harga: 1700000, satuan: "/Day",
    foto: "assets/img/armada/hiace-premio.webp", ilustrasi: "van", kursi: "14 kursi",
    deskripsi: "Kabin lebih lega dan nyaman untuk perjalanan rombongan."
  },
  {
    id: "hiace-premio-luxury", kelompok: "hiace", nama: "Hiace Premio Luxury",
    harga: 3000000, satuan: "/Day",
    foto: "assets/img/armada/hiace-premio-luxury.webp", ilustrasi: "van", kursi: "Kursi captain",
    deskripsi: "Interior mewah untuk tamu VIP dan perjalanan eksekutif.",
    unggulan: true
  },
  {
    id: "elf-long", kelompok: "hiace", nama: "Elf Long",
    harga: 1500000, satuan: "/Day",
    foto: "assets/img/armada/elf-long.webp", ilustrasi: "minibus", kursi: "19 kursi",
    deskripsi: "Muat lebih banyak penumpang dengan biaya yang efisien."
  },
  {
    id: "jumbo-coaster", kelompok: "bus", nama: "Jumbo / Coaster",
    harga: 1800000, satuan: "/Day",
    foto: "assets/img/armada/jumbo-coaster.webp", ilustrasi: "minibus", kursi: "25–29 kursi",
    deskripsi: "Bus kecil yang lincah untuk rombongan menengah."
  },
  {
    id: "medium-bus", kelompok: "bus", nama: "Medium Bus",
    harga: 2000000, satuan: "/Day",
    foto: "assets/img/armada/medium-bus.webp", ilustrasi: "bus", kursi: "31–35 kursi",
    deskripsi: "Pas untuk wisata sekolah, komunitas, dan acara kantor."
  },
  {
    id: "big-bus", kelompok: "bus", nama: "Big Bus",
    harga: 2800000, satuan: "/Day",
    foto: "assets/img/armada/big-bus.webp", ilustrasi: "bus", kursi: "45–59 kursi",
    deskripsi: "Untuk rombongan besar: study tour, outing, dan wisata keluarga besar.",
    unggulan: true
  },
  {
    id: "veloz-hybrid", kelompok: "mobil", nama: "Veloz Hybrid",
    harga: 800000, satuan: " / 12 jam",
    foto: "assets/img/armada/veloz-hybrid.webp", ilustrasi: "mobil", kursi: "7 kursi",
    deskripsi: "Irit, senyap, dan nyaman untuk perjalanan keluarga."
  },
  {
    id: "innova-reborn", kelompok: "mobil", nama: "Innova Reborn",
    harga: 900000, satuan: " / 12 jam",
    foto: "assets/img/armada/innova-reborn.webp", ilustrasi: "mobil", kursi: "7 kursi",
    deskripsi: "Andalan perjalanan keluarga dan dinas yang tangguh."
  },
  {
    id: "innova-zenix", kelompok: "mobil", nama: "Innova Zenix",
    harga: 1200000, satuan: " / 12 jam",
    foto: "assets/img/armada/innova-zenix.webp", ilustrasi: "mobil", kursi: "7 kursi",
    deskripsi: "Generasi terbaru Innova, lebih modern dan nyaman."
  }
];

/* Foto dokumentasi tour (asli dari klien). kecil = versi galeri, foto = ukuran penuh untuk lightbox. */
const DOKUMENTASI = [
  { foto: "assets/img/dokumentasi/dok-01.webp", kecil: "assets/img/dokumentasi/dk-01.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-02.webp", kecil: "assets/img/dokumentasi/dk-02.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-03.webp", kecil: "assets/img/dokumentasi/dk-03.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-04.webp", kecil: "assets/img/dokumentasi/dk-04.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-05.webp", kecil: "assets/img/dokumentasi/dk-05.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-06.webp", kecil: "assets/img/dokumentasi/dk-06.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-07.webp", kecil: "assets/img/dokumentasi/dk-07.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-08.webp", kecil: "assets/img/dokumentasi/dk-08.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-09.webp", kecil: "assets/img/dokumentasi/dk-09.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-10.webp", kecil: "assets/img/dokumentasi/dk-10.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-11.webp", kecil: "assets/img/dokumentasi/dk-11.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-12.webp", kecil: "assets/img/dokumentasi/dk-12.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-13.webp", kecil: "assets/img/dokumentasi/dk-13.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-14.webp", kecil: "assets/img/dokumentasi/dk-14.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-15.webp", kecil: "assets/img/dokumentasi/dk-15.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-16.webp", kecil: "assets/img/dokumentasi/dk-16.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-17.webp", kecil: "assets/img/dokumentasi/dk-17.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-18.webp", kecil: "assets/img/dokumentasi/dk-18.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-19.webp", kecil: "assets/img/dokumentasi/dk-19.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-20.webp", kecil: "assets/img/dokumentasi/dk-20.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-21.webp", kecil: "assets/img/dokumentasi/dk-21.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-22.webp", kecil: "assets/img/dokumentasi/dk-22.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-23.webp", kecil: "assets/img/dokumentasi/dk-23.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-24.webp", kecil: "assets/img/dokumentasi/dk-24.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-25.webp", kecil: "assets/img/dokumentasi/dk-25.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-26.webp", kecil: "assets/img/dokumentasi/dk-26.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-27.webp", kecil: "assets/img/dokumentasi/dk-27.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-28.webp", kecil: "assets/img/dokumentasi/dk-28.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-29.webp", kecil: "assets/img/dokumentasi/dk-29.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-30.webp", kecil: "assets/img/dokumentasi/dk-30.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-31.webp", kecil: "assets/img/dokumentasi/dk-31.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-32.webp", kecil: "assets/img/dokumentasi/dk-32.webp", caption: "" },
  { foto: "assets/img/dokumentasi/dok-33.webp", kecil: "assets/img/dokumentasi/dk-33.webp", caption: "" }
];
