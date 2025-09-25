import React from "react";
import { cn } from "@/lib/utils";
import { useReveal } from "@/hooks/useReveal";

export type RevealProps = React.HTMLAttributes<HTMLElement> & {
  as?: keyof JSX.IntrinsicElements;
  delayMs?: number;
  direction?: "up" | "down" | "left" | "right";
};

export default function Reveal({
  as = "div",
  className,
  children,
  delayMs = 0,
  direction = "up",
  ...rest
}: RevealProps) {
  const Tag = as as any;
  const ref = useReveal();

  return (
    <Tag
      ref={ref}
      className={cn("reveal", `reveal-${direction}`, className)}
      style={{ transitionDelay: `${Math.max(0, delayMs)}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
