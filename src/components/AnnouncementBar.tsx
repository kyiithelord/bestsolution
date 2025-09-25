import { useSiteConfig } from "@/lib/site-config";

export default function AnnouncementBar() {
  const { config } = useSiteConfig();
  if (!config.announcement.enabled) return null;
  return (
    <div className="w-full bg-primary/15 border-b border-primary/30 text-sm text-primary py-2 text-center">
      {config.announcement.message}
    </div>
  );
}