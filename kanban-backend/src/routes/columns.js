const express = require("express");
const router = express.Router();
const prisma = require("../db");
const authMiddleware = require("../middleware/auth");

router.get("/", authMiddleware, async (req, res) => {
  try {
    const { boardId } = req.query;
    if (!boardId) {
      return res.status(400).json({ hata: "boardId gerekli!" });
    }
    const columns = await prisma.column.findMany({
      where: { boardId: parseInt(boardId) },
      orderBy: { position: "asc" },
      include: { tasks: true },
    });
    res.json(columns);
  } catch (error) {
    console.error(error);
    res.status(500).json({ hata: "Sütunlar getirilemedi" });
  }
});
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { boardId, title } = req.body;
    const column = await prisma.column.create({
      data: { boardId, title },
    });
    res.status(201).json(column);
  } catch (error) {
    res.status(500).json({ hata: "Sütun oluşturulamadı" });
  }
});
router.patch("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, position } = req.body;
    const column = await prisma.column.update({
      where: { id: parseInt(req.params.id) },
      data: { title, position },
    });
    res.json(column);
  } catch (error) {
    res.status(500).json({ hata: "Sütun Güncellenemedi" });
  }
});
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await prisma.column.delete({
      where: { id: parseInt(req.params.id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ hata: "Sütun Silinemedi" });
  }
});

module.exports = router;
