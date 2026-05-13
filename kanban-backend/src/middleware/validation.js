// Input validation ve sanitization
const validateAndSanitize = (req, res, next) => {
  // JSON body'yi kontrol et
  if (req.body && typeof req.body === "object") {
    for (const key in req.body) {
      let value = req.body[key];

      // String'se trim yap
      if (typeof value === "string") {
        value = value.trim();
        // XSS protection - HTML tags'ları kaldır
        value = value.replace(/<[^>]*>/g, "");
        // Uzunluğu kontrol et
        if (value.length > 5000) {
          return res
            .status(400)
            .json({ message: "Input çok uzun (maks 5000 karakter)" });
        }
        req.body[key] = value;
      }

      // Email formatı kontrol et
      if (key === "email" && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          return res.status(400).json({ message: "Geçersiz email formatı" });
        }
      }

      // Password uzunluğu kontrol et
      if (key === "password" && value) {
        if (value.length < 6) {
          return res
            .status(400)
            .json({ message: "Şifre en az 6 karakter olmalı" });
        }
        if (value.length > 20) {
          return res
            .status(400)
            .json({ message: "Şifre çok uzun (maks 20 karakter)" });
        }
      }
    }
  }

  next();
};

module.exports = validateAndSanitize;
