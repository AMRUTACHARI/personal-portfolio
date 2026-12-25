"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type AtmosphereMode = "editorial" | "blueprint" | "kinetic";

interface AtmosphereContextValue {
  mode: AtmosphereMode;
  setMode: (next: AtmosphereMode, origin?: { x: number; y: number }) => void;
  cycleMode: (event?: React.MouseEvent<HTMLElement>) => void;
  ripple: { id: number; x: number; y: number; mode: AtmosphereMode } | null;
}

const STORAGE_KEY = "amrut-studio-atmosphere";
const ORDER: AtmosphereMode[] = ["editorial", "blueprint", "kinetic"];

const AtmosphereContext = createContext<AtmosphereContextValue>({
  mode: "kinetic",
  setMode: () => {},
  cycleMode: () => {},
  ripple: null,
});

export function AtmosphereProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<AtmosphereMode>("kinetic");
  const [ripple, setRipple] = useState<{
    id: number;
    x: number;
    y: number;
    mode: AtmosphereMode;
  } | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as AtmosphereMode | null;
      if (saved && ORDER.includes(saved)) {
        setModeState(saved);
        document.documentElement.dataset.atmosphere = saved;
      } else {
        document.documentElement.dataset.atmosphere = "kinetic";
      }
    } catch {
      document.documentElement.dataset.atmosphere = "kinetic";
    }
  }, []);

  const setMode = useCallback(
    (next: AtmosphereMode, origin?: { x: number; y: number }) => {
      setModeState(next);
      document.documentElement.dataset.atmosphere = next;
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }

      const x = origin?.x ?? (typeof window !== "undefined" ? window.innerWidth - 96 : 0);
      const y = origin?.y ?? (typeof window !== "undefined" ? window.innerHeight - 40 : 0);
      setRipple({ id: Date.now(), x, y, mode: next });
    },
    []
  );

  const cycleMode = useCallback(
    (event?: React.MouseEvent<HTMLElement>) => {
      const next = ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];
      setMode(
        next,
        event ? { x: event.clientX, y: event.clientY } : undefined
      );
    },
    [mode, setMode]
  );

  return (
    <AtmosphereContext.Provider value={{ mode, setMode, cycleMode, ripple }}>
      {children}
    </AtmosphereContext.Provider>
  );
}

export function useAtmosphere() {
  return useContext(AtmosphereContext);
}
