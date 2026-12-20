"use client";

import { useMotionPreference } from "./use-motion-preference";

import { useEffect, useRef, useState } from "react";
import { useAnimate, useInView } from "motion/react";
import { Button, Portrait } from "./ui";

type Playback = { play: () => void; pause: () => void; stop: () => void };
export function DesktopDemo() {
  const [scope, animate] = useAnimate();
  const inView = useInView(scope, { amount: 0.2 });
  const reduced = useMotionPreference();
  const [ready, setReady] = useState(false);
  const [follow, setFollow] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState("Real character. Staged desktop. Play to explore.");
  const playback = useRef<Playback | null>(null);
  const generation = useRef(0);
  const arrived = useRef(false);
  const manualPause = useRef(false);
  const followRef = useRef(false);
  const tracking = useRef<Playback | null>(null);
  useEffect(() => {
    if (ready && inView && !arrived.current) {
      arrived.current = true;
      if (!reduced) {
        const arrival = animate(".demo-character", { x: [-36, -26, -18, -8, 0], y: [0, -3, 0, -2, 0] }, { duration: 1.2, ease: "easeOut" });
        playback.current = arrival;
        arrival.then(() => { if (playback.current === arrival) playback.current = null; });
      }
    }
    if (!inView) { playback.current?.pause(); tracking.current?.stop(); }
    else if (!manualPause.current) playback.current?.play();
  }, [ready, inView, reduced, animate]);
  useEffect(() => {
    if (reduced) {
      generation.current += 1; playback.current?.stop(); playback.current = null; tracking.current?.stop();
      animate(".demo-character", { x: 0, y: 0, rotate: 0 }, { duration: 0 });
    }
  }, [reduced, animate]);
  useEffect(() => () => { generation.current += 1; playback.current?.stop(); playback.current = null; tracking.current?.stop(); }, []);
  async function pickup() {
    generation.current += 1;
    const run = generation.current;
    playback.current?.stop(); playback.current = null; tracking.current?.stop();
    manualPause.current = false; setPaused(false); setFollow(false); followRef.current = false;
    setStatus(reduced ? "Pickup: two upward crown tugs, carry, then double-click to land." : "Pickup demonstration: two crown tugs, carry, then a gentle landing.");
    if (reduced) return;
    setPlaying(true);
    const controls = animate(".demo-character", { x: [0, 0, 0, 0, 0, 25, 35, 26, 25, 25, 0], y: [0, -12, 0, -22, -8, -58, -54, -58, -54, -20, 0], rotate: [0, 0, 0, 0, 0, -4, 3, -2, 1, 0, 0] }, { duration: 4.8, ease: "easeInOut" });
    playback.current = controls;
    await controls;
    if (generation.current === run) { playback.current = null; setPlaying(false); setStatus("Landed. Replay to see the two tugs and double-click release again."); }
  }
  function togglePause() {
    manualPause.current = !manualPause.current; setPaused(manualPause.current);
    if (manualPause.current) { playback.current?.pause(); tracking.current?.stop(); }
    else if (inView) playback.current?.play();
    setStatus(manualPause.current ? "Demo paused." : "Demo resumed.");
  }
  function toggleFollow() {
    if (reduced) return;
    playback.current?.stop(); playback.current = null; generation.current += 1; setPlaying(false);
    manualPause.current = false; setPaused(false);
    followRef.current = !followRef.current; setFollow(followRef.current);
    setStatus(followRef.current ? "Follow on. Move inside the demo, or use this button for a small attention turn." : "Follow off. Your companion settles.");
    tracking.current = animate(".demo-character", { rotate: followRef.current ? 3 : 0, x: 0, y: 0 }, { duration: 0.18 });
  }
  return <div id="demo" className="demo-wrapper">
    <div className="desktop-demo sky stack-24" ref={scope} onPointerMove={event => {
      if (!follow || reduced || playing || paused || !inView || event.pointerType !== "mouse") return;
      const bounds = event.currentTarget.getBoundingClientRect();
      const turn = Math.max(-3, Math.min(3, ((event.clientX - bounds.left) / bounds.width - 0.5) * 6));
      tracking.current = animate(".demo-character", { rotate: turn }, { duration: 0.15 });
    }} onPointerLeave={() => { if (follow && !reduced && !playing) tracking.current = animate(".demo-character", { rotate: 0 }, { duration: 0.18 }); }}>
      <div className="desktop-chrome"><span className="ui">MiniMii</span><span className="caption muted">File　 Edit　 View</span></div>
      <div className="desktop-scene"><div className="illustrative-document stack-24"><h2 className="h3">A little room to think.</h2><p className="muted">Your work. Your space.<br />A familiar face alongside it.</p><hr /><p className="caption muted">A staged desktop scene using the real MiniMii model.</p></div><div className="demo-character"><Portrait asset="cyrus" alt="Cyrus in the original green smock" priority onReady={() => setReady(true)} /></div></div>
      <div className="demo-controls"><Button secondary onClick={pickup} disabled={!ready}>{playing && !reduced ? "Restart pickup" : "Show pickup"}</Button><Button secondary onClick={toggleFollow} aria-pressed={follow && !reduced} disabled={!ready || !!reduced}>Follow · {follow && !reduced ? "On" : "Off"}</Button><button className="text-button" onClick={togglePause} disabled={!ready || !!reduced}>{paused ? "Resume demo" : "Pause demo"}</button><button className="text-button" onClick={pickup} disabled={!ready}>Replay</button></div>
      <ol className="pickup-instructions" aria-label="Pickup instructions"><li>Two short upward tugs at the crown.</li><li>Carry your companion along.</li><li>Double-click to release and land.</li></ol>
      <p className="caption reduced-description">Still image · nearby pointer following is off with reduced motion.</p>
    </div><p className="caption muted demo-status" role="status">{status}</p>
  </div>;
}
