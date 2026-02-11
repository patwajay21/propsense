const express = require("express");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const prisma = require("../db/prisma");
const authenticate = require("../middleware/auth");
const requireRole = require("../middleware/roles");

const router = express.Router();
const uploadDir = path.join(__dirname, "..", "..", "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${file.originalname}`;
    cb(null, unique);
  }
});

const upload = multer({ storage });

router.get("/", async (req, res, next) => {
  try {
    const builders = await prisma.builder.findMany({
      include: { warnings: true, documents: true },
      orderBy: { createdAt: "desc" }
    });
    res.json(builders);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const builder = await prisma.builder.findUnique({
      where: { id: req.params.id },
      include: {
        documents: true,
        reviews: true,
        warnings: true,
        properties: true
      }
    });

    if (!builder) {
      return res.status(404).json({ error: "Builder not found" });
    }

    res.json(builder);
  } catch (err) {
    next(err);
  }
});

router.post(
  "/:id/documents",
  authenticate,
  requireRole("BUILDER", "ADMIN"),
  upload.single("file"),
  async (req, res, next) => {
    try {
      const { type } = req.body;

      if (!req.file || !type) {
        return res.status(400).json({ error: "Missing file or document type" });
      }

      const document = await prisma.builderDocument.create({
        data: {
          builderId: req.params.id,
          type,
          status: "UNDER_REVIEW",
          fileUrl: `/uploads/${req.file.filename}`
        }
      });

      res.status(201).json(document);
    } catch (err) {
      next(err);
    }
  }
);

router.post("/:id/reviews", authenticate, async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    const review = await prisma.review.create({
      data: {
        builderId: req.params.id,
        userId: req.user.id,
        rating,
        comment
      }
    });

    res.status(201).json(review);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
