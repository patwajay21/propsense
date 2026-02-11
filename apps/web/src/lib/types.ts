export type Prediction = {
  horizonYears: number;
  predictedPrice: number;
  growthPercent: number;
  confidence: number;
};

export type BuilderDocument = {
  id: string;
  type: string;
  status: string;
  fileUrl: string;
};

export type Warning = {
  id: string;
  level: string;
  reason: string;
};

export type Review = {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type Builder = {
  id: string;
  name: string;
  rating: number;
  status: string;
  isBlacklisted: boolean;
  summary?: string;
  documents?: BuilderDocument[];
  warnings?: Warning[];
  reviews?: Review[];
};

export type Property = {
  id: string;
  title: string;
  area: string;
  address: string;
  type: string;
  price: number;
  pricePerSqft: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lat: number;
  lng: number;
  images: string[];
  builder?: Builder;
  predictions?: Prediction[];
};

export type AreaStat = {
  id: string;
  area: string;
  avgPricePerSqft: number;
  demandScore: number;
  livabilityScore: number;
  infrastructureScore: number;
  investmentRecommendation: string;
  trend: number[];
};
