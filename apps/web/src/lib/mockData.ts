import type { AreaStat, Builder, Prediction, Property } from "./types";

export const fallbackPredictions: Prediction[] = [
  { horizonYears: 1, predictedPrice: 10400000, growthPercent: 6.2, confidence: 0.71 },
  { horizonYears: 2, predictedPrice: 11050000, growthPercent: 12.8, confidence: 0.69 },
  { horizonYears: 5, predictedPrice: 13920000, growthPercent: 35.4, confidence: 0.64 },
  { horizonYears: 10, predictedPrice: 19780000, growthPercent: 71.3, confidence: 0.59 }
];

export const fallbackProperties: Property[] = [
  {
    id: "mock-1",
    title: "Aura Crest Residences",
    area: "Satellite",
    address: "SG Highway, Ahmedabad",
    type: "Apartment",
    price: 9800000,
    pricePerSqft: 7900,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1240,
    lat: 23.0305,
    lng: 72.5274,
    images: [],
    builder: {
      id: "builder-1",
      name: "Aria Builders",
      rating: 4.4,
      status: "ACTIVE",
      isBlacklisted: false
    }
  },
  {
    id: "mock-2",
    title: "Verdant Skylines",
    area: "Prahlad Nagar",
    address: "Corporate Road, Ahmedabad",
    type: "Penthouse",
    price: 16500000,
    pricePerSqft: 8800,
    bedrooms: 4,
    bathrooms: 4,
    sqft: 1870,
    lat: 23.0122,
    lng: 72.5022,
    images: [],
    builder: {
      id: "builder-1",
      name: "Aria Builders",
      rating: 4.4,
      status: "ACTIVE",
      isBlacklisted: false
    }
  }
];

export const fallbackAreas: AreaStat[] = [
  {
    id: "area-1",
    area: "Satellite",
    avgPricePerSqft: 7900,
    demandScore: 86,
    livabilityScore: 82,
    infrastructureScore: 88,
    investmentRecommendation: "Strong buy",
    trend: [7200, 7450, 7650, 7900]
  },
  {
    id: "area-2",
    area: "Bopal",
    avgPricePerSqft: 6200,
    demandScore: 74,
    livabilityScore: 71,
    infrastructureScore: 69,
    investmentRecommendation: "Hold",
    trend: [5600, 5900, 6050, 6200]
  }
];

export const fallbackBuilders: Builder[] = [
  {
    id: "builder-1",
    name: "Aria Builders",
    rating: 4.4,
    status: "ACTIVE",
    isBlacklisted: false,
    summary: "Mid-market builder focused on connected communities.",
    documents: [
      { id: "doc-1", type: "RERA", status: "VERIFIED", fileUrl: "/uploads/mock-rera.pdf" },
      { id: "doc-2", type: "LAND", status: "UNDER_REVIEW", fileUrl: "/uploads/mock-land.pdf" }
    ],
    warnings: [
      { id: "warn-1", level: "MINOR", reason: "Delayed completion on one project." }
    ]
  }
];
