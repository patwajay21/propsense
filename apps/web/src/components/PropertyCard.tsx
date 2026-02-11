import Link from "next/link";
import { Badge } from "./Badge";
import type { Property } from "@/lib/types";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <div className="glass-panel rounded-3xl p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">{property.area}</p>
          <h3 className="mt-2 text-xl font-semibold text-[var(--ink-950)]">{property.title}</h3>
          <p className="mt-1 text-sm text-[var(--ink-500)]">{property.address}</p>
        </div>
        <Badge label={property.type} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-[var(--ink-500)]">
        <div>
          <p className="text-xs uppercase tracking-[0.2em]">Price</p>
          <p className="text-base font-semibold text-[var(--ink-950)]">Rs {property.price.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em]">Sq Ft</p>
          <p className="text-base font-semibold text-[var(--ink-950)]">{property.sqft}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em]">Beds</p>
          <p className="text-base font-semibold text-[var(--ink-950)]">{property.bedrooms}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em]">Builder</p>
          <p className="text-base font-semibold text-[var(--ink-950)]">{property.builder?.name ?? "Verified Builder"}</p>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <Link href={`/properties/${property.id}`} className="text-sm font-semibold text-[var(--ink-950)]">
          View details
        </Link>
        <span className="text-xs uppercase tracking-[0.2em] text-[var(--ink-500)]">
          {property.pricePerSqft} / sq ft
        </span>
      </div>
    </div>
  );
}
