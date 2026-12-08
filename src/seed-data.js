// Data awal. Kontak dan alamat bisnis diatur lewat Admin > Pengaturan. Naskah dirapikan Desember 2026 (lihat src/legacy/seed-data-v1.js untuk versi sebelumnya).

const settings = {
  site_name: 'Biru Website Indonesia',
  legal_name: 'PT Biru Website Indonesia',
  tagline: 'Jasa pembuatan website dengan harga jelas. Domain, hosting, dan email perusahaan sudah termasuk di paket standar.',
  hero_eyebrow: 'Jasa Pembuatan Website',
  hero_title_a: 'Website bisnis siap online dalam',
  hero_title_b: '2 sampai 6 hari.',
  hero_text: 'Landing page mulai Rp 500.000, company profile mulai Rp 1.500.000, toko online mulai Rp 2.500.000. Domain, hosting, SSL, dan email perusahaan sudah termasuk. Waktu pengerjaan dihitung sejak materi lengkap.',
  contact_email: 'halo@example.com',
  contact_phone: '+62 800-0000-0000',
  whatsapp: '6280000000000',
  address_primary: 'Alamat kantor belum diisi (ubah di Admin > Pengaturan).',
  address_secondary: '',
  city: 'Jakarta',
  region: 'DKI Jakarta',
  country: 'ID',
  opening_hours: 'Senin - Jumat, 09.00 - 17.00 WIB',
  instagram: '',
  linkedin: '',
  youtube: '',
  ga_id: '',
  member_launch: '',
  footer_note: ''
};

const pages = [
  { slug: 'home', title: 'Beranda', meta_title: 'Jasa Pembuatan Website Profesional | Biru Website Indonesia', meta_description: 'Jasa pembuatan website company profile, landing page, toko online, web application, dan hosting terkelola untuk bisnis, perusahaan, dan lembaga.' },
  { slug: 'tentang-kami', title: 'Tentang Kami', meta_title: 'Tentang Biru Website Indonesia', meta_description: 'Tentang Biru Website Indonesia: pembuat website dan sistem untuk bisnis, perusahaan, dan lembaga, dari landing page sampai aplikasi khusus.' },
  { slug: 'portofolio', title: 'Portofolio', meta_title: 'Portofolio Website | Biru Website Indonesia', meta_description: 'Website yang sudah kami kerjakan: rental mobil, konsultan, komunitas, dan GPS tracker, ditambah contoh rancangan untuk bidang usaha lain.' },
  { slug: 'testimoni', title: 'Testimoni', meta_title: 'Testimoni Klien | Biru Website Indonesia', meta_description: 'Testimoni klien Biru Website Indonesia.' },
  { slug: 'artikel', title: 'Artikel & Panduan', meta_title: 'Artikel & Panduan Website | Biru Website Indonesia', meta_description: 'Panduan singkat memilih, menyiapkan, dan merawat website bisnis.' },
  { slug: 'kontak', title: 'Kontak', meta_title: 'Kontak Biru Website Indonesia', meta_description: 'Hubungi Biru Website Indonesia lewat formulir, WhatsApp, atau email untuk konsultasi pembuatan website.' },
  { slug: 'member', title: 'Member Area', meta_title: 'Member Area | Biru Website Indonesia', meta_description: 'Member Area Biru Website Indonesia sedang disiapkan.' },
  {
    slug: 'kebijakan-privasi', title: 'Kebijakan Privasi', meta_title: 'Kebijakan Privasi | Biru Website Indonesia',
    meta_description: 'Data apa yang kami kumpulkan lewat situs ini, untuk apa dipakai, dan bagaimana Anda dapat meminta penghapusannya.',
    body_html: `<h2>Data yang kami kumpulkan</h2>
<p>Saat Anda mengisi formulir kontak, kami menerima nama, email, nomor telepon (jika diisi), layanan yang diminati, dan isi pesan. Alamat IP kami catat untuk mencegah spam.</p>
<h2>Untuk apa data dipakai</h2>
<p>Hanya untuk membalas pesan Anda, menyusun penawaran, dan memperbaiki layanan kami. Kami tidak menjual data Anda kepada pihak lain.</p>
<h2>Penyimpanan</h2>
<p>Data disimpan di server kami dengan akses terbatas dan dicadangkan secara berkala. Tidak ada sistem yang sepenuhnya bebas risiko, tetapi kami menjaganya dengan sewajarnya.</p>
<h2>Cookie</h2>
<p>Situs ini hanya memakai cookie yang diperlukan untuk area admin. Jika kami mengaktifkan alat analitik, penggunaannya akan ditulis di halaman ini.</p>
<h2>Hak Anda</h2>
<p>Anda dapat meminta salinan, perbaikan, atau penghapusan data Anda dengan menghubungi kami lewat email di halaman Kontak.</p>
<p>Terakhir diperbarui: Desember 2026.</p>`
  },
  {
    slug: 'syarat-ketentuan', title: 'Syarat dan Ketentuan', meta_title: 'Syarat dan Ketentuan Layanan | Biru Website Indonesia',
    meta_description: 'Syarat layanan pembuatan website: kesepakatan, materi, revisi, domain dan hosting, serta dukungan setelah tayang.',
    body_html: `<h2>Kesepakatan</h2>
<p>Ruang lingkup, harga, jadwal, dan cara pembayaran disepakati tertulis sebelum pekerjaan dimulai.</p>
<h2>Materi dari klien</h2>
<p>Klien menyediakan logo, teks, dan foto, serta memastikan berhak memakainya. Materi yang terlambat dapat menggeser jadwal.</p>
<h2>Revisi</h2>
<p>Revisi dikerjakan selama masa peninjauan, sesuai lingkup yang disepakati. Permintaan di luar lingkup dikerjakan dengan kesepakatan terpisah.</p>
<h2>Domain, hosting, dan akses</h2>
<p>Domain dan akun layanan didaftarkan atas nama klien, kecuali disepakati lain. Informasi akses kami serahkan setelah pembayaran lunas.</p>
<h2>Setelah tayang</h2>
<p>Pembaruan isi setelah peluncuran menjadi tanggung jawab klien, kecuali tercakup dalam paket pemeliharaan yang disepakati.</p>
<h2>Perselisihan</h2>
<p>Kami utamakan penyelesaian lewat musyawarah. Bila tidak tercapai, berlaku hukum Republik Indonesia.</p>
<p>Terakhir diperbarui: Desember 2026.</p>`
  }
];

