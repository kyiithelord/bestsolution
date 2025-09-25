import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSiteConfig } from "@/lib/site-config";

export default function SEO() {
  const { config } = useSiteConfig();
  const location = useLocation();

  useEffect(() => {
    if (config.seo.title) {
      document.title = config.seo.title;
    }

    function ensureMeta(name: string, attr: "name" | "property" = "name") {
      let tag = document.querySelector(`meta[${attr}='${name}']`) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      return tag;
    }

    const desc = ensureMeta("description");
    desc.setAttribute("content", config.seo.description || "");

    const ogTitle = ensureMeta("og:title", "property");
    ogTitle.setAttribute("content", config.seo.title || "");

    const ogDesc = ensureMeta("og:description", "property");
    ogDesc.setAttribute("content", config.seo.description || "");

    const ogImage = ensureMeta("og:image", "property");
    if (config.seo.ogImage) {
      ogImage.setAttribute("content", config.seo.ogImage);
    }

    const ogUrl = ensureMeta("og:url", "property");
    ogUrl.setAttribute("content", window.location.origin + location.pathname);
  }, [config, location.pathname]);

  return null;
}