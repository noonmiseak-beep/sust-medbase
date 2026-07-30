import ResourceCard from "./ResourceCard";

export type Resource = {
  id: string;
  title: string;
  subtitle: string;
  type: string;
  pdfUrl?: string;
  externalUrl?: string;
};

type ResourceListProps = {
  resources: Resource[];
};

export default function ResourceList({
  resources,
}: ResourceListProps) {
  if (resources.length === 0) {
    return (
      <div className="py-16 text-center text-white/50">
        No resources available yet.
      </div>
    );
  }

  return (
    <div className="mx-auto mt-8 max-w-3xl space-y-4">
      {resources.map((resource) => (
      <ResourceCard
        key={resource.id}
        id={resource.id}
        title={resource.title}
        subtitle={resource.subtitle}
        type={resource.type}
        pdfUrl={resource.pdfUrl}
        externalUrl={resource.externalUrl}
      />
      ))}
    </div>
  );
}