const std = {
  steps: [
    ['Konsultasi', 'Kita bahas usaha Anda, siapa pengunjungnya, dan halaman apa saja yang perlu ada.'],
    ['Perencanaan', 'Kami susun daftar halaman, alur menu, dan batas pekerjaan. Anda setujui sebelum desain dimulai.'],
    ['Produksi', 'Desain dan pemrograman dikerjakan dengan logo, foto, dan naskah yang Anda kirim.'],
    ['Peninjauan', 'Anda cek hasilnya di HP dan laptop, lalu kirim revisi. Kami perbaiki sampai sesuai.'],
    ['Peluncuran', 'Website kami aktifkan di domain Anda, lalu kami jelaskan cara memperbarui isinya.']
  ]
};

function pk(name, price, desc, features, highlight) {
  return { name, price_label: price, description: desc, features: features.join('\n'), highlight: highlight ? 1 : 0 };
}

const services = [
  {
    slug: 'company-profile', name: 'Website Company Profile', icon: 'building',
    summary: 'Halaman profil usaha lengkap: tentang, layanan, portofolio, dan kontak. Mulai Rp 1.500.000, jadi sekitar 6 hari.',
    hero_title: 'Company profile yang membuat calon klien yakin sebelum menghubungi.',
    hero_text: 'Profil usaha, layanan, proyek yang sudah dikerjakan, dan cara menghubungi Anda, tersusun di satu website.',
    intro_title: 'Calon klien biasanya mengecek website dulu.',
    intro_text: 'Kalau informasinya lengkap dan rapi, mereka lebih mudah memutuskan untuk menelepon atau mengirim pesan. Karena itu kami susun profil, layanan, portofolio, dan kontak supaya mudah ditemukan.',
    meta_title: 'Jasa Website Company Profile | Biru Website Indonesia',
    meta_description: 'Website company profile profesional untuk bisnis, perusahaan, dan lembaga dengan domain, hosting, email bisnis, SEO dasar, dan SSL.',
    keyword: 'jasa website company profile',
    audience: [['Perusahaan', 'Tampilkan profil, visi, dan layanan secara resmi.'], ['UMKM & Bisnis', 'Bangun kepercayaan sebelum calon pelanggan menghubungi.'], ['Lembaga & Organisasi', 'Sampaikan program dan informasi kepada publik.'], ['Kontraktor & Supplier', 'Tunjukkan pengalaman proyek dan kapabilitas.'], ['Konsultan & Profesional', 'Perkenalkan keahlian dan cara kerja Anda.'], ['Institusi Pendidikan', 'Sajikan program, fasilitas, dan informasi pendaftaran.']],
    feature: [['Struktur halaman jelas', 'Beranda, tentang, layanan, portofolio, dan kontak tersusun rapi.'], ['Responsif', 'Nyaman dibuka di ponsel, tablet, dan desktop.'], ['SEO dasar', 'Judul, deskripsi, sitemap, dan data terstruktur disiapkan.'], ['Domain, hosting, SSL', 'Paket lengkap agar website langsung dapat diakses aman.']],
    packages: [
      pk('CP Essential', 'Rp 1.500.000', 'Untuk bisnis yang membutuhkan profil ringkas dan siap online.', ['5 halaman website', 'Domain .com', 'Hosting 3 GB', '7 email perusahaan', 'Copywriting konten gratis', 'Integrasi WhatsApp', 'Form kontak', 'Desain responsif', 'SEO dasar', 'SSL', 'Optimasi kecepatan website', 'Revisi unlimited', 'Pengerjaan 6 hari', 'Perpanjangan Rp 500.000/tahun'], false),
      pk('CP Business', 'Rp 2.500.000', 'Untuk perusahaan dengan konten lebih lengkap dan kebutuhan pelacakan.', ['Semua fitur CP Essential', '10 halaman website', '15 email perusahaan', 'Google Analytics 4', 'Google Tag Manager', 'WhatsApp lead tracking', 'Form submission tracking', 'Google Search Console', 'Halaman produk/layanan', 'Integrasi media sosial', 'Struktur CTA berorientasi konversi', 'Dukungan teknis setelah website live', 'Perpanjangan Rp 500.000/tahun'], true),
      pk('CP Signature', 'Rp 4.000.000', 'Untuk kebutuhan tampilan dan fitur lebih khusus.', ['Semua fitur CP Business', '20 halaman website', '30 email perusahaan', 'Halaman produk/layanan dengan detail', 'Desain lebih custom/premium', 'Integrasi Meta Pixel', 'Google Ads conversion tracking', 'Conversion tracking lebih lengkap', 'Integrasi tambahan', 'Prioritas pengerjaan dan dukungan', 'Perpanjangan Rp 500.000/tahun'], false)
    ]
  },
  {
    slug: 'landing-page', name: 'Website Landing Page', icon: 'layout',
    summary: 'Satu halaman untuk satu tujuan: menjual produk, menawarkan jasa, atau mengumpulkan pendaftar. Mulai Rp 500.000, jadi sekitar 2 hari.',
    hero_title: 'Satu halaman, satu tujuan.',
    hero_text: 'Landing page untuk satu penawaran dengan satu tombol utama, misalnya chat WhatsApp atau isi formulir.',
    intro_title: 'Pengunjung langsung tahu harus berbuat apa.',
    intro_text: 'Halaman dibuka dengan manfaat yang Anda tawarkan, dilanjutkan dengan bukti dan harga, lalu ditutup dengan ajakan yang jelas.',
    meta_title: 'Jasa Landing Page Profesional | Biru Website Indonesia',
    meta_description: 'Landing page custom untuk bisnis, produk, jasa, dan kampanye dengan desain profesional, domain, hosting, dan dukungan.',
    keyword: 'jasa landing page',
    audience: [['Produk Baru', 'Perkenalkan produk dengan alur yang meyakinkan.'], ['Jasa Profesional', 'Jelaskan layanan dan ajak calon klien berkonsultasi.'], ['Campaign', 'Halaman khusus untuk promosi dan musim tertentu.'], ['Lead Generation', 'Kumpulkan kontak calon pelanggan melalui form.'], ['Personal Brand', 'Bangun reputasi pribadi atau profesional.'], ['Event & Program', 'Sampaikan jadwal, manfaat, dan pendaftaran.']],
    feature: [['Fokus pada satu CTA', 'Struktur halaman mengarah ke satu tindakan utama.'], ['Form ke WhatsApp/email', 'Pesan masuk langsung ke tim Anda.'], ['Cepat dimuat', 'Aset ringan agar pengunjung tidak menunggu.'], ['Siap diukur', 'Dapat dipasangi analytics sesuai kebutuhan.']],
    packages: [
      pk('LP Essential', 'Rp 500.000', 'Landing page sederhana yang siap dipakai untuk bisnis.', ['1 halaman website', 'Domain .com', 'Hosting 3 GB', '1 email perusahaan', 'Copywriting konten gratis', 'Integrasi WhatsApp', 'Form kontak', 'Desain responsif', 'SEO dasar', 'SSL', 'Optimasi kecepatan website', 'Revisi unlimited', 'Pengerjaan 2 hari', 'Perpanjangan Rp 500.000/tahun'], false),
      pk('LP Business', 'Rp 1.000.000', 'Landing page lebih lengkap dan siap memantau performa.', ['Semua fitur LP Essential', '3 email perusahaan', 'Google Analytics 4', 'Google Tag Manager', 'WhatsApp lead tracking', 'Form submission tracking', 'Google Search Console', 'Section lebih lengkap', 'Integrasi media sosial', 'Struktur CTA berorientasi konversi', 'Dukungan teknis setelah website live', 'Perpanjangan Rp 500.000/tahun'], true),
      pk('LP Signature', 'Rp 1.500.000', 'Landing page lebih custom dengan integrasi luas untuk brand.', ['Semua fitur LP Business', '5 email perusahaan', 'Desain lebih custom/premium', 'Integrasi Meta Pixel', 'Google Ads conversion tracking', 'Conversion tracking lebih lengkap', 'Integrasi tambahan', 'Prioritas pengerjaan dan dukungan', 'Perpanjangan Rp 500.000/tahun'], false)
    ]
  },
  {
    slug: 'toko-online', name: 'Website Toko Online', icon: 'cart',
    summary: 'Toko online dengan keranjang, pembayaran QRIS dan virtual account, cek ongkir, dan dashboard pesanan. Mulai Rp 2.500.000.',
    hero_title: 'Toko online dengan pesanan yang bisa Anda pantau dari satu dashboard.',
    hero_text: 'Pelanggan memilih produk, membayar, dan menghitung ongkir sendiri. Anda tinggal memproses pesanan yang masuk.',
    intro_title: 'Dari katalog sampai pengiriman.',
    intro_text: 'Produk, stok, pembayaran, ongkos kirim, dan status pesanan ada dalam satu sistem, jadi Anda tidak perlu mencatat ulang di tempat lain.',
    meta_title: 'Jasa Website Toko Online | Biru Website Indonesia',
    meta_description: 'Website toko online dengan katalog, checkout, integrasi pembayaran dan ongkos kirim, serta dashboard pengelolaan pesanan.',
    keyword: 'jasa website toko online',
    audience: [['Brand Fashion', 'Katalog dengan varian ukuran dan warna.'], ['Produk Pertanian', 'Pesanan dengan satuan dan wilayah kirim.'], ['Toko Komunitas', 'Merchandise dan produk digital.'], ['Reseller & Distributor', 'Harga bertingkat dan katalog besar.']],
    feature: [['Produk & checkout', 'Kategori, varian, stok, dan alur pembayaran.'], ['Payment gateway', 'Integrasi pembayaran sesuai penyedia pilihan Anda.'], ['Cek ongkir', 'Perhitungan ongkos kirim dengan penyedia ekspedisi.'], ['Notifikasi order', 'Kabar pesanan baru melalui email atau WhatsApp.'], ['Dashboard pesanan', 'Pantau pesanan dan status pengiriman.'], ['Responsive commerce', 'Nyaman untuk belanja lewat ponsel.']],
    step: [['Produk', 'Pelanggan memilih produk dan varian.'], ['Checkout', 'Mengisi alamat dan memilih ekspedisi.'], ['Pembayaran', 'Membayar melalui metode yang tersedia.'], ['Pemrosesan', 'Tim memproses dan mengemas pesanan.'], ['Pengiriman', 'Nomor resi dikirim ke pelanggan.']],
    packages: [
      pk('Commerce Essential', 'Rp 2.500.000', 'Untuk bisnis yang ingin mulai berjualan online dengan sistem transaksi lengkap.', ['Produk unlimited', 'Domain .com, .id, atau .co.id', 'Hosting 3 GB', 'Revisi unlimited', 'Keranjang dan checkout online', 'Payment gateway QRIS dan Virtual Account', 'Cek ongkir otomatis via RajaOngkir', 'Notifikasi order', '10 email perusahaan', 'Dashboard pengelolaan pesanan', 'Responsive, SEO dasar, dan SSL', 'Pengerjaan sekitar 6 hari', 'Perpanjangan Rp 500.000/tahun'], false),
      pk('Commerce Automation', 'Rp 5.000.000', 'Untuk toko online yang ingin mengurangi pekerjaan manual pada order dan pengiriman.', ['Semua fitur Commerce Essential', 'Pembuatan resi otomatis', 'Pickup kurir otomatis', 'Tracking pengiriman', 'Cetak label pengiriman', 'Status pesanan lebih terstruktur', '20 email perusahaan', 'Google Analytics', 'Google Search Console', 'Integrasi Meta Pixel', 'Prioritas dukungan', 'Perpanjangan Rp 500.000/tahun'], true),
      pk('Commerce Signature', 'Rp 7.500.000', 'Untuk bisnis yang butuh toko online sekaligus sistem akun pelanggan lengkap.', ['Semua fitur Commerce Automation', 'Login dan registrasi member', 'Dashboard member', 'Riwayat dan detail pesanan', 'Status pesanan untuk member', 'Profil dan alamat pengiriman tersimpan', 'Manajemen data pelanggan', '30 email perusahaan', 'Desain lebih custom/premium', 'Integrasi tambahan', 'Prioritas pengerjaan dan dukungan', 'Perpanjangan Rp 500.000/tahun'], false)
    ]
  },
  {
    slug: 'website-custom', name: 'Website Custom', icon: 'puzzle',
    summary: 'Untuk kebutuhan yang tidak masuk paket: booking, direktori, kalkulator, atau sambungan ke sistem lain. Harga dihitung setelah konsultasi.',
    hero_title: 'Website dengan fitur yang Anda perlukan.',
    hero_text: 'Pencarian, direktori, booking, kalkulator biaya, atau integrasi API. Kami tanyakan kebutuhannya dulu, baru hitung biayanya.',
    intro_title: 'Tidak terbatas pada daftar fitur paket.',
    intro_text: 'Kami mulai dengan menuliskan masalah yang ingin diselesaikan, lalu menentukan fitur dan tampilannya dari situ.',
    meta_title: 'Jasa Website Custom | Biru Website Indonesia',
    meta_description: 'Website dengan struktur, fungsi, alur, dan integrasi khusus yang dirancang sesuai kebutuhan bisnis dan pengalaman pengguna.',
    keyword: 'jasa website custom',
    audience: [['Direktori & Listing', 'Daftar bisnis, properti, atau kendaraan.'], ['Booking & Reservasi', 'Jadwal dan pemesanan layanan.']],
    feature: [['Pencarian & filter', 'Temukan data dengan cepat.'], ['Direktori & listing', 'Kelola daftar dengan kategori.'], ['Form dinamis', 'Form bercabang sesuai jawaban.'], ['Booking & reservasi', 'Pilih jadwal dan konfirmasi otomatis.'], ['Kalkulator & simulasi', 'Hitung estimasi biaya atau cicilan.'], ['Integrasi API', 'Hubungkan dengan sistem lain.']],
    step: [['Konsultasi', 'Menggali tujuan dan masalah yang ingin diselesaikan.'], ['Requirement', 'Menyusun daftar kebutuhan dan batasan.'], ['UI / UX', 'Merancang alur dan tampilan.'], ['Development', 'Membangun fitur secara bertahap.'], ['Testing', 'Menguji sebelum peluncuran.']],
    packages: []
  },
  {
    slug: 'portal-berita', name: 'Website Berita', icon: 'news',
    summary: 'Website berita dengan dashboard redaksi, kategori, banyak penulis, dan pengaturan SEO. Mulai Rp 1.000.000.',
    hero_title: 'Website berita yang mudah diisi tim redaksi.',
    hero_text: 'Tulis, atur kategori, jadwalkan terbit, dan bagikan ke media sosial dari satu dashboard.',
    intro_title: 'Dibuat untuk yang terbit rutin.',
    intro_text: 'Artikel tidak dibatasi jumlahnya, penulis bisa lebih dari satu, dan setiap tulisan punya judul serta deskripsi untuk mesin pencari.',
    meta_title: 'Jasa Website Portal Berita | Biru Website Indonesia',
    meta_description: 'Portal berita dengan dashboard redaksi, artikel tanpa batas, multi-author, kategori, SEO, dan dukungan teknis.',
    keyword: 'jasa website portal berita',
    audience: [['Media Lokal', 'Berita daerah dengan rubrik tetap.'], ['Organisasi', 'Siaran pers dan kabar kegiatan.']],
    feature: [['Dashboard admin', 'Tulis, atur, dan jadwalkan artikel.'], ['Berita unlimited', 'Tidak dibatasi jumlah artikel.'], ['Kategori & tag', 'Susun konten agar mudah dijelajahi.'], ['Multi author', 'Beberapa penulis dengan peran berbeda.'], ['Pencarian & related', 'Temukan dan rekomendasikan artikel.'], ['SEO & social preview', 'Metadata siap dibagikan.']],
    packages: [
      pk('News Essential', 'Rp 1.000.000', 'Fondasi publikasi portal berita yang profesional dan mudah dikelola.', ['Artikel unlimited', 'Kategori berita', 'Dashboard admin', 'Halaman detail berita', 'Pencarian dan berita terkait', 'Share ke media sosial', 'Domain .com', 'Hosting 3 GB', '5 email perusahaan', 'Responsive, SEO dasar, dan SSL', 'Revisi unlimited', 'Perpanjangan Rp 500.000/tahun'], false),
      pk('News Business', 'Rp 2.000.000', 'Untuk media dengan beberapa penulis dan fitur publikasi lebih lengkap.', ['Semua fitur News Essential', 'Multi author', 'Peran Admin, Editor, dan Writer', 'Berita breaking, trending, dan featured', 'Tag dan jadwal publikasi', 'Draft artikel dan halaman penulis', '15 email perusahaan', 'Google Analytics dan Search Console', 'Slot banner iklan', 'Optimasi struktur SEO berita', 'Perpanjangan Rp 500.000/tahun'], true),
      pk('News Signature', 'Rp 3.000.000', 'Untuk perusahaan media yang butuh alur redaksi penuh dan monetisasi.', ['Semua fitur News Business', 'Workflow redaksi (Draft, Review, Approval, Publish)', 'Manajemen tim redaksi', 'Peran Reporter, Editor, dan Administrator', 'Manajemen banner iklan', 'Statistik konten dan newsletter', '30 email perusahaan', 'Desain lebih custom/premium', 'Integrasi tambahan', 'Prioritas pengerjaan dan dukungan', 'Perpanjangan Rp 500.000/tahun'], false)
    ]
  },
  {
    slug: 'web-application', name: 'Web Application', icon: 'dashboard',
    summary: 'Aplikasi berbasis browser untuk operasional: dashboard, database, login, persetujuan, dan laporan. Harga dihitung per proyek.',
    hero_title: 'Sistem berbasis web untuk pekerjaan yang sekarang masih manual.',
    hero_text: 'Input data, persetujuan berjenjang, sampai laporan, dikerjakan sesuai cara tim Anda bekerja.',
    intro_title: 'Dibuat mengikuti alur kerja tim Anda.',
    intro_text: 'Kami mulai dari proses yang berjalan sekarang, lalu menentukan modul mana yang perlu dibuat lebih dulu.',
    meta_title: 'Jasa Web Application & Dashboard | Biru Website Indonesia',
    meta_description: 'Web application custom untuk dashboard, database, multi-user, workflow, approval, laporan, dan integrasi.',
    keyword: 'jasa pembuatan web application',
    audience: [['Dashboard Operasional', 'Pantau angka penting dalam satu layar.'], ['Sistem Absensi', 'Catat kehadiran dan rekap otomatis.'], ['CRM & Sales', 'Kelola prospek dan penjualan.'], ['Sistem Approval', 'Alur persetujuan berjenjang.'], ['Keuangan Internal', 'Catat pemasukan dan pengeluaran.'], ['Portal Member', 'Area khusus anggota atau pelanggan.']],
    feature: [['Authentication', 'Login aman dan pemulihan akses.'], ['User management', 'Peran dan hak akses per pengguna.'], ['Data management', 'Input, ubah, dan ekspor data.'], ['Workflow', 'Alur kerja dengan status.'], ['Reporting', 'Laporan dan grafik.'], ['Notification', 'Pemberitahuan email atau WhatsApp.'], ['Integration', 'Sambung ke sistem lain melalui API.'], ['Activity & audit', 'Jejak perubahan data.']],
    step: [['Input', 'Pengguna memasukkan data.'], ['Proses', 'Sistem memvalidasi dan menjalankan alur.'], ['Approval', 'Atasan meninjau dan menyetujui.'], ['Laporan', 'Data tersaji sebagai laporan.']],
    packages: []
  },
  {
    slug: 'mobile-app', name: 'Mobile App', icon: 'phone',
    summary: 'Aplikasi Android dan iOS yang tersambung ke server dan dashboard admin. Harga dihitung per proyek.',
    hero_title: 'Aplikasi di HP pelanggan atau tim Anda.',
    hero_text: 'Login, notifikasi, transaksi, atau fitur lain sesuai kebutuhan, tersambung ke server dan dashboard admin.',
    intro_title: 'Fiturnya dibatasi pada yang benar-benar dipakai.',
    intro_text: 'Kami menyusun daftar fitur bersama Anda, mulai dari yang paling penting, lalu menambah sisanya bertahap.',
    meta_title: 'Jasa Mobile App Custom | Biru Website Indonesia',
    meta_description: 'Mobile app custom untuk bisnis dengan login, dashboard, transaksi, notifikasi, backend, dan API.',
    keyword: 'jasa pembuatan aplikasi mobile',
    audience: [['Aplikasi Member', 'Akun, kartu, dan riwayat.'], ['Aplikasi Booking', 'Pemesanan layanan dari ponsel.'], ['Aplikasi E-Commerce', 'Belanja langsung dari aplikasi.'], ['Aplikasi Pendidikan', 'Materi dan progres belajar.'], ['Aplikasi Operasional', 'Alat kerja lapangan.'], ['Aplikasi Loyalty', 'Poin dan promo.'], ['Layanan Pelanggan', 'Tiket dan chat.'], ['Aplikasi Custom', 'Sesuai kebutuhan Anda.']],
    feature: [['Authentication', 'Login dan keamanan akun.'], ['Profile', 'Data pengguna.'], ['Notification', 'Push notification.'], ['Transaction', 'Pembayaran dan riwayat.'], ['Content', 'Artikel dan katalog.'], ['Communication', 'Pesan dan tiket.'], ['Location', 'Peta dan lokasi.'], ['Camera & file', 'Unggah foto dan dokumen.']],
    step: [['Aplikasi', 'Pengguna memakai aplikasi di ponsel.'], ['API', 'Aplikasi berkomunikasi dengan server.'], ['Database', 'Data tersimpan aman.'], ['Dashboard', 'Tim mengelola data melalui admin.']],
    packages: []
  },
  {
    slug: 'managed-hosting-server', name: 'Managed Hosting & Server', icon: 'server',
    summary: 'Server dan hosting yang kami siapkan dan rawat: keamanan dasar, backup, SSL, email, dan pemantauan.',
    hero_title: 'Hosting dan server yang kami rawat.',
    hero_text: 'Konfigurasi, keamanan, backup terjadwal, dan pemantauan, jadi Anda tidak perlu mengurus server sendiri.',
    intro_title: 'Yang perlu dijaga setelah website online.',
    intro_text: 'Kecepatan, keamanan, backup, dan masa aktif SSL perlu dicek rutin. Kami yang mengerjakannya.',
    meta_title: 'Managed Hosting & Server | Biru Website Indonesia',
    meta_description: 'Hosting dan server terkelola dengan konfigurasi, keamanan, backup, monitoring, migrasi, SSL, DNS, dan email.',
    keyword: 'managed hosting server',
    audience: [['Managed Hosting', 'Untuk website yang butuh hosting siap pakai.'], ['Managed Server', 'Untuk aplikasi dengan konfigurasi khusus.']],
    feature: [['Server configuration', 'Penyiapan web server dan runtime.'], ['Domain & DNS', 'Pengaturan domain dan rekaman DNS.'], ['SSL', 'Sertifikat HTTPS.'], ['Email hosting', 'Email dengan domain bisnis.'], ['Database', 'Penyiapan dan optimasi.'], ['Security', 'Pengerasan dasar dan pembaruan.'], ['Backup', 'Cadangan terjadwal.'], ['Monitoring', 'Pemantauan ketersediaan.']],
    packages: []
  }
];


