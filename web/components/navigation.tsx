"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Button } from "./ui";

const destinations = ["Download", "Characters", "Plugins", "Account"];
export function Navigation({ dashboard = false }: { dashboard?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const close = () => { dialog.current?.close(); opener.current?.focus(); };
  useEffect(() => {
    const media = window.matchMedia("(min-width: 901px)");
    const resize = () => { if (media.matches && dialog.current?.open) close(); };
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);
  const links = dashboard ? destinations.map(name => ({ label: name, href: `/dashboard/${name.toLowerCase()}` })) : [
    { label: "Characters", href: "/#characters" }, { label: "How it works", href: "/#how-it-works" }, { label: "Plugins", href: "/#plugins" }, { label: "Sign in", href: "/dashboard/account" },
  ];
  return <>
    <header className={dashboard ? "dashboard-nav" : "landing-nav container"}>
      <div className="nav-top"><Link href="/" className="wordmark" aria-label="MiniMii home">MiniMii</Link><button className="text-button mobile-menu" ref={opener} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>Menu</button></div>
      {dashboard && <span className="caption muted sidebar-only">YOUR SPACE</span>}
      <nav aria-label={dashboard ? "Your space" : "Main navigation"} className={dashboard ? "destinations" : "public-links"}>{links.map(link => <Link key={link.label} href={link.href} aria-current={path === link.href ? "page" : undefined}><span className={dashboard && link.label === "Characters" ? "desktop-label" : ""}>{link.label}</span>{dashboard && link.label === "Characters" && <span className="compact-label">Closet</span>}</Link>)}</nav>
      {!dashboard && <Button href="/dashboard/download" className="nav-download"><span className="desktop-label">Download for Mac</span><span className="compact-label">Download</span></Button>}
      {dashboard && <p className="caption muted sidebar-only">A little more you.</p>}
    </header>
    <dialog ref={dialog} className="menu-dialog" aria-labelledby="menu-title" onCancel={event => { event.preventDefault(); close(); }} onClose={() => opener.current?.focus()} onKeyDown={event => {
      if (event.key !== "Tab") return;
      const controls = dialog.current?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)');
      if (!controls?.length) return;
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }}>
      <div className="menu-heading"><span className="wordmark" id="menu-title">MiniMii</span><button className="text-button" onClick={close} autoFocus>Close</button></div><hr />
      <nav aria-label="Mobile navigation">{links.map(link => <Link className="button secondary" href={link.href} onClick={close} key={link.label}>{link.label}</Link>)}{!dashboard && <Link className="button primary" href="/dashboard/download" onClick={close}>Download for Mac</Link>}</nav>
    </dialog>
  </>;
}
