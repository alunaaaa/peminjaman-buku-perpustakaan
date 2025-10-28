
const express = require("express");
const router = express.Router();
const bukuControllers = require("../controllers/bukuControllers");
const checkSession = require("../middleware/checkSession");
const uploadImage = require("../middleware/uploadImage");
const checkRole = require("../middleware/checkRole");

router.get("/", checkSession,checkRole("admin"), bukuControllers.getDaftarBuku);

router.get("/pengguna", checkSession,checkRole("pengguna"), bukuControllers.getDaftarBukuPengguna);

router.get("/tambah", checkSession, checkRole("admin"), bukuControllers.getTambahBuku);

router.get("/edit/:id", checkSession, checkRole("admin"), bukuControllers.getEditBuku);

router.post("/tambah", checkSession, checkRole("admin"), uploadImage.single("foto"), bukuControllers.tambahBuku);

router.post("/edit/:id", checkSession,checkRole("admin"),uploadImage.single("foto"), bukuControllers.editBuku);

router.get("/delete/:id", checkSession, checkRole("admin"), bukuControllers.deleteBuku);

module.exports = router;