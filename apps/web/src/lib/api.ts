import type { AreaStat, Builder, Prediction, Property } from "./types";
import { fallbackAreas, fallbackBuilders, fallbackPredictions, fallbackProperties } from "./mockData";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api";

async function safeFetch<T>(url: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      return fallback;
    }
    return (await res.json()) as T;
  } catch (err) {
    return fallback;
  }
}

export async function getProperties(): Promise<Property[]> {
  return safeFetch(`${baseUrl}/properties`, fallbackProperties);
}

export async function getProperty(id: string): Promise<Property | null> {
  const properties = await safeFetch(`${baseUrl}/properties/${id}`, null as Property | null);
  if (!properties) return null;
  return properties;
}

export async function getPredictions(propertyId: string): Promise<Prediction[]> {
  const response = await safeFetch(`${baseUrl}/predictions/property/${propertyId}`, {
    propertyId,
    predictions: fallbackPredictions
  });

  return response.predictions ?? fallbackPredictions;
}

export async function getAreas(): Promise<AreaStat[]> {
  return safeFetch(`${baseUrl}/areas`, fallbackAreas);
}

export async function getBuilders(): Promise<Builder[]> {
  return safeFetch(`${baseUrl}/builders`, fallbackBuilders);
}

export async function getBuilder(id: string): Promise<Builder | null> {
  const builder = await safeFetch(`${baseUrl}/builders/${id}`, null as Builder | null);
  return builder;
}
