const prisma = require("../db/prisma");
const { buildMockPredictions } = require("./mockPredictionProvider");

async function getPredictions(property) {
  const existing = await prisma.prediction.findMany({
    where: { propertyId: property.id },
    orderBy: { horizonYears: "asc" }
  });

  if (existing.length > 0) {
    return existing.map((item) => ({
      horizonYears: item.horizonYears,
      predictedPrice: item.predictedPrice,
      growthPercent: item.growthPercent,
      confidence: item.confidence
    }));
  }

  const generated = buildMockPredictions(property.price, property.area);
  await prisma.prediction.createMany({
    data: generated.map((item) => ({
      propertyId: property.id,
      horizonYears: item.horizonYears,
      predictedPrice: item.predictedPrice,
      growthPercent: item.growthPercent,
      confidence: item.confidence
    }))
  });

  return generated;
}

module.exports = { getPredictions };
