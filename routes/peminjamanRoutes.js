
const peminjamanControllers = require("../controllers/peminjamanControllers");
const express = require("express");
const router = express.Router();
const checkSession = require("../middleware/checkSession");
const checkRole= require("../middleware/checkRole");

router.get("/pinjam/:id", checkSession,checkRole("pengguna"), peminjamanControllers.peminjamanBuku);

router.get("/", checkSession, checkRole("admin"), peminjamanControllers.getDaftarPeminjaman);

router.get("/pribadi", checkSession, checkRole("pengguna"), peminjamanControllers.getDaftarPeminjamanPribadi);

router.get("/kembalikan/:id", checkSession, checkRole("pengguna") ,peminjamanControllers.kembalikanBuku);
module.exports = router;