// Proyek nyata (sudah tayang). Urutan = urutan tampil. published 0 = disembunyikan.
const realProjects = [
  { title: 'HM VIP Transindo', category: 'Company Profile', industry: 'Rental mobil Yogyakarta', tone: 'blue', url: 'https://hmviptransindo.co.id', image: '/img/portfolio/real/hm-vip-transindo.webp', description: 'Situs rental mobil dengan driver di Yogyakarta: daftar armada dan harga, paket wisata, wedding car, ulasan Google, dan tombol booking lewat WhatsApp.' },
  { title: 'AKA Transport', category: 'Website Custom', industry: 'Rental mobil dan paket wisata', tone: 'sky', url: 'https://www.rentalmobiljogjakarta.com', image: '/img/portfolio/real/aka-transport.webp', description: 'Situs rental mobil Yogyakarta dengan cek ketersediaan unit berdasarkan tanggal, booking online, cek pesanan, katalog armada, paket wisata, dan FAQ.' },
  { title: 'Korda Istimewa', category: 'Website Custom', industry: 'Komunitas rental mobil', tone: 'sand', url: 'https://www.kordaistimewa.com', image: '/img/portfolio/real/korda-istimewa.webp', description: 'Situs komunitas rental mobil DIY: pencarian garasi anggota terdekat, event, berita, cek data anggota, login anggota, dan katalog belanja KordaMarket.' },
  { title: 'Nala Cipta', category: 'Company Profile', industry: 'Konsultan perencanaan daerah', tone: 'blue', url: 'https://nalacipta.id', image: '/img/portfolio/real/nala-cipta.webp', description: 'Company profile konsultan untuk pemerintah daerah: layanan hukum, ekonomi, lingkungan, dan teknik, blog kegiatan pendampingan, galeri, serta pintu masuk ke aplikasi Harmony.' },
  { title: 'GPS Tracker Jogja', category: 'Landing Page', industry: 'Penjualan dan pemasangan GPS', tone: 'sky', url: 'https://www.gpsmurahjogja.my.id', image: '/img/portfolio/real/gps-murah-jogja.webp', description: 'Landing page penjualan dan pemasangan GPS tracker mobil dan motor di Yogyakarta: tiga pilihan produk dengan harga, cara pasang, tanya jawab, dan tombol konsultasi WhatsApp.' },
  { title: 'Biru Website Indonesia', category: 'Company Profile', industry: 'Jasa pembuatan website', tone: 'sand', url: 'https://biruwebsite.my.id', image: '/img/portfolio/real/biru-website.webp', description: 'Situs ini sendiri: company profile dengan dashboard admin, formulir kontak, dan pengaturan SEO yang kami kelola sendiri.' }
];

