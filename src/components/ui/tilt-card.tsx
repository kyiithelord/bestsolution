import React from "react";
import { cn } from "@/lib/utils";

export type TiltCardProps = React.HTMLAttributes<HTMLDivElement> & {
  maxTiltDeg?: number;
  scale?: number;
  glare?: boolean;
};

export default function TiltCard({
  className,
  children,
  maxTiltDeg = 8,
  scale = 1.02,
  glare = true,
  ...rest
}: TiltCardProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const frame = React.useRef<number | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 2 - 1; // -1 to 1
    const py = (y / rect.height) * 2 - 1; // -1 to 1

    const mx = -py * maxTiltDeg; // rotateX
    const my = px * maxTiltDeg; // rotateY

    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(800px) rotateX(${mx}deg) rotateY(${my}deg) scale(${scale})`;
      if (glare) {
        const gx = (px + 1) / 2;
        const gy = (py + 1) / 2;
        el.style.setProperty("--tilt-glare-x", `${gx * 100}%`);
        el.style.setProperty("--tilt-glare-y", `${gy * 100}%`);
      }
    });
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    el.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        "transition-transform duration-200 [transform-style:preserve-3d] motion-reduce:transition-none",
        glare && "relative after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_var(--tilt-glare-x,_50%)_var(--tilt-glare-y,_50%),hsl(var(--foreground)/0.15)_0%,transparent_60%)] after:opacity-60",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
