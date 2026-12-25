"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { WORLDS } from "@/data/worlds";

interface EasterEggContextValue {
  found: string[];
  discover: (id: string) => void;
  total: number;
  allFound: boolean;
  justFound: string | null;
}

const STORAGE_KEY = "vedant_os_eggs_v1";

const EasterEggContext = createContext<EasterEggContextValue>({
  found: [],
  discover: () => {},
  total: WORLDS.length,
  allFound: false,
  justFound: null,
});

export function EasterEggProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [found, setFound] = useState<string[]>([]);
  const [justFound, setJustFound] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setFound(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const discover = (id: string) => {
    setFound((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      setJustFound(id);
      window.setTimeout(() => setJustFound(null), 3200);
      return next;
    });
  };

  return (
    <EasterEggContext.Provider
      value={{
        found,
        discover,
        total: WORLDS.length,
        allFound: found.length >= WORLDS.length,
        justFound,
      }}
    >
      {children}
    </EasterEggContext.Provider>
  );
}

export function useEasterEggs() {
  return useContext(EasterEggContext);
}
