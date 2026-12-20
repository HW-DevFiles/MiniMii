import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Button, Portrait, Steps } from "@/components/ui";
export const metadata: Metadata = { title: "Download" };
export default function Download() {
  return <><h1>Make yourself at home.</h1><p className="muted">Good company starts with one small download.</p><section className="panel release-panel"><div className="release-information stack-24"><Badge tint="sky">Release details pending</Badge><h2>MiniMii for Mac</h2><p className="muted">Three companions. 20 outfits, plus the original. A little more you.</p><Button disabled aria-describedby="release-state">Download for Mac</Button><p className="caption muted" id="release-state">Preview · public release is not linked yet.</p><p className="caption muted">Requirements and version appear here once the release is verified.</p></div><Portrait asset="cyrus" alt="Cyrus in the original smock" priority /></section><h2 className="h3" id="setup">Three little steps.</h2><Steps dashboard /><section id="release-notes" className="panel stack-16"><h2 className="h3">Release notes</h2><p className="muted">Placeholder · release history will appear after a public release is verified.</p></section><p className="ui blue next-links">Next up: explore <Link href="/dashboard/characters">Characters</Link> or preview <Link href="/dashboard/plugins">Plugins</Link>.</p></>;
}
