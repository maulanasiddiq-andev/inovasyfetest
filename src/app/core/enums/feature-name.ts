export enum FeatureName {
  // Transaksi
  Penjualan = 'Transaksi_Penjualan',
  PembayaranPenjualan = 'Transaksi_Pembayaran Penjualan',
  ReturPenjualan = 'Transaksi_Retur Penjualan',
  PembayaranReturPenjualan = 'Transaksi_Pembayaran Retur Penjualan',
  Pembelian = 'Transaksi_Pembelian',
  PembayaranPembelian = 'Transaksi_Pembayaran Pembelian',
  ReturPembelian = 'Transaksi_Retur Pembelian',
  PembayaranReturPembelian = 'Transaksi_Pembayaran Retur Pembelian',

  // Konsinyasi
  Konsinyasi = 'Konsinyasi_Konsinyasi',
  Refil = 'Konsinyasi_Refil',
  Retur = 'Konsinyasi_Retur',
  Kunjungan = 'Konsinyasi_Kunjungan',

  // Persediaan
  StokOpname = 'Persediaan_Stok Opname',
  StokTransfer = 'Persediaan_Stok Transfer',
  KartuStok = 'Persediaan_Kartu Stok',

  // Dashboard
  DashboardPenjualan = 'Dashboard_Dashboard Penjualan',
  DashboardPembelian = 'Dashboard_Dashboard Pembelian',

  // Laporan
  LaporanLabaPenjualan = 'Laporan_Laporan Laba Penjualan',
  LaporanLabaPenjualanProduk = 'Laporan_Laporan Laba Penjualan Produk',
  LaporanPenjualanProduk = 'Laporan_Laporan Penjualan Produk',
  LaporanPenjualanSales = 'Laporan_Laporan Penjualan Sales',
  LaporanPenjualanPelanggan = 'Laporan_Laporan Penjualan Pelanggan',
  LaporanPenjualanWilayah = 'Laporan_Laporan Penjualan Wilayah',
  LaporanPembelianProduk = 'Laporan_Laporan Pembelian Produk',
  LaporanPembelianSupplier = 'Laporan_Laporan Pembelian Supplier',
  LaporanHutangPembelian = 'Laporan_Laporan Hutang Pembelian',
  LaporanPembayaranHutang = 'Laporan_Laporan Pembayaran Hutang',
  LaporanPiutangPenjualan = 'Laporan_Laporan Piutang Penjualan',
  LaporanPembayaranPiutang = 'Laporan_Laporan Pembayaran Piutang',
  LaporanPersediaanProduk = 'Laporan_Laporan Persediaan Produk',
  LaporanPersediaanKonsinyasiProduk = 'Laporan_Laporan Persediaan Konsinyasi Produk',
  LaporanKonsinyasi = 'Laporan_Laporan Konsinyasi',
  LaporanKunjunganKonsinyasi = 'Laporan_Laporan Kunjungan Konsinyasi',
  LaporanHarian = 'Laporan_Laporan Harian',
  BukuBesar = 'Laporan_Buku Besar',

  // Keuangan
  Pemasukan = 'Keuangan_Pemasukan',
  Pengeluaran = 'Keuangan_Pengeluaran',
  JurnalAkun = 'Keuangan_Jurnal Akun',

  // Masterdata
  DataPelanggan = 'Masterdata_Data Pelanggan',
  GrupPelanggan = 'Masterdata_Grup Pelanggan',
  TipePelanggan = 'Masterdata_Tipe Pelanggan',
  TagPelanggan = 'Masterdata_Tag Pelanggan',
  Produk = 'Masterdata_Produk',
  Jenis = 'Masterdata_Jenis',
  Satuan = 'Masterdata_Satuan',
  Merek = 'Masterdata_Merek',
  Gudang = 'Masterdata_Gudang',
  Supplier = 'Masterdata_Supplier',
  Karyawan = 'Masterdata_Karyawan',
  Jabatan = 'Masterdata_Jabatan',
  MetodePembayaran = 'Masterdata_Metode Pembayaran',
  SalesChannel = 'Masterdata_Sales Channel',
  Kurir = 'Masterdata_Kurir',
  Wilayah = 'Masterdata_Wilayah',

  // Manajemen harga
  HargaGrosir = 'Manajemen harga_Harga Grosir',

  // Akuntansi
  JenisAkun = 'Akuntansi_Jenis Akun',
  Pajak = 'Akuntansi_Pajak',
  Akun = 'Akuntansi_Akun',
  MappingAkun = 'Akuntansi_Mapping Akun',
  SaldoAwalAkun = 'Akuntansi_Saldo Awal Akun',

  // Identity
  Role = 'Identity_Role',
  User = 'Identity_User',
  Tenant = 'Identity_Tenant',

  // CRM
  Pesan = 'CRM_Pesan',
  AksiOtomatis = 'CRM_Aksi Otomatis',
  FormatPesan = 'CRM_Format Pesan',
  PesanSiaran = 'CRM_Pesan Siaran',

  // Manajemen tugas
  Tugas = 'Manajemen tugas_Tugas',
}