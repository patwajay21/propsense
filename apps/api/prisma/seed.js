const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const fs = require("node:fs");
const path = require("node:path");

const prisma = new PrismaClient();

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (char === "\"") {
      if (inQuotes && next === "\"") {
        field += "\"";
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === "," && !inQuotes) {
      row.push(field);
      field = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") {
        i += 1;
      }
      row.push(field);
      field = "";
      if (row.length > 1 || row[0] !== "") {
        rows.push(row);
      }
      row = [];
      continue;
    }

    field += char;
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function parseBedrooms(title) {
  const match = title.match(/(\d+)\s*BHK/i);
  return match ? Number(match[1]) : 2;
}

function parseAreaSize(valueArea) {
  if (!valueArea) return null;
  const cleaned = valueArea.toLowerCase().replace(/\s+/g, " ").trim();
  const numberMatch = cleaned.match(/([0-9]+(?:\.[0-9]+)?)/);
  if (!numberMatch) return null;
  const value = Number(numberMatch[1]);

  if (cleaned.includes("sqyrd") || cleaned.includes("sq yd") || cleaned.includes("sq.yd") || cleaned.includes("sqyard")) {
    return Math.round(value * 9);
  }
  if (cleaned.includes("sqm") || cleaned.includes("sq m") || cleaned.includes("sq.m") || cleaned.includes("sq-meter")) {
    return Math.round(value * 10.7639);
  }
  if (cleaned.includes("sqft") || cleaned.includes("sq ft") || cleaned.includes("sq.ft")) {
    return Math.round(value);
  }

  return Math.round(value);
}

function parseRupees(value) {
  if (!value) return null;
  const cleaned = value.toString().replace(/[,\s]/g, " ").toLowerCase();
  const numberMatch = cleaned.match(/([0-9]+(?:\.[0-9]+)?)/);
  if (!numberMatch) return null;
  const amount = Number(numberMatch[1]);

  if (cleaned.includes("cr")) return Math.round(amount * 10000000);
  if (cleaned.includes("crore")) return Math.round(amount * 10000000);
  if (cleaned.includes("lac") || cleaned.includes("lakh")) return Math.round(amount * 100000);

  return Math.round(amount);
}

function parsePricePerSqft(value) {
  if (!value) return null;
  const cleaned = value.toString().replace(/[,\s]/g, " ");
  const numberMatch = cleaned.match(/([0-9]+(?:\.[0-9]+)?)/);
  if (!numberMatch) return null;
  return Math.round(Number(numberMatch[1]));
}

function getAreaFromTitle(title) {
  const commaMatch = title.match(/,\s*([^,]+?)\s*Ahmedabad/i);
  if (commaMatch) return commaMatch[1].trim();
  const inMatch = title.match(/in\s+(.+?)\s+Ahmedabad/i);
  if (inMatch) {
    const parts = inMatch[1].split(",");
    return parts[parts.length - 1].trim();
  }
  return "Ahmedabad";
}

function getPropertyType(title) {
  if (/builder floor/i.test(title)) return "Builder Floor";
  return "Apartment";
}

function buildAreaStats(listings) {
  const grouped = new Map();

  for (const listing of listings) {
    const entry = grouped.get(listing.area) || [];
    entry.push(listing.pricePerSqft);
    grouped.set(listing.area, entry);
  }

  const averages = Array.from(grouped.entries()).map(([area, prices]) => {
    const filtered = prices.filter((price) => price && price > 0);
    const avg = filtered.length > 0
      ? Math.round(filtered.reduce((sum, price) => sum + price, 0) / filtered.length)
      : 0;
    return { area, avg };
  }).filter((item) => item.avg > 0);

  if (averages.length === 0) return [];

  const min = Math.min(...averages.map((item) => item.avg));
  const max = Math.max(...averages.map((item) => item.avg));

  return averages.map(({ area, avg }) => {
    const range = max === min ? 1 : max - min;
    const normalized = (avg - min) / range;
    const demandScore = Math.round(60 + normalized * 30);
    const livabilityScore = Math.round(58 + normalized * 28);
    const infrastructureScore = Math.round(62 + normalized * 26);
    const investmentRecommendation = normalized > 0.66 ? "Strong buy" : normalized > 0.33 ? "Buy" : "Hold";
    const trend = [
      Math.round(avg * 0.92),
      Math.round(avg * 0.96),
      Math.round(avg * 0.99),
      avg
    ];

    return {
      area,
      avgPricePerSqft: avg,
      demandScore,
      livabilityScore,
      infrastructureScore,
      investmentRecommendation,
      trend
    };
  });
}

