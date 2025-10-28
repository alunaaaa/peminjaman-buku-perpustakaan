
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Pastikan folder tujuan ada
const dir = path.join(__dirname, "../public/img");
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, dir); // pakai path absolut
  },
  filename: function (req, file, cb) {
    const safeName = file.originalname.replace(/\s+/g, "_").replace(/[^\w.-]/g, "");
    cb(null, Date.now() + "-" + safeName);
  }
});

const uploadImage = multer({ storage });
module.exports = uploadImage;