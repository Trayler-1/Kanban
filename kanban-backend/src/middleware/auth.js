const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    console.error("❌ Auth Error: Token Bulunamadı");
    console.error("Headers:", req.headers);
    return res.status(401).json({ error: "Token Bulunamadı" });
  }

  const decoded = authHeader.split(" ")[1];
  if (!decoded) {
    console.error("❌ Auth Error: Token formatı yanlış. Header:", authHeader);
    return res.status(401).json({ error: "Token formatı yanlış" });
  }

  try {
    const payload = jwt.verify(decoded, process.env.JWT_SECRET);
    console.log("✅ Auth OK - userId:", payload.userId);
    req.user = { userId: payload.userId };
    next();
  } catch (error) {
    console.error("❌ Auth Error - Token invalid:", error.message);
    res.status(401).json({ error: "Token Geçersiz: " + error.message });
  }
};
module.exports = authMiddleware;
