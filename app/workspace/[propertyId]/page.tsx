import { notFound } from "next/navigation";
import { PropertyWorkspacePage } from "@/src/components/PropertyWorkspacePage";
import { findProperty } from "@/src/data/property-feed";

type WorkspacePageProps = {
  params: Promise<{
    propertyId: string;
  }>;
};

export default async function WorkspacePage({ params }: WorkspacePageProps) {
  const { propertyId } = await params;
  const property = findProperty(propertyId);

  if (!property) {
    notFound();
  }

  return <PropertyWorkspacePage property={property} />;
}
