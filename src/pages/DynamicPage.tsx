import { useParams } from "react-router-dom";
import { useSiteConfig } from "@/lib/site-config";
import PageRenderer from "@/components/PageRenderer";

export default function DynamicPage() {
  const { slug } = useParams<{ slug: string }>();
  const { config } = useSiteConfig();

  const page = config.pages?.find((p) => p.slug === slug);
  if (!page) return <div className="container mx-auto p-6">Page not found.</div>;

  return <PageRenderer page={page} />;
}