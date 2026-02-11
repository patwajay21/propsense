import { BuilderProfile } from "./BuilderProfile";

export default function BuilderProfilePage({ params }: { params: { id: string } }) {
  return <BuilderProfile builderId={params.id} />;
}
