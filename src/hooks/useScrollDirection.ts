"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("up");
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastYRef = useRef(0);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const currentY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0;

      setScrollProgress(progress);
      setIsScrolled(currentY > 24);

      if (Math.abs(currentY - lastYRef.current) > 8) {
        if (currentY > lastYRef.current && currentY > 100) {
          setScrollDirection("down");
        } else {
          setScrollDirection("up");
        }
        lastYRef.current = currentY;
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { scrollDirection, isScrolled, scrollProgress };
}
