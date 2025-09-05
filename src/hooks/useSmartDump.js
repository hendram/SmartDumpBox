import { useState, useCallback } from "react";

export default function useSmartDump(items = []) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? items.length - 1 : prev - 1
    );
  }, [items.length]);

  const handleSwipe = useCallback(
    (deltaX) => {
      if (deltaX > 50) prev();
      else if (deltaX < -50) next();
    },
    [next, prev]
  );

  return { currentIndex, currentItem: items[currentIndex], next, prev, handleSwipe };
}
