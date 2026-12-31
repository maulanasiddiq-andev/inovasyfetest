import { RoleModulName } from "../enums/role-modul-name";

export const homeMenus = [
  {
    category: "Transaksi",
    color: "#1b5e20",
    checked: false,
    children: [
      {
        title: "Penjualan",
        description: "Tambah, ubah, dan hapus data penjualan",
        link: "pos/transaksi/penjualan",
        roleModulName: RoleModulName.DaftarPenjualan,
        recommended: true
      },
      {
        title: "Pembayaran penjualan",
        description: "Tambah, ubah, dan hapus data pembayaran penjualan",
        link: "pos/transaksi/pembayaran-penjualan",
        roleModulName: RoleModulName.DaftarPembayaranPenjualan,
        recommended: true
      },
      {
        title: "Retur penjualan",
        description: "Tambah, ubah, dan hapus data retur penjualan",
        link: "pos/transaksi/retur-penjualan",
        roleModulName: RoleModulName.DaftarReturPenjualan,
        recommended: false
      },
      {
        title: "Pembayaran retur penjualan",
        description: "Tambah, ubah, dan hapus data pembayaran retur penjualan",
        link: "pos/transaksi/pembayaran-retur-penjualan",
        roleModulName: RoleModulName.DaftarPembayaranReturPenjualan,
        recommended: false
      },
      {
        title: "Pembelian",
        description: "Tambah, ubah, dan hapus data pembelian",
        link: "pos/transaksi/pembelian",
        roleModulName: RoleModulName.DaftarPembelian,
        recommended: true
      },
      {
        title: "Pembayaran pembelian",
        description: "Tambah, ubah, dan hapus data pembayaran pembelian",
        link: "pos/transaksi/pembayaran-pembelian",
        roleModulName: RoleModulName.DaftarPembayaranPembelian,
        recommended: false
      },
      {
        title: "Retur pembelian",
        description: "Tambah, ubah, dan hapus data retur pembelian",
        link: "pos/transaksi/retur-pembelian",
        roleModulName: RoleModulName.DaftarReturPembelian,
        recommended: false
      },
      {
        title: "Pembayaran retur pembelian",
        description: "Tambah, ubah, dan hapus data pembayaran retur pembelian",
        link: "pos/transaksi/pembayaran-retur-pembelian",
        roleModulName: RoleModulName.DaftarPembayaranReturPembelian,
        recommended: false
      },
    ]
  },
  {
    category: "Konsinyasi",
    color: "#1b5e20",
    checked: false,
    children: [
      {
        title: "Konsinyasi",
        description: "Tambah, ubah, dan hapus data konsinyasi",
        link: "pos/konsinyasi/konsinyasi",
        roleModulName: RoleModulName.DaftarKonsinyasi,
        recommended: false
      },
      {
        title: "Refil",
        description: "Tambah, ubah, dan hapus data refil konsinyasi",
        link: "pos/konsinyasi/konsinyasi-refill",
        roleModulName: RoleModulName.DaftarKonsinyasiRefill,
        recommended: false
      },
      {
        title: "Retur",
        description: "Tambah, ubah, dan hapus data retur konsinyasi",
        link: "pos/konsinyasi/konsinyasi-retur",
        roleModulName: RoleModulName.DaftarKonsinyasiRetur,
        recommended: false
      },
      {
        title: "Kunjungan",
        description: "Tambah dan hapus data kunjungan konsinyasi",
        link: "pos/konsinyasi/kunjungan-konsinyasi",
        roleModulName: RoleModulName.DaftarKunjunganKonsinyasi,
        recommended: false
      },
    ]
  },
  {
    category: "Persediaan",
    color: "#1b5e20",
    checked: false,
    children: [
      {
        title: "Stok opname",
        description: "Tambah, ubah, dan hapus data stok opname",
        link: "pos/persediaan/stok-opname",
        roleModulName: RoleModulName.DaftarStokOpname,
        recommended: false
      },
      {
        title: "Stok transfer",
        description: "Tambah, ubah, dan hapus data stok transfer",
        link: "pos/persediaan/stok-transfer",
        roleModulName: RoleModulName.DaftarStokTransfer,
        recommended: false
      },
      {
        title: "Kartu stok",
        description: "Tambah, ubah, dan hapus data kartu stok",
        link: "pos/persediaan/kartu-stok",
        roleModulName: RoleModulName.DaftarKartuStok,
        recommended: false
      },
    ]
  },
  {
    category: "Dashboard",
    color: "#0d47a1",
    checked: false,
    children: [
      {
        title: "Dashboard penjualan",
        description: "Visualisasi data penjualan",
        link: "dashboard/penjualan",
        roleModulName: RoleModulName.DashboardPenjualan,
        recommended: true
      },
      {
        title: "Dashboard pembelian",
        description: "Visualisasi data pembelian",
        link: "dashboard/pembelian",
        roleModulName: RoleModulName.DashboardPembelian,
        recommended: false
      }
    ]
  },
  {
    category: "Laporan",
    color: "#0d47a1",
    checked: false,
    children: [
      {
        title: "Laporan laba penjualan",
        description: "Visualisasi data laba penjualan",
        link: "laporan/laba-penjualan",
        roleModulName: RoleModulName.LaporanLabaPenjualan,
        recommended: true
      },
      {
        title: "Laporan laba penjualan produk",
        description: "Visualisasi data laba penjualan produk",
        link: "laporan/laba-penjualan-produk",
        roleModulName: RoleModulName.LaporanLabaPenjualanProduk,
        recommended: false
      },
      {
        title: "Laporan penjualan produk",
        description: "Visualisasi data penjualan produk",
        link: "laporan/penjualan-produk",
        roleModulName: RoleModulName.LaporanPenjualanProduk,
        recommended: false
      },
      {
        title: "Laporan penjualan sales",
        description: "Visualisasi data penjualan sales",
        link: "laporan/penjualan-sales",
        roleModulName: RoleModulName.LaporanPenjualanSales,
        recommended: false
      },
      {
        title: "Laporan penjualan pelanggan",
        description: "Visualisasi data penjualan pelanggan",
        link: "laporan/penjualan-pelanggan",
        roleModulName: RoleModulName.LaporanPenjualanPelanggan,
        recommended: false
      },
      {
        title: "Laporan penjualan wilayah",
        description: "Visualisasi data penjualan wilayah",
        link: "laporan/penjualan-wilayah",
        roleModulName: RoleModulName.LaporanPenjualanWilayah,
        recommended: false
      },
      {
        title: "Laporan pembelian produk",
        description: "Visualisasi data pembelian produk",
        link: "laporan/pembelian-produk",
        roleModulName: RoleModulName.LaporanPembelianProduk,
        recommended: false
      },
      {
        title: "Laporan pembelian supplier",
        description: "Visualisasi data pembelian supplier",
        link: "laporan/pembelian-supplier",
        roleModulName: RoleModulName.LaporanPembelianSupplier,
        recommended: false
      },
      {
        title: "Laporan hutang pembelian",
        description: "Visualisasi data hutang pembelian",
        link: "laporan/hutang-pembelian",
        roleModulName: RoleModulName.LaporanHutangPembelian,
        recommended: false
      },
      {
        title: "Laporan pembayaran hutang",
        description: "Visualisasi data pembayaran hutang",
        link: "laporan/pembayaran-hutang",
        roleModulName: RoleModulName.LaporanPembayaranHutang,
        recommended: false
      },
      {
        title: "Laporan piutang penjualan",
        description: "Visualisasi data piutang penjualan",
        link: "laporan/piutang-penjualan",
        roleModulName: RoleModulName.LaporanPiutangPenjualan,
        recommended: false
      },
      {
        title: "Laporan pembayaran piutang",
        description: "Visualisasi data pembayaran piutang",
        link: "laporan/pembayaran-piutang",
        roleModulName: RoleModulName.LaporanPembayaranPiutang,
        recommended: false
      },
      {
        title: "Laporan persediaan produk",
        description: "Visualisasi data persediaan produk",
        link: "laporan/persediaan-produk",
        roleModulName: RoleModulName.LaporanPersediaanProduk,
        recommended: false
      },
      {
        title: "Laporan persediaan konsinyasi produk",
        description: "Visualisasi data persediaan konsinyasi produk",
        link: "laporan/persediaan-konsinyasi-produk",
        roleModulName: RoleModulName.LaporanPersediaanProduk,
        recommended: false
      },
      {
        title: "Laporan konsinyasi",
        description: "Visualisasi data konsinyasi",
        link: "laporan/konsinyasi",
        roleModulName: RoleModulName.LaporanKonsinyasi,
        recommended: false
      },
      {
        title: "Laporan kunjungan konsinyasi",
        description: "Visualisasi data kunjungan konsinyasi",
        link: "laporan/kunjungan-konsinyasi",
        roleModulName: RoleModulName.LaporanKunjunganKonsinyasi,
        recommended: false
      },
      {
        title: "Laporan harian",
        description: "Data laporan harian",
        link: "laporan/harian",
        roleModulName: RoleModulName.LaporanHarian,
        recommended: true
      },
      {
        title: "Buku besar",
        description: "Lihat laporan berdasarkan buku besar",
        link: "laporan/buku-besar",
        roleModulName: RoleModulName.LaporanBukuBesar,
        recommended: true
      }
    ]
  },
  {
    category: "Keuangan",
    color: "#b71c1c",
    checked: false,
    children: [
      {
        title: "Pemasukan",
        description: "Tambah, ubah, dan hapus data pemasukan",
        link: "pos/akuntansi/pemasukan",
        roleModulName: RoleModulName.DaftarPemasukan,
        recommended: true
      },
      {
        title: "Pengeluaran",
        description: "Tambah, ubah, dan hapus data pengeluaran",
        link: "pos/akuntansi/pengeluaran",
        roleModulName: RoleModulName.DaftarPengeluaran,
        recommended: true
      },
      {
        title: "Jurnal akun",
        description: "Tambah, ubah, dan hapus data jurnal akun",
        link: "pos/akuntansi/jurnal",
        roleModulName: RoleModulName.DaftarJurnal,
        recommended: false
      },
    ]
  },
  {
    category: "Masterdata",
    color: "#4a148c",
    checked: false,
    children: [
      {
        title: "Data pelanggan",
        description: "Tambah, ubah, dan hapus data pelanggan",
        link: "admin/masterdata/pelanggan",
        roleModulName: RoleModulName.DaftarPelanggan,
        recommended: true
      },
      {
        title: "Grup pelanggan",
        description: "Tambah, ubah, dan hapus data grup pelanggan",
        link: "admin/masterdata/group-pelanggan",
        roleModulName: RoleModulName.DaftarGroupPelanggan,
        recommended: false
      },
      {
        title: "Tipe pelanggan",
        description: "Tambah, ubah, dan hapus data tipe pelanggan",
        link: "admin/masterdata/tipe-pelanggan",
        roleModulName: RoleModulName.DaftarTipePelanggan,
        recommended: false
      },
      {
        title: "Tag pelanggan",
        description: "Tambah, ubah, dan hapus data tag pelanggan",
        link: "admin/masterdata/tag-pelanggan",
        roleModulName: RoleModulName.DaftarTagPelanggan,
        recommended: false
      },
      {
        title: "Produk",
        description: "Tambah, ubah, dan hapus data produk",
        link: "admin/masterdata/produk",
        roleModulName: RoleModulName.DaftarProduk,
        recommended: true
      },
      {
        title: "Jenis",
        description: "Tambah, ubah, dan hapus data jenis produk",
        link: "admin/masterdata/jenis",
        roleModulName: RoleModulName.DaftarJenis,
        recommended: false
      },
      {
        title: "Satuan",
        description: "Tambah, ubah, dan hapus data satuan produk",
        link: "admin/masterdata/satuan",
        roleModulName: RoleModulName.DaftarSatuan,
        recommended: false
      },
      {
        title: "Merek",
        description: "Tambah, ubah, dan hapus data merek produk",
        link: "admin/masterdata/merek",
        roleModulName: RoleModulName.DaftarMerek,
        recommended: false
      },
      {
        title: "Gudang",
        description: "Tambah, ubah, dan hapus data gudang",
        link: "admin/masterdata/gudang",
        roleModulName: RoleModulName.DaftarGudang,
        recommended: false
      },
      {
        title: "Supplier",
        description: "Tambah, ubah, dan hapus data supplier",
        link: "admin/masterdata/supplier",
        roleModulName: RoleModulName.DaftarSupplier,
        recommended: true
      },
      {
        title: "Karyawan",
        description: "Tambah, ubah, dan hapus data karyawan",
        link: "admin/masterdata/karyawan",
        roleModulName: RoleModulName.DaftarKaryawan,
        recommended: false
      },
      {
        title: "Jabatan",
        description: "Tambah, ubah, dan hapus data jabatan",
        link: "admin/masterdata/jabatan",
        roleModulName: RoleModulName.DaftarJabatan,
        recommended: false
      },
      {
        title: "Metode pembayaran",
        description: "Tambah, ubah, dan hapus data metode pembayaran",
        link: "admin/masterdata/metode-pembayaran",
        roleModulName: RoleModulName.DaftarMetodePembayaran,
        recommended: false
      },
      {
        title: "Sales channel",
        description: "Tambah, ubah, dan hapus data sales channel",
        link: "admin/masterdata/saleschannel",
        roleModulName: RoleModulName.DaftarSalesChannel,
        recommended: false
      },
      {
        title: "Kurir",
        description: "Tambah, ubah, dan hapus data kurir",
        link: "admin/masterdata/kurir",
        roleModulName: RoleModulName.DaftarKurir,
        recommended: false
      },
      {
        title: "Wilayah",
        description: "Tambah, ubah, dan hapus data wilayah",
        link: "admin/masterdata/wilayah",
        roleModulName: RoleModulName.DaftarWilayah,
        recommended: false
      },
    ]
  },
  {
    category: "Manajemen harga",
    color: "#4a148c",
    checked: false,
    children: [
      {
        title: "Harga grosir",
        description: "Tambah, ubah, dan hapus data harga grosir",
        link: "admin/managementharga/harga-grosir",
        roleModulName: RoleModulName.DaftarHargaGrosir,
        recommended: false
      },
    ]
  },
  {
    category: "Akuntansi",
    color: "#4a148c",
    checked: false,
    children: [
      {
        title: "Jenis akun",
        description: "Tambah, ubah, dan hapus data jenis akun",
        link: "admin/akuntansi/jenis-akun",
        roleModulName: RoleModulName.DaftarJenisAkun,
        recommended: false
      },
      {
        title: "Pajak",
        description: "Tambah, ubah, dan hapus data pajak",
        link: "admin/akuntansi/pajak",
        roleModulName: RoleModulName.DaftarPajak,
        recommended: false
      },
      {
        title: "Akun",
        description: "Tambah, ubah, dan hapus data akun",
        link: "admin/akuntansi/akun",
        roleModulName: RoleModulName.DaftarAkun,
        recommended: false
      },
      {
        title: "Mapping akun",
        description: "Tambah, ubah, dan hapus data mapping akun",
        link: "admin/akuntansi/mapping-akun",
        roleModulName: RoleModulName.DaftarMappingAkun,
        recommended: false
      },
      {
        title: "Saldo awal akun",
        description: "Tambah, ubah, dan hapus data saldo awal akun",
        link: "admin/akuntansi/saldo-awal-akun",
        roleModulName: RoleModulName.DaftarSaldoAwalAkun,
        recommended: false
      },
    ]
  },
  {
    category: "Identity",
    color: "#4a148c",
    checked: false,
    children: [
      {
        title: "Role",
        description: "Tambah, ubah, dan hapus data role",
        link: "admin/identity/role",
        roleModulName: RoleModulName.DaftarRole,
        recommended: false
      },
      {
        title: "User",
        description: "Tambah, ubah, dan hapus data user",
        link: "admin/identity/user",
        roleModulName: RoleModulName.DaftarUser,
        recommended: false
      },
      {
        title: "Tenant",
        description: "Tambah, ubah, dan hapus data tenant",
        link: "admin/masterdata/tenant",
        roleModulName: RoleModulName.DaftarTenant,
        recommended: false
      },
    ]
  },
  {
    category: "CRM",
    color: "#e65100",
    checked: false,
    children: [
      {
        title: "Pesan",
        description: "Kirim pesan untuk memperkuat hubungan dengan pelanggan",
        link: "crm-v2/pesan",
        roleModulName: RoleModulName.AksesChatWhatsApp,
        recommended: true
      },
      {
        title: "Aksi otomatis",
        description: "Tambah, ubah, dan hapus data aksi otomatis",
        link: "crm-v2/pesan/aksi-otomatis",
        roleModulName: RoleModulName.DaftarAutomatedAction,
        recommended: true
      },
      {
        title: "Format pesan",
        description: "Tambah, ubah, dan hapus data format pesan",
        link: "crm-v2/pesan/format-pesan",
        roleModulName: RoleModulName.DaftarTemplateChat,
        recommended: true
      },
      {
        title: "Pesan siaran",
        description: "Tambah, ubah, dan hapus data pesan siaran",
        link: "crm-v2/pesan/pesan-siaran",
        roleModulName: RoleModulName.DaftarMessageBroadcast,
        recommended: true
      },
    ]
  },
  {
    category: "Manajemen tugas",
    color: "#6d4c41",
    checked: false,
    children: [
      {
        title: "Tugas",
        description: "Tambah, ubah, dan hapus data tugas",
        link: "crm/board",
        roleModulName: RoleModulName.DaftarBoard,
        recommended: true
      },
    ]
  },
];