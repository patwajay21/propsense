const express = require("express");
const prisma = require("../db/prisma");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const areas = await prisma.areaStat.findMany({ orderBy: { area: "asc" } });
    res.json(areas);
  } catch (err) {
    next(err);
  }
});

router.get("/:area", async (req, res, next) => {
  try {
    const area = await prisma.areaStat.findUnique({ where: { area: req.params.area } });
    if (!area) {
      return res.status(404).json({ error: "Area not found" });
    }
    res.json(area);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
