import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { z } from "zod";

export type NavLink = { name: string; href: string };
export type FooterLink = { name: string; href: string };

export type MediaItem = {
  id: string;
  name: string;
  url?: string;
  dataUrl?: string;
};

export type EventItem = {
  id: string;
  title: string;
  date: string; // ISO date string
  location?: string;
  description?: string;
  published: boolean;
};

export type PageSection =
  | { type: "hero"; heading: string; subheading?: string; backgroundImageId?: string }
  | { type: "richText"; html: string }
  | { type: "image"; imageId: string; alt?: string }
  | { type: "features"; items: { title: string; description: string }[] };

export type Page = {
  id: string;
  title: string;
  slug: string;
  sections: PageSection[];
};

export type SiteConfig = {
  siteName: string;
  logoUrl?: string;
  navLinks: NavLink[];
  blogLinks: NavLink[];
  footer: {
    quickLinks: FooterLink[];
    contact: {
      phone: string;
      email: string;
      address: string;
    };
    social: {
      linkedin?: string;
      twitter?: string;
      facebook?: string;
    };
  };
  seo: {
    title: string;
    description: string;
    ogImage?: string;
  };
  announcement: {
    enabled: boolean;
    message: string;
  };
  media?: MediaItem[];
  pages?: Page[];
  events?: EventItem[];
  // Theme customization
  theme?: {
    primaryHsl?: string; // e.g. "221.2 83.2% 53.3%"
    baseFontSizePx?: number; // e.g. 16
    headingScale?: number; // multiplier for headings
  };
};

const navLinkSchema = z.object({ name: z.string(), href: z.string() });
const footerLinkSchema = z.object({ name: z.string(), href: z.string() });

const mediaItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  url: z.string().optional(),
  dataUrl: z.string().optional(),
});

const eventItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  date: z.string(),
  location: z.string().optional(),
  description: z.string().optional(),
  published: z.boolean(),
});

const pageSectionSchema: z.ZodType<PageSection> = z.discriminatedUnion("type", [
  z.object({ type: z.literal("hero"), heading: z.string(), subheading: z.string().optional(), backgroundImageId: z.string().optional() }),
  z.object({ type: z.literal("richText"), html: z.string() }),
  z.object({ type: z.literal("image"), imageId: z.string(), alt: z.string().optional() }),
  z.object({ type: z.literal("features"), items: z.array(z.object({ title: z.string(), description: z.string() })) }),
]);

const pageSchema: z.ZodType<Page> = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  sections: z.array(pageSectionSchema),
});

const themeSchema = z.object({
  primaryHsl: z.string().optional(),
  baseFontSizePx: z.number().optional(),
  headingScale: z.number().optional(),
});

const siteConfigSchema: z.ZodType<SiteConfig> = z.object({
  siteName: z.string(),
  logoUrl: z.string().optional(),
  navLinks: z.array(navLinkSchema),
  blogLinks: z.array(navLinkSchema),
  footer: z.object({
    quickLinks: z.array(footerLinkSchema),
    contact: z.object({
      phone: z.string(),
      email: z.string(),
      address: z.string(),
    }),
    social: z.object({
      linkedin: z.string().optional(),
      twitter: z.string().optional(),
      facebook: z.string().optional(),
    }),
  }),
  seo: z.object({
    title: z.string(),
    description: z.string(),
    ogImage: z.string().optional(),
  }),
  announcement: z.object({
    enabled: z.boolean(),
    message: z.string(),
  }),
  media: z.array(mediaItemSchema).optional(),
  pages: z.array(pageSchema).optional(),
  events: z.array(eventItemSchema).optional(),
  theme: themeSchema.optional(),
});

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  siteName: "Best-Solutions",
  logoUrl: "/logo.png",
  navLinks: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Events", href: "/events" },
    { name: "Contact", href: "/contact" },
  ],
  blogLinks: [
    { name: "Portfolio", href: "/portfolio" },
    { name: "Innovation", href: "/innovation" },
  ],
  footer: {
    quickLinks: [
      { name: "About Us", href: "/about" },
      { name: "Services", href: "/services" },
      { name: "Portfolio", href: "/portfolio" },
      { name: "Blog", href: "/blog" },
    ],
    contact: {
      phone: "+1 (555) 123-4567",
      email: "info@techsolutions.com",
      address: "123 Tech Street, Digital City, DC 12345",
    },
    social: {
      linkedin: "https://www.linkedin.com/",
      twitter: "https://twitter.com/",
      facebook: "https://facebook.com/",
    },
  },
  seo: {
    title: "Best-Solution | Future Tech",
    description: "Providing comprehensive IT solutions to help your business thrive in the digital age.",
    ogImage: "/logo.png",
  },
  announcement: {
    enabled: false,
    message: "We have launched new services!",
  },
  media: [],
  pages: [],
  events: [],
  theme: {
    primaryHsl: "221.2 83.2% 53.3%",
    baseFontSizePx: 16,
    headingScale: 1.0,
  },
};

const LOCAL_STORAGE_KEY = "siteConfig";

function loadSiteConfig(): SiteConfig {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw);
    const validated = siteConfigSchema.safeParse(parsed);
    if (validated.success) return validated.data;
    return DEFAULT_SITE_CONFIG;
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

function saveSiteConfig(config: SiteConfig) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(config));
}

function applyTheme(config: SiteConfig) {
  try {
    const root = document.documentElement;
    const primary = config.theme?.primaryHsl;
    if (primary) root.style.setProperty("--primary", primary);
    const base = config.theme?.baseFontSizePx;
    if (typeof base === "number" && base > 8 && base < 32) {
      root.style.fontSize = `${base}px`;
    }
    const scale = config.theme?.headingScale ?? 1.0;
    root.style.setProperty("--heading-scale", String(scale));
  } catch {}
}

export type SiteConfigContextValue = {
  config: SiteConfig;
  setConfig: (next: SiteConfig | ((prev: SiteConfig) => SiteConfig)) => void;
  resetConfig: () => void;
  exportConfig: () => void;
  importConfig: (file: File) => Promise<void>;
};

const SiteConfigContext = createContext<SiteConfigContextValue | null>(null);

export const SiteConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfigState] = useState<SiteConfig>(() => loadSiteConfig());

  useEffect(() => {
    saveSiteConfig(config);
    applyTheme(config);
  }, [config]);

  const api = useMemo<SiteConfigContextValue>(() => ({
    config,
    setConfig: (next) => {
      setConfigState((prev) => (typeof next === "function" ? (next as (p: SiteConfig) => SiteConfig)(prev) : next));
    },
    resetConfig: () => setConfigState(DEFAULT_SITE_CONFIG),
    exportConfig: () => {
      const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "site-config.json";
      a.click();
      URL.revokeObjectURL(url);
    },
    importConfig: async (file: File) => {
      const text = await file.text();
      const json = JSON.parse(text);
      const validated = siteConfigSchema.safeParse(json);
      if (!validated.success) throw new Error("Invalid config file");
      setConfigState(validated.data);
    },
  }), [config]);

  return <SiteConfigContext.Provider value={api}>{children}</SiteConfigContext.Provider>;
};

export function useSiteConfig(): SiteConfigContextValue {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) throw new Error("useSiteConfig must be used within SiteConfigProvider");
  return ctx;
}