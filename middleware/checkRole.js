const checkRole = (role) => {
  return (req, res, next) => {
    // Pastikan session ada dulu
    if (!req.session.user) {
      return res.redirect("/auth/login");
    }

    const userRole = req.session.user.role;
    console.log("Role dari session:", userRole, "Role yang dibutuhkan:", role);

    if (userRole === role) {
      next();
    } else {
      // Kalau role salah, kembalikan ke halaman sesuai rolenya
      if (userRole === "admin") {
        return res.redirect("/buku");
      } else if (userRole === "pengguna") {
        return res.redirect("/buku/pengguna");
      } else {
        return res.redirect("/auth/login");
      }
    }
  };
};

module.exports = checkRole;
