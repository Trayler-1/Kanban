const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: "Token Bulunamadı" });
  }
  const decoded = authHeader.split(" ")[1];
  try {
    const payload = jwt.verify(decoded, process.env.JWT_SECRET);
    req.user = { userId: payload.userId };
    next();
  } catch (error) {
    res.status(401).json({ error: "TOken Geçersiz" });
  }
};
module.exports = authMiddleware;
