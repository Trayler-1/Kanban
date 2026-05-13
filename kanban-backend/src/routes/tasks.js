const express = require("express");
const router = express.Router();
const prisma = require("../db");
const authMiddleware = require("../middleware/auth");

router.get("/", authMiddleware, async (req, res) => {
  try {
    const { columnId } = req.query;
    const tasks = await prisma.task.findMany({
      where: columnId ? { columnId: parseInt(columnId) } : {},
      orderBy: { position: "asc" },
    });
    res.json(tasks);
  } catch (error) {
    console.log(error);
    res.status(500).json({ hata: "Görevler getirilemedi" });
  }
});

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description, priority, columnId } = req.body;
    const task = await prisma.task.create({
      data: { title, description, priority, columnId },
    });
    res.status(201).json(task);
  } catch (error) {
    console.log(error);
    res.status(500).json({ hata: "Görev oluşturulamadı" });
  }
});

router.patch("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    const task = await prisma.task.update({
      where: { id: parseInt(req.params.id) },
      data: { title, description, priority },
    });
    res.json(task);
  } catch (error) {
    res.status(500).json({ hata: "Görev güncellenemedi" });
  }
});

router.patch("/:id/move", authMiddleware, async (req, res) => {
  try {
    const { columnId } = req.body;
    const task = await prisma.task.update({
      where: { id: parseInt(req.params.id) },
      data: { columnId },
    });
    res.json(task);
  } catch (error) {
    res.status(500).json({ hata: "Sütun değiştirilemedi" });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await prisma.task.delete({
      where: { id: parseInt(req.params.id) },
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ hata: "Silerken hata oluştu" });
  }
});

module.exports = router;
