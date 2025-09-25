import React from "react";
import { cn } from "@/lib/utils";

export type ParallaxAccentProps = React.HTMLAttributes<HTMLDivElement> & {
  strength?: number; // px shift per 1000px scroll
  color?: string; // CSS color string
  sizeClass?: string; // Tailwind sizing classes
  blurClass?: string; // Tailwind blur classes
};

export default function ParallaxAccent({
  strength = 40,
  color = "hsl(var(--primary) / 0.15)",
  sizeClass = "w-[50vw] h-[50vw] md:w-[30vw] md:h-[30vw]",
  blurClass = "blur-3xl",
  className,
  style,
  ...rest
}: ParallaxAccentProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return; // don't animate for reduced motion

    let raf: number | null = null;

    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const shift = (y / 1000) * strength; // subtle parallax
        el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [strength]);

  return (
    <div
      ref={ref}
      className={cn(
        "pointer-events-none absolute rounded-full -z-10",
        sizeClass,
        blurClass,
        className
      )}
      style={{ background: `radial-gradient(closest-side, ${color}, transparent 70%)`, ...style }}
      aria-hidden
      {...rest}
    />
  );
}
