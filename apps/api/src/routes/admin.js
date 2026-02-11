
const express = require("express");
const prisma = require("../db/prisma");
const authenticate = require("../middleware/auth");
const requireRole = require("../middleware/roles");

const router = express.Router();

router.use(authenticate);
router.use(requireRole("ADMIN"));

router.patch("/documents/:id", async (req, res, next) => {
  try {
    const { status } = req.body;
    const document = await prisma.builderDocument.update({
      where: { id: req.params.id },
      data: { status }
    });

    res.json(document);
  } catch (err) {
    next(err);
  }
});

router.post("/builders/:id/warnings", async (req, res, next) => {
  try {
    const { level, reason } = req.body;
    const warning = await prisma.warning.create({
      data: {
        builderId: req.params.id,
        level,
        reason
      }
    });

    const warningCount = await prisma.warning.count({
      where: { builderId: req.params.id }
    });

    const builder = await prisma.builder.update({
      where: { id: req.params.id },
      data: {
        status: warningCount >= 3 ? "BLACKLISTED" : "UNDER_REVIEW",
        isBlacklisted: warningCount >= 3
      }
    });

    res.status(201).json({ warning, builder });
  } catch (err) {
    next(err);
  }
});

router.post("/builders/:id/blacklist", async (req, res, next) => {
  try {
    const builder = await prisma.builder.update({
      where: { id: req.params.id },
      data: { status: "BLACKLISTED", isBlacklisted: true }
    });

    res.json(builder);
  } catch (err) {
    next(err);
  }
});

router.post("/areas", async (req, res, next) => {
  try {
    const area = await prisma.areaStat.create({ data: req.body });
    res.status(201).json(area);
  } catch (err) {
    next(err);
  }
});

router.delete("/reviews/:id", async (req, res, next) => {
  try {
    await prisma.review.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
