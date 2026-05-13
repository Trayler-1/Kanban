const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Middleware imports
const { generalLimiter, authLimiter } = require("./middleware/rateLimit");
const validateAndSanitize = require("./middleware/validation");

const app = express();

// Trust proxy - X-Forwarded-For header'ını kullan
app.set("trust proxy", 1);

// Security middlewares
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(validateAndSanitize); // Tüm requests'leri sanitize et
app.use(generalLimiter); // Genel rate limiting

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", mesaj: "Backend çalışıyor!" });
});

// Auth routes - daha sıkı rate limiting
app.use("/api/auth", authLimiter, require("./routes/auth"));

app.use("/api/boards", require("./routes/boards"));
app.use("/api/columns", require("./routes/columns"));
app.use("/api/tasks", require("./routes/tasks"));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Sunucu hatası:", err.message);
  // Client'a sensitive info gösterme
  res.status(500).json({
    message: "Sunucu hatası oluştu. Lütfen daha sonra deneyin.",
  });
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server http://localhost:${PORT} adresinde çalışıyor`);
});