const portfolio = [
  ["Chaubok Nousa", "Landing Page", "Makanan", "blue", "", "/uploads/portfolio/4d8cda67-4c3e-4924-b932-5fe7e8a0bb74.webp"],
  ["Agro Global Nusantara", "Landing Page", "Export", "sky", "", "/uploads/portfolio/0db029af-878b-4423-90ec-90f21c4a354a.webp"],
  ["Arini Bali Pool", "Landing Page", "Service pool", "sand", "", "/uploads/portfolio/5a760ce9-7388-421e-a6c0-2f3b312b2c81.webp"],
  ["Arta Putra Nugraha", "Landing Page", "Furniture", "blue", "", "/uploads/portfolio/50b3aed9-a247-44ef-9985-f14c4176cea0.webp"],
  ["AyoKembali", "Landing Page", "Wisata", "sky", "", "/uploads/portfolio/e1e46a58-20cd-4f61-97ac-730616e1a118.webp"],
  ["Bos Laundry", "Landing Page", "Laundry", "sand", "", "/uploads/portfolio/d032df96-318b-45c6-be00-80ea509e47ae.webp"],
  ["Chaubok Kpk", "Landing Page", "Kuliner", "blue", "", "/uploads/portfolio/a767751f-c833-4b5c-bf3a-43d488ea1aad.webp"],
  ["Choeru Essential", "Landing Page", "Minyak kemiri", "sky", "", "/uploads/portfolio/f4d25af2-b313-4980-b988-4015e6329b10.webp"],
  ["LSP Cipta Sarana Education", "Landing Page", "Edukasi", "sand", "", "/uploads/portfolio/8cda73ac-2830-4b9b-aac4-69d59ae9bd8d.webp"],
  ["Cuanki Ajah", "Landing Page", "Kuliner", "blue", "", "/uploads/portfolio/2c2027c2-52d4-452c-a4f1-35d7396a7f3b.webp"],
  ["Duta Panghegar Interior", "Landing Page", "Interior", "sky", "", "/uploads/portfolio/9860e32e-1858-4248-a407-d0fda7c03faf.webp"],
  ["Pengacara Dan Konsultan", "Landing Page", "Advokat", "sand", "", "/uploads/portfolio/2e4d4068-b364-4657-98f2-cffb6b07a1a0.webp"],
  ["Gavin Global", "Landing Page", "Ekspor Pertanian", "blue", "", "/uploads/portfolio/70a259db-71a8-42c0-8085-bc99bfd26fae.webp"],
  ["Griya Jagad Asyif", "Landing Page", "Kesehatan", "sky", "", "/uploads/portfolio/11b1732c-c1e3-48cc-9033-527002a28687.webp"],
  ["Indosat HiFi Fiber", "Landing Page", "Internet", "sand", "", "/uploads/portfolio/c342a1c0-e300-499b-bf3c-ce46e4e13af1.webp"],
  ["Indosat Hifi", "Landing Page", "Internet", "blue", "", "/uploads/portfolio/6115afc4-bf0e-4c16-bc5b-3271273f8611.webp"],
  ["KB Samsat Bojonegoro", "Landing Page", "Layanan pajak kendaraan", "sky", "", "/uploads/portfolio/dcaec9e0-d7d5-44d9-af39-1445575e8573.webp"],
  ["Kementerian Haji dan Umrah", "Landing Page", "Travel Haji dan Umrah", "sand", "", "/uploads/portfolio/e5bf41f3-dbf9-4087-8399-bea5e981bce7.webp"],
  ["Klinik Materna", "Landing Page", "Kesehatan", "blue", "", "/uploads/portfolio/f86b2b19-e5cb-4f98-8e30-273dbdaa7aa8.webp"],
  ["ASCO Lepas", "Landing Page", "Otomotif", "sky", "", "/uploads/portfolio/27e20881-6940-4f87-a289-92845bfa551f.webp"],
  ["Livaya Impact", "Landing Page", "Lembaga pelatihan", "sand", "", "/uploads/portfolio/70e74f21-84d1-4761-a725-baa49608c1df.webp"],
  ["LSP Sinar Mandiri Education", "Landing Page", "Manajemen", "blue", "", "/uploads/portfolio/6f9dc1f9-e63b-48ab-90f8-b5f7b67a9a63.webp"],
  ["Marhumi Abadi", "Landing Page", "Travel", "sky", "", "/uploads/portfolio/2c22028d-331a-4166-8671-21e3bbbb78bf.webp"],
  ["PT Naya Global Group", "Landing Page", "Konstruksi", "sand", "", "/uploads/portfolio/f9a4b746-eb6d-49e1-ad74-47071dece0d5.webp"],
  ["PT Pacific General Services", "Landing Page", "Rental kendaraan tambang", "blue", "", "/uploads/portfolio/b6ac1455-38b6-4119-adef-a80380decdf2.webp"],
  ["PT Asuransi Jiwa Manulife", "Landing Page", "Asuransi", "sky", "", "/uploads/portfolio/f5f358c8-34fa-41ef-8b22-da9643d2cedb.webp"],
  ["Pradnya Denbukit Edukasi", "Landing Page", "Penerbitan", "sand", "", "/uploads/portfolio/5a24199a-fceb-4ad1-9f99-f0d47134f902.webp"],
  ["Purple Spa", "Landing Page", "Kesehatan", "blue", "", "/uploads/portfolio/66b927a9-5029-463e-a047-152b43a6c058.webp"],
  ["PT Rekacipta Konstruksi", "Landing Page", "Konstruksi", "sky", "", "/uploads/portfolio/2cf08aa4-7592-4bab-a11e-8307e475d612.webp"],
  ["PT Thuba Medika Kencana", "Landing Page", "Alat kesehatan", "sand", "", "/uploads/portfolio/0494faa3-cd8f-437d-9da6-acff1963d29a.webp"],
  ["Rental & Private Transport", "Landing Page", "Rental", "blue", "", "/uploads/portfolio/8bf1b55a-bb57-4f21-8f78-d7a1b75d07ea.webp"],
  ["SPPG", "Landing Page", "Makanan", "sky", "", "/uploads/portfolio/ded090b3-a3f9-49e8-9608-9332655321c0.webp"],
  ["Sukma Pyrous", "Landing Page", "Motivator", "sand", "", "/uploads/portfolio/23c2a4d1-a05a-43a3-8c66-ab67b0288731.webp"],
  ["Titik Dingin Solusi", "Landing Page", "Service", "blue", "", "/uploads/portfolio/efc512a3-a06a-41bb-9e2a-81543741f1f0.webp"],
  ["Wanstore", "Landing Page", "Top up game", "sky", "", "/uploads/portfolio/3e6fd0df-8f0e-423d-a0ee-98a7a39f39ed.webp"],
  ["Yasanta", "Landing Page", "Konsultasi Bisnis", "sand", "", "/uploads/portfolio/de578aa3-59a4-4907-91fe-26106bcc6e8e.webp"],
  ["Toyota Cibubur", "Landing Page", "Otomotif", "blue", "", "/uploads/portfolio/fd410dbd-4b82-40b5-9395-6089c7440b5b.webp"],
  ["Yayasan Abdurrahman Alfatih", "Company Profile", "Yayasan", "sky", "", "/uploads/portfolio/eca9e20c-a786-41bd-a8ce-9a4572ae39ce.webp"],
  ["PT Akasta Cargo", "Company Profile", "Cargo", "sand", "", "/uploads/portfolio/9387ee07-b676-41ae-920b-a9b16406d1fd.webp"],
  ["PT Akbars Shipbuilding", "Company Profile", "Engineering", "blue", "", "/uploads/portfolio/10e00729-2d40-4ab4-b8a5-434673d4e5f3.webp"],
  ["Being SmartEdu", "Company Profile", "Edukasi", "sky", "", "/uploads/portfolio/06e9455c-64dd-4049-ac36-f47230b8a5f1.webp"],
  ["BANA & Co.", "Company Profile", "Advokat", "sand", "", "/uploads/portfolio/28dfb78f-31bb-4a98-ba8f-60617cfff043.webp"],
  ["BYD", "Company Profile", "Otomotif", "blue", "", "/uploads/portfolio/ff2fdf1f-a41f-49bb-b933-65ab602ec7b3.webp"],
  ["Create Media", "Company Profile", "Out-of-Home advertising", "sky", "", "/uploads/portfolio/7a11ea75-df08-4af0-8e50-1a2b7cbb5a72.webp"],
  ["Geely", "Company Profile", "Otomotif", "sand", "", "/uploads/portfolio/93c8a9a5-441c-4065-a9bb-ffcc92a4c567.webp"],
  ["Damitech Mekanika Indonesia", "Company Profile", "Mekanikal", "blue", "", "/uploads/portfolio/a0cc86bb-6024-42ae-a451-4b7a8903276b.webp"],
  ["KiranaEdu", "Company Profile", "Publikasi", "sky", "", "/uploads/portfolio/bd66854e-0f9a-4516-a6ba-1925cf44d9d0.webp"],
  ["Kouta Lombok Transfers", "Company Profile", "Travel internasional", "sand", "", "/uploads/portfolio/fa2f4a25-cb1c-46df-ad7d-6cf30778beec.webp"],
  ["Lombok Tours Home", "Company Profile", "Wisata", "blue", "", "/uploads/portfolio/fe39c313-51f8-4f6d-bd93-7872fc14daf7.webp"],
  ["Luthfi Logam", "Company Profile", "Kerajinan tembaga dan kuningan", "sky", "", "/uploads/portfolio/334b5136-06a2-411b-8359-1988ecb39d0b.webp"],
  ["CV. Mitra Setia Kita", "Company Profile", "Penerbitan buku", "sand", "", "/uploads/portfolio/1f2d8291-036c-4ace-8345-2c679fb63931.webp"],
  ["Visit Raja Ampat", "Company Profile", "Wisata", "blue", "", "/uploads/portfolio/df5c3c87-fe20-45c9-9c72-d1c713340207.webp"],
  ["Visit Jepang", "Company Profile", "Travel", "sky", "", "/uploads/portfolio/d7b8c55d-c9c7-4b97-9adb-65c8ecb250bd.webp"],
  ["Young Speaker Club", "Company Profile", "Komunitas public speaking", "sand", "", "/uploads/portfolio/92419315-1f5a-45b9-92cc-af98f045ea5e.webp"],
  ["Dominique Luxury", "Toko Online", "Fashion", "blue", "", "/uploads/portfolio/737a5b5a-a218-4555-a3a5-76db7bc8c070.webp"],
  ["ANSA Skinhealth", "Toko Online", "Kosmetik", "sky", "", "/uploads/portfolio/ad257851-4742-4177-b833-96738d86b22c.webp"],
  ["Gudang Bmb", "Toko Online", "Fashion", "sand", "", "/uploads/portfolio/ef9ebb71-5ea1-4d68-9f80-bdf73f3f0206.webp"],
  ["Jakarta Football Admirer", "Toko Online", "Fashion", "blue", "", "/uploads/portfolio/353e8ba5-a403-445e-abfd-da82a711aa0d.webp"],
  ["Madam Donna", "Toko Online", "Spiritual", "sky", "", "/uploads/portfolio/facf296c-5d6e-4489-b381-e93cf3df7a67.webp"],
  ["The Overheard Post", "Toko Online", "Fashion", "sand", "", "/uploads/portfolio/2a04f9d8-c3ad-48c1-a17b-f55bb4a8bfba.webp"],
  ["Ichalans Berkah Utama", "Toko Online", "Pertanian", "blue", "", "/uploads/portfolio/dd1af265-527a-4b52-9ef7-c51275bfbd4b.webp"],
  ["Elsvin Shop", "Toko Online", "Fashion", "sky", "", "/uploads/portfolio/7db83586-d118-4849-8d7e-2cb45e16be4e.webp"]
];

