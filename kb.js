// KNOWLEDGE BASE - pengurus cukup mengubah file ini.
// tetap: true  -> jawaban dikirim persis apa adanya, TIDAK diolah AI (dipakai untuk data rekening).
// tetap: false -> isinya dibaca AI sebagai bahan jawaban.
// Bagian dalam [kurung siku] adalah contoh isian, ganti dengan data resmi.
module.exports = [
  {
    judul: "Rekening dana",
    tetap: true,
    kata: ["rekening", "norek", "no rek", "transfer", "donasi", "infak", "infaq", "sedekah", "zakat", "qris", "wakaf", "sumbangan"],
    jawab:
      "Rekening resmi dana masjid:\n\nBank: [nama bank]\nNomor: [nomor rekening]\nAtas nama: [nama pemilik rekening]\n\nSetelah transfer, mohon kirim bukti ke pengurus: [nomor WhatsApp pengurus]. Pastikan nama penerima sesuai sebelum mengirim.",
  },
  {
    judul: "Jadwal kegiatan",
    tetap: false,
    jawab:
      "Kegiatan rutin masjid:\n[Hari, jam] - [nama kegiatan]\n[Hari, jam] - [nama kegiatan]\n[Hari, jam] - [nama kegiatan]\nAcara khusus diumumkan di papan masjid.",
  },
  {
    judul: "Laporan kas",
    tetap: false,
    jawab:
      "Laporan kas diumumkan [setiap Jumat / setiap bulan] dan ditempel di [lokasi papan pengumuman]. Pertanyaan rinci bisa ke bendahara: [kontak bendahara].",
  },
  {
    judul: "Alamat dan kontak",
    tetap: false,
    jawab:
      "Alamat: [alamat lengkap masjid]\nPeta: [tautan Google Maps]\nKetua: [nama dan nomor]\nBendahara: [nama dan nomor]\nSekretaris: [nama dan nomor]",
  },
];
