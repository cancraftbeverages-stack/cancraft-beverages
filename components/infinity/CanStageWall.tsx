"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { observeOnceInView } from "@/lib/inView";

/**
 * Lights the triangle wall outwards from the can the first time it scrolls into view. The tiles are
 * only dimmed once this has started, so without JavaScript (or with reduced motion) they are lit.
 */
export function CanStageWall({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.dataset.wall = "waiting";
    return observeOnceInView(
      element,
      () => {
        element.dataset.wall = "lit";
      },
      "-30% 0px",
    );
  }, []);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {children}
    </div>
  );
}
