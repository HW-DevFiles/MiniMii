"use client";

import { createContext, useContext, useState } from "react";
import { MotionConfig } from "motion/react";
import { characters, type CharacterId, type OutfitId } from "@/lib/catalog";

function usePreviewState() {
  const [character, setCharacter] = useState<CharacterId>("cyrus");
  const [looks, setLooks] = useState<Record<CharacterId, OutfitId>>({ cyrus: "original", firstmate: "navy", mags: "varsity" });
  const outfit = looks[character];
  return { character, outfit, person: characters.find(item => item.id === character)!, selectCharacter: setCharacter,
    selectOutfit: (look: OutfitId) => setLooks(previous => ({ ...previous, [character]: look })) };
}
const PreviewContext = createContext<ReturnType<typeof usePreviewState> | null>(null);
export function PreviewProvider({ children }: { children: React.ReactNode }) {
  const value = usePreviewState();
  return <MotionConfig reducedMotion="user"><PreviewContext.Provider value={value}>{children}</PreviewContext.Provider></MotionConfig>;
}
export function usePreview() {
  const value = useContext(PreviewContext);
  if (!value) throw new Error("PreviewProvider is required");
  return value;
}
