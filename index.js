const express = require("express");
const app = express();
const path = require("path");
const session = require("express-session");
const connectDB = require("./config/db");
require("dotenv").config();

// Port dari .env
const port = process.env.PORT || 3000;

// Import routes
const authRoutes = require("./routes/authRoutes");
const bukuRoutes = require("./routes/bukuRoutes");
const peminjamanRoutes = require("./routes/peminjamanRoutes");
const generateLaporanRoutes = require("./routes/generateLaporanRoutes");

// Koneksi Database
connectDB();

// Setting view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Public folder (CSS, JS, Images)
app.use(express.static(path.join(__dirname, "public")));

// Parsing data form dan JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Konfigurasi Session (HARUS sebelum routes)
app.use(
  session({
    secret: "secret-key", // ubah ke env di produksi
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // true kalau pakai HTTPS
      maxAge: 1000 * 60 * 60, // 1 jam
      sameSite: "lax",
    },
  })
);

// ✅ Middleware global: kirim data user ke semua view EJS
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Routes
app.use("/auth", authRoutes);
app.use("/buku", bukuRoutes);
app.use("/peminjaman", peminjamanRoutes);
app.use("/generate", generateLaporanRoutes);

// Default route
app.get("/", (req, res) => {
  // Kalau sudah login, arahkan berdasarkan role
  if (req.session.user) {
    if (req.session.user.role === "admin") {
      return res.redirect("/buku");
    } else if (req.session.user.role === "pengguna") {
      return res.redirect("/buku/pengguna");
    }
  }
  // Kalau belum login
  res.redirect("/auth/login");
});

// Jalankan server
app.listen(port, () => {
  console.log(`✅ Server berjalan di http://localhost:${port}`);
});