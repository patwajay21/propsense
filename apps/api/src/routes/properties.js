const express = require("express");
const prisma = require("../db/prisma");
const authenticate = require("../middleware/auth");
const requireRole = require("../middleware/roles");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const { area, minPrice, maxPrice, type } = req.query;
    const where = {};

    if (area) where.area = area;
    if (type) where.type = type;
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = Number(minPrice);
      if (maxPrice) where.price.lte = Number(maxPrice);
    }

    const properties = await prisma.property.findMany({
      where,
      include: { builder: true },
      orderBy: { createdAt: "desc" }
    });

    res.json(properties);
  } catch (err) {
    next(err);
  }
});

router.get("/compare", async (req, res, next) => {
  try {
    const ids = (req.query.ids || "").split(",").filter(Boolean);
    const properties = await prisma.property.findMany({
      where: { id: { in: ids } },
      include: { builder: true }
    });

    res.json(properties);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const property = await prisma.property.findUnique({
      where: { id: req.params.id },
      include: {
        builder: true,
        predictions: { orderBy: { horizonYears: "asc" } }
      }
    });

    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    res.json(property);
  } catch (err) {
    next(err);
  }
});

router.post("/", authenticate, requireRole("BUILDER", "ADMIN"), async (req, res, next) => {
  try {
    const payload = req.body;
    const property = await prisma.property.create({
      data: {
        title: payload.title,
        area: payload.area,
        address: payload.address,
        type: payload.type,
        price: payload.price,
        pricePerSqft: payload.pricePerSqft,
        bedrooms: payload.bedrooms,
        bathrooms: payload.bathrooms,
        sqft: payload.sqft,
        lat: payload.lat,
        lng: payload.lng,
        images: payload.images || [],
        builderId: payload.builderId
      }
    });

    res.status(201).json(property);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