async function main() {
  await prisma.favorite.deleteMany();
  await prisma.prediction.deleteMany();
  await prisma.review.deleteMany();
  await prisma.warning.deleteMany();
  await prisma.builderDocument.deleteMany();
  await prisma.property.deleteMany();
  await prisma.areaStat.deleteMany();
  await prisma.builder.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash("admin123", 10);
  const userPassword = await bcrypt.hash("user123", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Admin Ops",
      email: "admin@propsense.local",
      passwordHash: adminPassword,
      role: "ADMIN"
    }
  });

  const builderUser = await prisma.user.create({
    data: {
      name: "Aria Builders",
      email: "builder@propsense.local",
      passwordHash: userPassword,
      role: "BUILDER"
    }
  });

  const customer = await prisma.user.create({
    data: {
      name: "Neha Patel",
      email: "user@propsense.local",
      passwordHash: userPassword,
      role: "USER"
    }
  });

  const builder = await prisma.builder.create({
    data: {
      name: "Aria Builders",
      rating: 4.4,
      status: "ACTIVE",
      summary: "Mid-market builder focused on connected communities.",
      userId: builderUser.id
    }
  });

  await prisma.builderDocument.createMany({
    data: [
      {
        builderId: builder.id,
        type: "RERA",
        status: "VERIFIED",
        fileUrl: "/uploads/mock-rera.pdf"
      },
      {
        builderId: builder.id,
        type: "LAND",
        status: "UNDER_REVIEW",
        fileUrl: "/uploads/mock-land.pdf"
      }
    ]
  });

  await prisma.warning.create({
    data: {
      builderId: builder.id,
      level: "MINOR",
      reason: "Delayed completion on one project."
    }
  });

  const dataPath = path.resolve(__dirname, "..", "..", "..", "Data ahmedabad", "ahmedabad.csv");
  const rawCsv = fs.readFileSync(dataPath, "utf8");
  const rows = parseCsv(rawCsv);
  const headers = rows.shift() || [];

  const listings = rows.map((row) => {
    const record = {};
    headers.forEach((header, index) => {
      if (!header) return;
      record[header.trim()] = row[index] ? row[index].trim() : "";
    });

    const title = record.Title || "";
    if (!title) return null;

    const price = parseRupees(record.price);
    if (!price) return null;

    const sqft = parseAreaSize(record.value_area) || 800;
    const pricePerSqft = parsePricePerSqft(record.price_sqft) || Math.round(price / sqft);
    const area = getAreaFromTitle(title);
    const bedrooms = parseBedrooms(title);

    return {
      title,
      area,
      address: `${area}, Ahmedabad`,
      type: getPropertyType(title),
      price,
      pricePerSqft,
      bedrooms,
      bathrooms: Math.max(1, Math.min(4, bedrooms)),
      sqft,
      lat: 0,
      lng: 0,
      images: ["/images/prop-1.jpg"],
      builderId: builder.id
    };
  }).filter(Boolean);

  if (listings.length === 0) {
    throw new Error("No listings parsed from Ahmedabad CSV data.");
  }

  const areaStats = buildAreaStats(listings);
  if (areaStats.length > 0) {
    await prisma.areaStat.createMany({ data: areaStats });
  }

  await prisma.property.createMany({ data: listings });

  await prisma.review.create({
    data: {
      builderId: builder.id,
      userId: customer.id,
      rating: 5,
      comment: "Transparent communication and on-time handover."
    }
  });

  console.log("Seed complete", { admin: admin.email, builder: builderUser.email, user: customer.email });
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
