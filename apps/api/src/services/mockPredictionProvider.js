const areaGrowthRates = {
  "Satellite": 0.068,
  "Bopal": 0.061,
  "Thaltej": 0.064,
  "Prahlad Nagar": 0.066,
  "Vastrapur": 0.063,
  "Gota": 0.059
};

function getGrowthRate(area) {
  return areaGrowthRates[area] || 0.06;
}

function buildMockPredictions(basePrice, area) {
  const years = [1, 2, 5, 10];
  const growthRate = getGrowthRate(area);

  return years.map((horizon) => {
    const predictedPrice = Math.round(basePrice * Math.pow(1 + growthRate, horizon));
    const growthPercent = Number((((predictedPrice - basePrice) / basePrice) * 100).toFixed(2));
    const confidence = Number((0.72 - horizon * 0.015).toFixed(2));

    return {
      horizonYears: horizon,
      predictedPrice,
      growthPercent,
      confidence
    };
  });
}

module.exports = { buildMockPredictions };
