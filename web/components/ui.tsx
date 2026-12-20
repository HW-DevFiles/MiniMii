"use client";

import { useMotionPreference } from "./use-motion-preference";

import Link from "next/link";
import Image from "next/image";
import { motion, type HTMLMotionProps } from "motion/react";
import { useId, type ReactNode } from "react";
import { plugins } from "@/lib/catalog";

export function Button({ children, href, secondary = false, className = "", ...props }: { children: ReactNode; href?: string; secondary?: boolean } & HTMLMotionProps<"button">) {
  const reduced = useMotionPreference();
  const classes = `button ${secondary ? "secondary" : "primary"} ${className}`;
  if (href) return <Link className={classes} href={href}>{children}</Link>;
  return <motion.button {...props} className={classes} whileTap={reduced ? undefined : { scale: 0.98 }} transition={{ duration: 0.12 }}>{children}</motion.button>;
}
export function Portrait({ asset, alt = "", className = "", priority = false, onReady }: { asset: string; alt?: string; className?: string; priority?: boolean; onReady?: () => void }) {
  return <div className={`portrait ${className}`}><Image src={`/characters/${asset}.png`} alt={alt} fill sizes="(max-width: 700px) 80vw, 33vw" style={{ objectFit: "contain" }} priority={priority} onLoad={onReady} /></div>;
}
export function Badge({ children, tint = "lilac" }: { children: ReactNode; tint?: string }) {
  return <span className={`badge ${tint}`}>{children}</span>;
}
export function Reveal({ children, id, className = "" }: { children: ReactNode; id?: string; className?: string }) {
  const reduced = useMotionPreference();
  return <motion.section id={id} className={`section ${className}`} initial={false} whileInView={reduced ? undefined : { y: [16, 0], opacity: [0.65, 1] }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.4 }}>{children}</motion.section>;
}
export function Tabs({ labels, active, onChange, children }: { labels: string[]; active: string; onChange: (value: string) => void; children: ReactNode }) {
  const id = useId();
  const reduced = useMotionPreference();
  return <div className="tab-group"><div role="tablist" aria-label={`${labels.join(" and ")} views`} className="tabs">{labels.map((label, index) => <button key={label} id={`${id}-tab-${index}`} role="tab" aria-selected={label === active} aria-controls={label === active ? `${id}-panel-${index}` : undefined} tabIndex={label === active ? 0 : -1} onClick={() => onChange(label)} onKeyDown={event => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % labels.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + labels.length) % labels.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = labels.length - 1;
    else return;
    event.preventDefault(); onChange(labels[next]); document.getElementById(`${id}-tab-${next}`)?.focus();
  }}>{label}</button>)}</div><motion.div key={active} id={`${id}-panel-${labels.indexOf(active)}`} role="tabpanel" aria-labelledby={`${id}-tab-${labels.indexOf(active)}`} tabIndex={0} className="tab-panel" initial={reduced ? false : { opacity: 0.8 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }}>{children}</motion.div></div>;
}
export function Steps({ dashboard = false }: { dashboard?: boolean }) {
  const steps = dashboard ? [
    ["Get MiniMii", "Download the verified Mac release when it is available."],
    ["Open the app", "Your companion arrives on your desktop."],
    ["Make it yours", "Choose your character and outfit in the Mac closet."],
  ] : [
    ["Download and open", "Open MiniMii on your Mac. Your companion makes an entrance."],
    ["Choose your companion", "Cyrus, Firstmate, or Mags. Find your familiar face."],
    ["Make it yours", "Pick an outfit in the Mac closet. Explore optional connections when you are ready."],
  ];
  return <ol className="grid-three steps">{steps.map(([title, detail], index) => <li className="panel stack-16" key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{detail}</p></li>)}</ol>;
}
export function PluginCard({ plugin, onSelect }: { plugin: typeof plugins[number]; onSelect?: () => void }) {
  const id = useId();
  const Heading = onSelect ? "h2" : "h3";
  return <article className="panel plugin-card stack-16">
    <span id={`${id}-category`} className="caption uppercase">{plugin.category}</span>
    <Heading className="h3"><span id={`${id}-title`}>{plugin.name}</span></Heading>
    {onSelect && <button className="plugin-card-action" onClick={onSelect} aria-labelledby={`${id}-title`} aria-describedby={`${id}-category ${id}-description ${id}-availability`} />}
    <p id={`${id}-description`}>{plugin.description}</p>
    <span id={`${id}-availability`} className="caption blue">Coming soon · concept</span>
  </article>;
}
