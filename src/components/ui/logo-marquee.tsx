import React from "react";
import { cn } from "@/lib/utils";

export type LogoMarqueeProps = {
  logos: { src: string; alt: string }[];
  speed?: number; // pixels per second
  className?: string;
};

export default function LogoMarquee({ logos, speed = 60, className }: LogoMarqueeProps) {
  const duration = Math.max(10, Math.round((logos.length * 160) / speed));

  return (
    <div className={cn("overflow-hidden py-8 select-none", className)}>
      <div
        className="marquee flex items-center gap-12 opacity-80 hover:opacity-100 transition-opacity"
        style={{ ["--marquee-duration" as any]: `${duration}s` }}
      >
        {/* Duplicate content for seamless loop */}
        {[...Array(2)].map((_, i) => (
          <div key={i} className="marquee-content flex items-center gap-12">
            {logos.map((logo, idx) => (
              <img
                key={`${i}-${idx}`}
                src={logo.src}
                alt={logo.alt}
                className="h-8 w-auto object-contain brightness-0 invert dark:invert-0 dark:brightness-100 opacity-80"
                loading="lazy"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
