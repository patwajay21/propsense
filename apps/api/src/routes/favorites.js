const express = require("express");
const prisma = require("../db/prisma");
const authenticate = require("../middleware/auth");

const router = express.Router();

router.get("/", authenticate, async (req, res, next) => {
  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId: req.user.id },
      include: { property: true }
    });

    res.json(favorites);
  } catch (err) {
    next(err);
  }
});

router.post("/:propertyId", authenticate, async (req, res, next) => {
  try {
    const favorite = await prisma.favorite.create({
      data: {
        userId: req.user.id,
        propertyId: req.params.propertyId
      }
    });

    res.status(201).json(favorite);
  } catch (err) {
    next(err);
  }
});

router.delete("/:propertyId", authenticate, async (req, res, next) => {
  try {
    await prisma.favorite.delete({
      where: {
        userId_propertyId: {
          userId: req.user.id,
          propertyId: req.params.propertyId
        }
      }
    });

    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
