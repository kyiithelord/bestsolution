import { useMemo } from "react";
import { useSiteConfig } from "@/lib/site-config";

export default function Events() {
  const { config } = useSiteConfig();
  const events = useMemo(() =>
    (config.events || [])
      .filter(e => e.published)
      .sort((a, b) => a.date.localeCompare(b.date)),
    [config.events]
  );

  return (
    <div className="container mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-bold mb-6">Events</h1>
      {events.length === 0 ? (
        <div className="text-muted-foreground">No upcoming events.</div>
      ) : (
        <div className="space-y-4">
          {events.map((ev) => (
            <div key={ev.id} className="border border-border rounded-lg p-5 bg-card">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <div>
                  <div className="text-xl font-semibold">{ev.title}</div>
                  {ev.location ? <div className="text-sm text-muted-foreground">{ev.location}</div> : null}
                </div>
                <div className="text-sm font-medium px-3 py-1 rounded-full bg-muted">{ev.date}</div>
              </div>
              {ev.description ? <div className="mt-3 text-sm leading-6 text-foreground/90">{ev.description}</div> : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}