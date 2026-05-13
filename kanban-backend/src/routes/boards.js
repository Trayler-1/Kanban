const express = require("express");
const router = express.Router();
const prisma = require("../db");
const authMiddleware = require("../middleware/auth");

router.get("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const boards = await prisma.board.findMany({
      where: { userId }, //  SADECE KENDİ PANOLARı GÖR
      orderBy: { createdAt: "asc" },
    });
    res.json(boards);
  } catch (error) {
    res.status(500).json({ hata: "Panolar Getirilemedi" });
  }
});
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title } = req.body;
    const userId = req.user.userId;
    console.log("Gelen req.user:", req.user);
    console.log("Atanan userId:", userId);

    if (!title || !title.trim()) {
      return res.status(400).json({ hata: "Pano başlığı boş olamaz" });
    }

    const board = await prisma.board.create({
      data: {
        title: title.trim(),
        userId: userId,
        columns: {
          create: [
            { title: "Yapılacak", position: 0 },
            { title: "Devam Ediyor", position: 1 },
            { title: "Tamamlandı", position: 2 },
          ],
        },
      },
    });
    res.status(201).json(board);
  } catch (error) {
    console.error("Board create error:", error.message);
    res.status(500).json({
      hata: "Pano Oluşturulamadı",
      details: error.message,
    });
  }
});

router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const board = await prisma.board.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!board) {
      return res.status(404).json({ hata: "Pano bulunamadı" });
    }
    //  SADECE SAHİBİ GÖREBİLSİN
    if (board.userId !== userId) {
      return res.status(403).json({ hata: "Bu panoya erişim izniniz yok" });
    }
    res.json(board);
  } catch (error) {
    res.status(500).json({ hata: "Pano getirilemedi" });
  }
});

//bu blok şuanda boşta, kullanılmıyor, kullanıcıya panonun başlığını değitirme özelliği sunulmalı
router.patch("/:id", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { title } = req.body;

    // 🔒 Önce pano sahibi mi kontrol et
    const board = await prisma.board.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!board) {
      return res.status(404).json({ hata: "Pano bulunamadı" });
    }
    if (board.userId !== userId) {
      return res.status(403).json({ hata: "Bu panoya erişim izniniz yok" });
    }

    const updatedBoard = await prisma.board.update({
      where: { id: parseInt(req.params.id) },
      data: { title },
    });
    res.json(updatedBoard);
  } catch (error) {
    res.status(500).json({ hata: "Pano güncellenemedi" });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;

    // 🔒 Önce pano sahibi mi kontrol et
    const board = await prisma.board.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!board) {
      return res.status(404).json({ hata: "Pano bulunamadı" });
    }
    if (board.userId !== userId) {
      return res.status(403).json({ hata: "Bu panoya erişim izniniz yok" });
    }

    await prisma.board.delete({
      where: { id: parseInt(req.params.id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ hata: "Pano silinemedi" });
  }
});

module.exports = router;
