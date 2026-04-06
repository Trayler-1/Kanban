const express = require("express");
const router = express.Router();
const prisma = require("../db");
const authMiddleware = require("../middleware/auth");

router.get("/", authMiddleware, async (req, res) => {
  try {
    const boards = await prisma.board.findMany({
      orderBy: { createdAt: "asc" },
    });
    res.json(boards);
  } catch (error) {
    res.status(500).json({ hata: "Panolar Getirilemedi" });
  }
});
router.post("/", async (req, res) => {
  try {
    const { title, userId } = req.body;
    const board = await prisma.board.create({
      data: { title, userId },
    });
    res.status(201).json(board);
  } catch (error) {
    res.status(500).json({ hata: "Pano Oluşturlamadı" });
  }
});
router.patch("/:id", async (req, res) => {
  try {
    const { title } = req.body;
    const board = await prisma.board.update({
      where: { id: parseInt(req.params.id) },
      data: { title },
    });
    res.json(board);
  } catch (error) {
    res.status(500).json({ hata: "Pano güncellenemedi" });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    await prisma.board.delete({
      where: { id: parseInt(req.params.id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ hata: "Pano silinemedi" });
  }
});

module.exports = router;
