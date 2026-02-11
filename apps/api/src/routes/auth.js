const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../db/prisma");

const router = express.Router();

router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(409).json({ error: "User already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: role || "USER"
      }
    });

    if (user.role === "BUILDER") {
      await prisma.builder.create({
        data: {
          name: `${name} Holdings`,
          rating: 4.2,
          userId: user.id,
          summary: "New builder account awaiting verification."
        }
      });
    }

    return res.status(201).json({ id: user.id, email: user.email, role: user.role });
  } catch (err) {
    return next(err);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Missing credentials" });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      process.env.JWT_SECRET || "dev-secret",
      { expiresIn: "12h" }
    );

    // Get builder ID if user is a builder
    let builderId = null;
    if (user.role === "BUILDER") {
      const builder = await prisma.builder.findUnique({
        where: { userId: user.id }
      });
      builderId = builder?.id;
    }

    return res.json({ 
      token, 
      user: { 
        id: user.id, 
        name: user.name, 
        role: user.role,
        builderId: builderId
      } 
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
