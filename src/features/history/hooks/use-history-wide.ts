"use client";

import { useEffect, useRef, useState } from "react";

// Measurement controls dialog behavior only; CSS controls the first-paint layout.
export function useHistoryWide(onWide: (open: boolean) => void) {
  const ref = useRef<HTMLDivElement>(null);
  const [isWide, setIsWide] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const wide = entry.contentRect.width >= 1100;
      setIsWide(wide);
      if (wide) onWide(false);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [onWide]);
  return { ref, isWide };
}
