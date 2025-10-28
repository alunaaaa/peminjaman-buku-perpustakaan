const User = require("../models/userModel");
const bcrypt = require("bcrypt");

const authControllers = {
  // Halaman Register
  getRegister: (req, res) => {
    res.render("register");
  },

  // Halaman Login
  getLogin: (req, res) => {
    res.render("login");
  },

  // Proses Register
  register: async (req, res) => {
    try {
      const { nama, alamat, telepon, username, password } = req.body;

      // Cek apakah username sudah ada
      const existingUser = await User.findOne({ "akun.username": username });
      if (existingUser) {
        return res.status(400).send("Username sudah digunakan");
      }

      // Cek apakah nomor telepon sudah ada
      const existingTelepon = await User.findOne({ "akun.telepon": telepon });
      if (existingTelepon) {
        return res.status(400).send("Nomor telepon sudah digunakan");
      }

      // Hash password sebelum disimpan
      const hashedPassword = await bcrypt.hash(password, 10);

      // Buat user baru
      const newUser = new User({
        nama,
        alamat,
        telepon,
        akun: {
          username,
          password: hashedPassword,
          role: "admin", // Ubah ke "pengguna" jika defaultnya pengguna
        },
      });

      await newUser.save();
      res.redirect("/auth/login");
    } catch (error) {
      console.error(error);
      res.status(500).send("Terjadi kesalahan saat registrasi");
    }
  },

  // Proses Login
  login: async (req, res) => {
    try {
      const { username, password } = req.body;

      const user = await User.findOne({ "akun.username": username });
      if (!user) {
        return res.status(400).send("Username atau password salah");
      }

      const validPassword = await bcrypt.compare(password, user.akun.password);
      if (!validPassword) {
        return res.status(400).send("Username atau password salah");
      }

      // Simpan data user ke session
      req.session.user = {
        id: user._id,
        username: user.akun.username,
        role: user.akun.role,
      };

      // Arahkan sesuai role
    if (user.akun.role === "admin") {
  res.redirect("/buku"); // admin
} else {
  res.redirect("/buku/pengguna"); // pengguna
}
    } catch (error) {
      console.error(error);
      res.status(500).send("Terjadi kesalahan saat login");
    }
  },

  // Logout
  logout: (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error(err);
        return res.status(500).send("Gagal logout");
      }
      res.redirect("/auth/login");
    });
  },
};

module.exports = authControllers;
