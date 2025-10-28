
const pdf = require("pdf-creator-node");
const fs = require("fs");
const path = require("path");
const Peminjaman = require("../models/peminjamanModel");

const generateLaporanController = {
  getDaftarPeminjamanPDF: async (req, res) => {
    try {
      const peminjaman = await Peminjaman.find()
        .populate("user_id", "nama");

      // Fungsi untuk memformat tanggal
      const formatDate = (date) => {
        return new Date(date).toLocaleDateString("id-ID", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      };

      // Memformat data peminjaman
      const formattedPeminjaman = peminjaman.map((p, index) => ({
        ...p.toObject(),
        // Menggunakan index + 1 untuk nomor urut
        index: index + 1, 
        tgl_pinjam: formatDate(p.tgl_pinjam),
        // Cek apakah tgl_kembali ada
        tgl_kembali: p.tgl_kembali ? formatDate(p.tgl_kembali) : "Belum dikembalikan",
        // Tambahkan Status secara manual karena belum ada di data (berdasarkan kode sebelumnya)
        status: p.tgl_kembali ? "Sudah Dikembalikan" : "Belum Dikembalikan"
      }));

      // Membaca template HTML untuk PDF
      const html = fs.readFileSync(path.join(__dirname, "../template/templatePeminjamanPDF.html"), "utf8");

      // Pastikan direktori output ada
      if (!fs.existsSync(path.join(process.cwd(), 'output'))){
          fs.mkdirSync(path.join(process.cwd(), 'output'));
      }
      
      // Konfigurasi dokumen PDF
      const document = {
        html: html,
        data: {
          peminjaman: formattedPeminjaman,
        },
        path: "./output/daftar_peminjaman.pdf",
        type: "", // Opsional: Konfigurasi lain untuk PDF, misalnya header/footer
      };

      // Membuat PDF
      await pdf.create(document, {});

      // Mengirim file PDF yang sudah dibuat sebagai unduhan (download)
      res.download("./output/daftar_peminjaman.pdf");

    } catch (error) {
      console.error("Error generating PDF:", error);
      res.status(500).send("Gagal membuat PDF");
    }
  },
};

module.exports = generateLaporanController;