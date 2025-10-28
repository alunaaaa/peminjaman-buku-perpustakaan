

const express = require("express");
const router = express.Router();
const authControllers = require("../controllers/authControllers");

router.get("/register", authControllers.getRegister);
router.get("/login", authControllers.getLogin);


router.post("/register", authControllers.register);
router.post("/login", authControllers.login);
router.get("/logout", authControllers.logout);

module.exports = router;