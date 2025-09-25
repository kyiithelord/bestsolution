import { useEffect, useRef } from "react";

export type UseRevealOptions = IntersectionObserverInit & {
  once?: boolean;
};

// Returns a ref to attach to an element you want to reveal on scroll.
export function useReveal(options: UseRevealOptions = { threshold: 0.1, rootMargin: "0px 0px -10% 0px", once: true }) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // If user prefers reduced motion, reveal immediately.
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      node.classList.add("is-visible");
      return;
    }

    const { once = true, ...ioOptions } = options;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          if (once) observer.unobserve(entry.target);
        }
      });
    }, ioOptions);

    observer.observe(node);

    return () => observer.disconnect();
  }, [options]);

  return ref as React.RefObject<HTMLElement>;
}
