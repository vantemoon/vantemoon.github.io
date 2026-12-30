"use client";

import { useCallback, useState } from "react";

// Measures elements by their data-measure key, so that a panel can open to
// exactly the height of its content and animate there.
export default function useElementHeights() {
  const [heights, setHeights] = useState<Record<string, number>>({});

  const measureRef = useCallback((element: HTMLElement | null) => {
    const key = element?.dataset.measure;

    if (!element || !key) return;

    const observer = new ResizeObserver(() => {
      const height = element.offsetHeight;

      setHeights((current) =>
        current[key] === height ? current : { ...current, [key]: height }
      );
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return { heights, measureRef };
}
