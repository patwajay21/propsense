import { PropertyDetail } from "./PropertyDetail";

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  return <PropertyDetail propertyId={params.id} />;
}
