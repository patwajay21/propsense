import { SectionHeader } from "@/components/SectionHeader";
import { PropertyExplorer } from "./PropertyExplorer";

export default function PropertiesPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Property listing"
        title="Discover high-intent listings"
        subtitle="Filter by area, price, and property type. Compare multiple listings side by side."
      />
      <PropertyExplorer />
    </div>
  );
}
