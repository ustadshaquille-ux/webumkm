/* SATU-SATUNYA tempat mengubah harga, nomor WhatsApp, gaya, dan isi contoh.
   Harga alamat = selisih dari .my.id yang sudah termasuk paket (sumber: LEADS_V2/KATALOG_WA/katalog_data.py). */
const HARGA = { satu: 350000, lima: 500000, tambah: 50000 };

const ALAMAT = [
  { id: 'my.id', t: 0, ket: 'Sudah termasuk' },
  { id: 'com', t: 220000, ket: 'Paling dikenal orang' },
  { id: 'id', t: 250000, ket: 'Singkat, khas Indonesia' },
  { id: 'co.id', t: 300000, ket: 'Perlu dokumen badan usaha' },
  { id: 'sch.id', t: 50000, ket: 'Khusus sekolah, perlu dokumen' },
  { id: 'punya', t: 0, ket: 'Kami sambungkan ke website baru', label: 'Saya sudah punya alamat' },
];

/* webumkm.my.id/pilih/?wa=458 -> pilihan klien terkirim ke nomor yang sedang dia ajak bicara */
const NOMOR = { '038': '628131880038', '287': '6285165574287', '458': '6289525989458', '473': '6283197445473', '698': '6287869312698' };

const GAYA = [
  { n: 'Bersih', ket: 'Terang, lega, menenangkan', w: [['Hijau tua', '#14513a', '#fff', '#eef4ef'], ['Biru laut', '#1b4d6b', '#fff', '#edf3f7'], ['Marun', '#76293a', '#fff', '#f8f0f1'], ['Arang', '#2a2f36', '#fff', '#f1f2f3']],
    asli: ['fisio', 'Fisioterapi Puri Bintaro', 'https://fisioterapipuribintarohijau.my.id'] },
  { n: 'Elegan', ket: 'Foto besar, suasana mewah', w: [['Cokelat kayu', '#8a5a2b', '#fff', '#1f1610'], ['Zaitun', '#5e6339', '#fff', '#15180e'], ['Biru malam', '#2f4c70', '#fff', '#0d1520'], ['Anggur', '#702c42', '#fff', '#1d0d13']],
    asli: ['smart', 'SMART Kitchen Set', 'https://smart-kitchen-set.pages.dev'] },
  { n: 'Tegas', ket: 'Huruf besar, langsung ke inti', w: [['Biru', '#1f4bd1', '#fff', '#e9eaec'], ['Merah bata', '#b83a1b', '#fff', '#eceae7'], ['Hijau', '#17693f', '#fff', '#e8ebe8'], ['Hitam', '#15171a', '#fff', '#ebebea']],
    asli: ['kontruksi', 'Atar Jaya Raska Kontruksi', 'https://kontruksijaya88.pages.dev'] },
  { n: 'Ramah', ket: 'Hangat, banyak lengkungan', w: [['Hijau segar', '#1b7440', '#fff', '#e6f3e4'], ['Biru cerah', '#1b66c2', '#fff', '#e2effb'], ['Jingga', '#b94d08', '#fff', '#fdeedd'], ['Merah muda', '#b93068', '#fff', '#fce8ef']],
    asli: ['lpk', 'LPK Tritama Karya Maharani', 'https://tritamakaryamaharani.my.id'] },
  { n: 'Gelap', ket: 'Hitam dengan satu warna menyala', w: [['Emas', '#dcaa45', '#17130a', '#121110'], ['Perak', '#cfd6dc', '#121417', '#101214'], ['Zamrud', '#48c795', '#06170f', '#0c1310'], ['Biru es', '#79b8ff', '#071320', '#0c1016']],
    asli: ['cahaya', 'Cahaya99 Trans', 'https://cahaya99trans.my.id'] },
  { n: 'Berani', ket: 'Seperti poster, mencuri perhatian', w: [['Kuning', '#ffd021', '#111', '#111111'], ['Merah', '#d3221b', '#fff', '#120706'], ['Biru listrik', '#2242f0', '#fff', '#060a1c'], ['Hitam', '#111111', '#fff', '#111111']],
    asli: ['salve', 'SALVE.CO', 'https://ustadshaquille-ux.github.io/salve-co/'] },
];

