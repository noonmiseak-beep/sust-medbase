import { getResourceById } from "@/lib/services/subject-service";
import PdfViewer from "@/components/resource/PdfViewer";
import ResourceActions from "@/components/resource/ResourceActions";
type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ResourcePage({ params }: Props) {
  const { id } = await params;

  const resource = await getResourceById(id);

  if (!resource) {
    return (
      <div className="min-h-screen px-6 py-20 text-white">
        Resource not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-20 text-white">
     
     <ResourceActions pdfUrl={resource.pdf_url}
        />
        
         <h1 className="text-3xl font-bold">
        {resource.title}
      </h1>

      <p className="mt-3 text-white/60">
        {resource.description}
      </p>

      <p className="mt-3 text-[#7AF8EA]">
        Type: {resource.resource_type}
      </p>
      
            {resource.pdf_url && (
            <div className="mt-8">
                <PdfViewer
                url={`/api/pdf?url=${encodeURIComponent(resource.pdf_url)}`}
                />
              </div>
            )}
    </div>
  );
}