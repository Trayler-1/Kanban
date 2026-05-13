const rateLimit = require("express-rate-limit");
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 dakika
  max: 100, // İP başına 100 request
  message: "Bu IP'den çok fazla request alındı, lütfen daha sonra deneyin",
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === "OPTIONS",
});

// Auth endpoints için daha sıkı rate limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 dakika
  max: 10, // IP başına 10 login/register denemesi
  message: "Çok fazla login denemesi, lütfen daha sonra deneyin",
  skipSuccessfulRequests: true, // Başarılı requestleri saymaz

  skip: (req) => req.method === "OPTIONS",
});

module.exports = {
  generalLimiter,
  authLimiter,
};