const faqs = [
  ['Apa yang perlu saya siapkan?', 'Logo, foto produk atau tempat usaha, daftar layanan atau produk, dan kontak. Kalau belum lengkap tidak apa-apa; kami bantu menyusun kerangkanya saat konsultasi.'],
  ['Berapa lama pengerjaannya?', 'Landing page sekitar 2 hari, company profile dan toko online sekitar 6 hari, dihitung sejak materi lengkap. Untuk website custom dan aplikasi, perkiraannya kami berikan setelah kebutuhannya jelas.'],
  ['Boleh pakai domain sendiri?', 'Boleh. Kalau belum punya, kami daftarkan atas nama Anda.'],
  ['Berapa biaya perpanjangan?', 'Paket standar diperpanjang Rp 500.000 per tahun. Rinciannya kami jelaskan sebelum Anda memesan.'],
  ['Bisa ubah isi website sendiri?', 'Bisa untuk website yang punya dashboard, misalnya toko online dan website berita. Untuk jenis lain, tanyakan saat konsultasi.'],
  ['Ada bantuan setelah website tayang?', 'Ada, cakupannya tergantung paket. Revisi dan pembaruan isi setelah tayang tidak termasuk, tetapi bisa dikerjakan dengan biaya terpisah.']
];

const articles = [
  {
    slug: 'memilih-jenis-website', category: 'Panduan Website', label: 'Jenis Website',
    title: 'Memilih Jenis Website Sesuai Kebutuhan Bisnis',
    excerpt: 'Company profile, landing page, toko online, atau website custom? Cara memilihnya berdasarkan apa yang Anda jual dan apa yang Anda ingin pengunjung lakukan.',
    meta_description: 'Panduan memilih jenis website yang sesuai kebutuhan bisnis: company profile, landing page, toko online, portal berita, hingga custom.',
    body_html: `<p>Sebelum memilih jenis website, jawab dulu satu pertanyaan: setelah membuka website Anda, apa yang Anda ingin pengunjung lakukan? Menelepon, memesan, atau sekadar yakin bahwa usaha Anda nyata.</p>
<h2>Ingin dipercaya: company profile</h2>
<p>Cocok untuk jasa, kontraktor, konsultan, atau perusahaan yang calon kliennya biasa mengecek dulu sebelum menghubungi. Isinya profil, layanan, proyek yang sudah dikerjakan, dan kontak. Di kami, paket ini mulai Rp 1.500.000.</p>
<h2>Ingin satu hal terjadi: landing page</h2>
<p>Satu halaman untuk satu penawaran, misalnya jasa pasang GPS atau paket wisata. Pengunjung membaca, lalu menekan tombol WhatsApp atau mengisi formulir. Mulai Rp 500.000.</p>
<h2>Berjualan produk: toko online</h2>
<p>Pelanggan perlu memilih produk, membayar, dan menghitung ongkir sendiri, sementara Anda perlu dashboard untuk melihat pesanan. Mulai Rp 2.500.000.</p>
<h2>Alurnya khusus: website custom</h2>
<p>Booking, direktori, atau cek ketersediaan unit seperti pada situs rental mobil. Kebutuhannya dibahas dulu, lalu biayanya dihitung.</p>
<h2>Masih ragu?</h2>
<p>Mulai dari yang paling kecil. Landing page bisa dikembangkan menjadi company profile ketika usaha Anda siap.</p>`
  },
  {
    slug: 'persiapan-membuat-website', category: 'Persiapan Website', label: 'Materi Website',
    title: 'Materi yang Perlu Disiapkan Sebelum Membuat Website',
    excerpt: 'Materi yang sering terlambat dikirim dan membuat website molor: logo, naskah, foto, dan kontak.',
    meta_description: 'Daftar materi yang perlu disiapkan sebelum membuat website agar proses pengerjaan lebih cepat dan hasil lebih sesuai.',
    body_html: `<p>Website jarang molor karena urusan teknis. Penyebab paling sering adalah materi yang belum siap. Ini daftar yang bisa Anda kumpulkan sebelum konsultasi.</p>
<h2>Logo</h2>
<p>File PNG berlatar transparan atau file vektor. Kalau belum punya logo, bilang saja; nama usaha dengan huruf yang rapi sudah cukup untuk memulai.</p>
<h2>Naskah</h2>
<p>Profil singkat, daftar layanan atau produk beserta harga, dan pertanyaan yang sering diajukan pelanggan. Untuk paket company profile dan landing page, kami bantu menulis naskahnya, tetapi Anda tetap perlu memberi fakta: sejak kapan berdiri, melayani siapa, dan apa yang membedakan Anda.</p>
<h2>Foto</h2>
<p>Foto produk, tempat usaha, atau tim yang Anda ambil sendiri lebih meyakinkan daripada foto stok. Kamera HP sekarang sudah cukup. Pastikan Anda berhak memakainya.</p>
<h2>Kontak</h2>
<p>Nomor WhatsApp, email, alamat, dan jam buka. Kalau ada lokasi di Google Maps, kirim tautannya.</p>
<h2>Contoh website yang Anda suka</h2>
<p>Dua atau tiga saja, beserta alasannya. Ini membantu kami menangkap selera Anda lebih cepat daripada penjelasan panjang.</p>`
  },
  {
    slug: 'merawat-informasi-website', category: 'Setelah Online', label: 'Informasi Website',
    title: 'Merawat Informasi Website Setelah Peluncuran',
    excerpt: 'Yang perlu dicek setelah website tayang: kontak, harga, keamanan, backup, dan masa aktif domain.',
    meta_description: 'Panduan merawat informasi, keamanan, dan cadangan website setelah peluncuran agar tetap relevan dan aman.',
    body_html: `<p>Website yang sudah tayang tetap perlu dilihat sesekali. Nomor yang tidak aktif atau harga lama lebih merugikan daripada tidak punya website.</p>
<h2>Cek informasi tiap tiga bulan</h2>
<p>Buka website Anda seperti pelanggan: coba tombol WhatsApp, lalu periksa alamat, jam buka, dan harga. Perbaiki yang sudah berubah.</p>
<h2>Kata sandi dan akses</h2>
<p>Pakai kata sandi yang panjang dan berbeda untuk setiap layanan. Hapus akses orang yang sudah tidak bekerja sama dengan Anda.</p>
<h2>Backup</h2>
<p>Pastikan ada cadangan data secara berkala, dan tanyakan kapan terakhir cadangan itu diuji pemulihannya.</p>
<h2>Masa aktif domain dan hosting</h2>
<p>Catat tanggal jatuh temponya. Website yang mati karena domain kedaluwarsa adalah masalah yang paling mudah dihindari. Di paket standar kami, perpanjangan Rp 500.000 per tahun.</p>
<h2>Lihat apa yang dicari pengunjung</h2>
<p>Kalau memakai Google Analytics, lihat halaman yang paling sering dibuka dan pertanyaan yang masuk lewat WhatsApp, lalu perbaiki isinya berdasarkan itu.</p>`
  }
];

module.exports = { settings, pages, services, std, portfolio, realProjects, faqs, articles };
