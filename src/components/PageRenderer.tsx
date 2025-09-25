import React from "react";
import { useSiteConfig } from "@/lib/site-config";
import type { Page } from "@/lib/site-config";

const PageRenderer: React.FC<{ page: Page }> = ({ page }) => {
  const { config } = useSiteConfig();

  return (
    <div className="container mx-auto p-6 space-y-10">
      <h1 className="text-3xl font-bold">{page.title}</h1>
      {page.sections?.map((section, idx) => {
        if (section.type === "hero") {
          const bg = section.backgroundImageId && (config.media || []).find((m) => m.id === section.backgroundImageId);
          return (
            <div
              key={idx}
              className="rounded-xl p-10 text-center text-white"
              style={{
                backgroundImage: bg?.dataUrl || bg?.url ? `url(${bg?.dataUrl || bg?.url})` : undefined,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="backdrop-blur-sm bg-black/30 rounded-xl p-6 inline-block">
                <div className="text-4xl font-bold">{section.heading}</div>
                {section.subheading && <div className="text-lg mt-2 opacity-90">{section.subheading}</div>}
              </div>
            </div>
          );
        }
        if (section.type === "richText") {
          return <div key={idx} className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: section.html }} />;
        }
        if (section.type === "image") {
          const img = (config.media || []).find((m) => m.id === section.imageId);
          if (!img) return null;
          return (
            <div key={idx} className="flex justify-center">
              <img className="rounded-xl shadow-card" src={img.dataUrl || img.url} alt={section.alt || ""} />
            </div>
          );
        }
        if (section.type === "features") {
          return (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {section.items.map((it, i) => (
                <div key={i} className="p-6 border border-border rounded-xl bg-card shadow-card">
                  <div className="text-lg font-semibold">{it.title}</div>
                  <div className="text-muted-foreground text-sm mt-1">{it.description}</div>
                </div>
              ))}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
};

export default PageRenderer;