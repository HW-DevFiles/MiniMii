"use client";

import { useMotionPreference } from "./use-motion-preference";

import { useState } from "react";
import { motion } from "motion/react";
import { characters, outfits, previewAsset } from "@/lib/catalog";
import { usePreview } from "./preview-provider";
import { Badge, Button, Portrait, Tabs } from "./ui";

export function CharacterGallery() {
  const { character, selectCharacter } = usePreview();
  return <><div className="grid-three character-gallery" role="group" aria-label="Choose your companion">{characters.map(person => <button className={`gallery-card ${person.tint} stack-16`} key={person.id} aria-pressed={character === person.id} onClick={() => selectCharacter(person.id)}><Portrait asset={person.asset} /><h3>{person.name}</h3><p>{person.description}</p></button>)}</div><p className="caption blue" aria-live="polite">{characters.find(person => person.id === character)!.name} selected · choosing a character updates the shared preview below.</p></>;
}
export function CharacterSelector() {
  const { character, selectCharacter } = usePreview();
  return <div className="character-selector" role="group" aria-label="Choose your companion">{characters.map(person => <Button key={person.id} secondary={person.id !== character} aria-pressed={person.id === character} onClick={() => selectCharacter(person.id)}>{person.name}</Button>)}</div>;
}
export function SharedCloset({ dashboard = false }: { dashboard?: boolean }) {
  const { character, outfit, person, selectOutfit } = usePreview();
  const [expanded, setExpanded] = useState(false);
  const reduced = useMotionPreference();
  const look = outfits.find(item => item.id === outfit)!;
  const preview = previewAsset(character, outfit);
  const PreviewHeading = dashboard ? "h2" : "h3";
  return <div className={`dressing-room ${dashboard ? "dashboard-closet" : ""}`}>
    <div className={`shared-preview ${person.tint} stack-16`}>
      <motion.div className="fit-check" key={`${character}-${outfit}`} initial={reduced ? false : { opacity: 0.25 }} animate={{ opacity: 1 }} transition={{ duration: 0.22 }}><Portrait asset={preview.asset} alt={`${person.name} wearing ${preview.exact ? look.name : "their default outfit"}`} /></motion.div>
      <PreviewHeading className="h3">{person.name}{!dashboard && ` · ${look.name}`}</PreviewHeading>
      {dashboard && <p className="ui">{look.name} · selected</p>}
      <p className="caption muted">{dashboard ? "Your browser preview is saved for this visit. Your Mac appearance has not changed." : "Preview only · dress your companion in the Mac app."}</p>
      {!preview.exact && <p className="caption">{look.name} selected. The image shows {person.name}’s default look; this outfit render is not available. {person.name === "Firstmate" ? "The anchor beanie stays." : "The plum glasses stay."}</p>}
    </div>
    <div className="outfit-collection stack-16">
      {dashboard && <><h2 className="h3">Outfits</h2><p className="caption muted">20 outfits + Original smock</p></>}
      <div className="outfit-grid" role="group" aria-label="Featured outfit references">{outfits.map(item => <button key={item.id} className="outfit-tile stack-8" aria-pressed={outfit === item.id} onClick={() => selectOutfit(item.id)}><Portrait asset={item.asset} alt={`Cyrus in ${item.name}`} /><span className="ui">{item.name}</span><span className="caption muted">{outfit === item.id ? "Selected" : "Preview"}</span></button>)}</div>
      <Button secondary href={dashboard ? undefined : "/dashboard/characters"} onClick={dashboard ? () => setExpanded(!expanded) : undefined} aria-expanded={dashboard ? expanded : undefined}>{dashboard ? (expanded ? "Show featured outfits" : "View all outfits") : "Explore all 20 outfits"}</Button>
      {expanded && <p className="caption muted" role="status">Six featured looks are available in this web preview. Explore all 20 outfits plus the original in the Mac app when a verified release is available. Thumbnails show Cyrus outfit references.</p>}
      <span className="sr-only" role="status">{person.name}, {look.name} selected for browser preview only.</span>
    </div>
  </div>;
}
export function Appearance() {
  return <section className="panel stack-16"><h2 className="h3">The finishing touches.</h2><p className="muted">Adjust skin color, headwear and chest screen in the Mac app. These controls are a website preview.</p><dl className="appearance-fields">{[["Skin color", "Original"], ["Headwear", "Character dependent"], ["Chest screen", "On · preview"]].map(([label, value]) => <div className="account-field" key={label}><dt className="caption">{label}</dt><dd className="ui muted">{value}</dd></div>)}</dl><p className="caption muted">Firstmate keeps his anchor beanie. Mags keeps her plum glasses; her orange beanie is optional.</p></section>;
}
export function ClosetDashboard() {
  const [tab, setTab] = useState("Outfits");
  return <><CharacterSelector /><Badge tint="sky">Preview only · no app sync</Badge><Tabs labels={["Outfits", "Appearance"]} active={tab} onChange={setTab}>{tab === "Outfits" ? <><SharedCloset dashboard /><Appearance /></> : <Appearance />}</Tabs></>;
}
