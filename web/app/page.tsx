import { Navigation } from "@/components/navigation";
import { DesktopDemo } from "@/components/desktop-demo";
import { CharacterGallery, SharedCloset } from "@/components/closet";
import { Badge, Button, PluginCard, Portrait, Reveal, Steps } from "@/components/ui";
import { plugins } from "@/lib/catalog";
import Link from "next/link";

export default function Home() {
  return <><a className="skip-link" href="#main">Skip to content</a><Navigation /><main id="main" className="landing">
    <section className="section hero container stack-32"><p className="caption muted">A SMALL COMPANION. A BRIGHTER DESKTOP.</p><h1>A little company<br />for your desktop.</h1><p className="hero-description muted">Meet your macOS companion. Dress them up, keep them close, and make your desktop a little more you.</p><div className="hero-actions"><Button href="/dashboard/download">Download for Mac — Free</Button><Button secondary href="#demo">See it in action</Button></div><DesktopDemo /></section>
    <Reveal id="characters" className="container stack-32"><h2>Meet your MiniMii.</h2><p className="muted">Three familiar faces. One spot on your desktop.</p><CharacterGallery /></Reveal>
    <Reveal id="outfits" className="container stack-32"><h2>A look for every mood.</h2><p className="muted">20 outfits, plus the original smock. Every look fits every companion.</p><SharedCloset /></Reveal>
    <Reveal id="operations" className="container stack-32"><h2>Small companion.<br />Full of character.</h2><div className="grid-three operations">{[
      ["cyrus", "Follows your lead.", "Move the pointer nearby and your MiniMii follows. Move away, and they settle.", "surface"],
      ["flight", "Pick up. Carry. Let go.", "Two short upward tugs at the crown. Carry them along. Double-click to land.", "butter"],
      ["firstmate", "At home on your Mac.", "Across desktops and displays, your companion stays close without taking focus.", "surface"],
    ].map(([asset, title, copy, tint]) => <article key={title} className={`gallery-card ${tint} stack-16`}><Portrait asset={asset} /><h3>{title}</h3><p>{copy}</p></article>)}</div></Reveal>
    <Reveal id="how-it-works" className="container stack-32"><h2>Make yourself at home.</h2><Steps /></Reveal>
    <Reveal id="plugins" className="container stack-32"><Badge>Marketplace preview</Badge><h2>A little more possibility.</h2><p className="muted plugin-intro">Ideas for what comes next. The marketplace is a design preview and is not backed by a real service.</p><div className="grid-three">{plugins.map(plugin => <PluginCard key={plugin.id} plugin={plugin} />)}</div><Button secondary href="/dashboard/plugins">Explore plugin preview</Button></Reveal>
    <Reveal id="download" className="container download-section stack-32"><Portrait asset="mags" /><h2>Good company.<br />One small download.</h2><p className="muted">MiniMii for Mac. Free to make yourself at home.</p><Button href="/dashboard/download">Download for Mac — Free</Button><Link className="caption muted hit-link" href="/dashboard/download">macOS · Release details and installation guide</Link><div className="answers stack-24"><hr /><h3 className="ui">How do I pick up my MiniMii?</h3><p className="muted">Make two short upward tugs at the crown. Double-click while carrying to let go.</p><hr /><h3 className="ui">Does the companion work offline?</h3><p className="muted">The character runs locally. Optional chat and connections need additional software.</p></div></Reveal>
  </main><footer className="section container stack-32"><hr /><div className="footer-links"><Link className="wordmark" href="/">MiniMii</Link><Link href="/dashboard/download#setup">Support</Link><Link href="/dashboard/download#release-notes">Release notes</Link><Link href="/dashboard/account#privacy">Privacy</Link><Link href="/information">Terms</Link><Link href="/dashboard/account">Account</Link></div><p className="caption muted">A little more you.</p></footer></>;
}