/* g = gaya yang disarankan (urutan GAYA, mulai 0) */
const BIDANG = {
  kuliner: { label: 'Kuliner', g: 3, j: 'Rasa yang membuat orang kembali.', l: 'Makan di tempat, bawa pulang, atau pesan untuk acara. Lihat menunya, lalu pesan lewat WhatsApp.', c: 'Pesan sekarang',
    s: [['Menu harian', 'Daftar menu lengkap dengan foto dan harga.'], ['Makan di tempat', 'Suasana, jam buka, dan cara memesan meja.'], ['Pesanan acara', 'Porsi dan menu disesuaikan dengan acara Anda.']], f: 'kuliner' },
  sehat: { label: 'Kesehatan', g: 0, j: 'Berobat dengan tenang, dijelaskan sampai paham.', l: 'Pemeriksaan, tindakan, dan kontrol dalam satu tempat, dengan jadwal yang bisa Anda pilih.', c: 'Buat janji',
    s: [['Perawatan gigi', 'Pembersihan, penambalan, dan pencabutan.'], ['Pemeriksaan umum', 'Keluhan diperiksa, lalu dijelaskan langkah berikutnya.'], ['Kontrol rutin', 'Jadwal berikutnya diingatkan lewat WhatsApp.']], f: 'sehat' },
  bangun: { label: 'Bangunan & interior', g: 2, j: 'Dibangun rapi, sesuai rencana.', l: 'Bangun baru, renovasi, dan interior, dikerjakan satu tim dari gambar sampai serah terima.', c: 'Minta survei',
    s: [['Bangun baru', 'Rumah, ruko, dan kantor dari nol.'], ['Renovasi', 'Tambah lantai, ubah ruang, perbaiki atap.'], ['Interior', 'Lemari, dapur, dan partisi sesuai ukuran.']], f: 'bangun' },
  travel: { label: 'Travel & rental', g: 4, j: 'Berangkat nyaman, sampai tepat waktu.', l: 'Sewa bus, sewa mobil, dan paket wisata untuk keluarga, sekolah, dan kantor.', c: 'Cek jadwal',
    s: [['Paket wisata', 'Rute, penginapan, dan makan sudah diatur.'], ['Sewa bus', 'Pilihan bus sedang dan bus besar.'], ['Sewa mobil', 'Harian atau mingguan, dengan sopir.']], f: 'travel' },
  sekolah: { label: 'Sekolah & kursus', g: 3, j: 'Belajar dengan gembira, tumbuh percaya diri.', l: 'Kenali program, biaya, dan kegiatan kami, lalu daftar langsung dari ponsel.', c: 'Daftar sekarang',
    s: [['Kelas reguler', 'Kelompok kecil dengan pengajar tetap.'], ['Kelas tambahan', 'Bahasa, seni, dan olahraga.'], ['Kegiatan siswa', 'Kunjungan, pentas, dan lomba.']], f: 'sekolah' },
  cantik: { label: 'Salon & kecantikan', g: 1, j: 'Waktu tenang untuk merawat diri.', l: 'Pilih perawatan, lihat harganya, lalu pesan jadwal tanpa perlu antre.', c: 'Pesan jadwal',
    s: [['Perawatan rambut', 'Pijat, masker, dan perawatan akar.'], ['Potong dan warna', 'Disesuaikan dengan bentuk wajah.'], ['Produk perawatan', 'Pilihan yang kami pakai setiap hari.']], f: 'cantik' },
  acara: { label: 'Acara & pernikahan', g: 1, j: 'Hari penting, diurus sampai hal terkecil.', l: 'Dekorasi, susunan acara, dan tim di lokasi. Anda cukup menikmati harinya.', c: 'Cek tanggal',
    s: [['Pernikahan', 'Akad sampai resepsi dalam satu tim.'], ['Acara kantor', 'Peluncuran, rapat besar, dan syukuran.'], ['Dekorasi', 'Tema dan bunga sesuai keinginan.']], f: 'acara' },
  toko: { label: 'Toko & produk', g: 5, j: 'Koleksi baru sudah datang.', l: 'Lihat koleksi, pilih ukuran, lalu pesan lewat WhatsApp.', c: 'Lihat koleksi',
    s: [['Koleksi baru', 'Diperbarui setiap ada barang datang.'], ['Paling dicari', 'Pilihan yang sering dipesan ulang.'], ['Pesanan khusus', 'Ukuran dan jumlah sesuai kebutuhan.']], f: 'toko' },
  kantor: { label: 'Jasa profesional', g: 0, j: 'Urusan rumit, dijelaskan dengan sederhana.', l: 'Ceritakan kebutuhan Anda. Kami jelaskan langkah, waktu, dan biayanya sejak awal.', c: 'Konsultasi',
    s: [['Konsultasi', 'Bertemu langsung atau lewat telepon.'], ['Pengurusan dokumen', 'Berkas disiapkan dan dipantau.'], ['Pendampingan', 'Didampingi sampai urusan selesai.']], f: 'kantor' },
  lain: { label: 'Bidang lain', g: 2, j: 'Kenali usaha kami lebih dekat.', l: 'Layanan, hasil kerja, dan cara menghubungi kami, semuanya dalam satu tempat.', c: 'Hubungi kami',
    s: [['Layanan utama', 'Penjelasan singkat dan harganya.'], ['Hasil kerja', 'Foto pekerjaan yang sudah selesai.'], ['Cara memesan', 'Langkahnya jelas sejak awal.']], f: 'kantor' },
};

const HALAMAN = ['Beranda', 'Tentang', 'Layanan', 'Galeri', 'Kontak', 'Daftar harga', 'Produk', 'Portofolio', 'Tim kami', 'Testimoni', 'Artikel', 'Cabang', 'Tanya jawab', 'Karier'];

/* Fitur di luar paket: harganya dibahas setelah kebutuhannya jelas */
const FITUR = ['Toko online dengan keranjang', 'Pemesanan jadwal', 'Kasir dan stok', 'Dua bahasa', 'Akun pelanggan'];

const ada = (o, k) => Object.prototype.hasOwnProperty.call(o, k); // supaya ?b=__proto__ tidak dianggap sah
const rupiah = (x) => 'Rp' + String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const hargaHalaman = (n) => n <= 5 ? Math.min(HARGA.satu + HARGA.tambah * (Math.max(n, 1) - 1), HARGA.lima) : HARGA.lima + HARGA.tambah * (n - 5);
