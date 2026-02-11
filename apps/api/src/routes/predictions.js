const express = require("express");
const prisma = require("../db/prisma");
const { getPredictions } = require("../services/predictionService");

const router = express.Router();

router.get("/property/:id", async (req, res, next) => {
  try {
    const property = await prisma.property.findUnique({
      where: { id: req.params.id }
    });

    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    const predictions = await getPredictions(property);
    res.json({ propertyId: property.id, predictions });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
