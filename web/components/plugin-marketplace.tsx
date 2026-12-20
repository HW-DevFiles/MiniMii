"use client";
import { useState } from "react";
import { filterPlugins, plugins } from "@/lib/catalog";
import { Button, PluginCard, Tabs } from "./ui";
function EmptyPlugins() { return <section className="panel stack-16"><h2 className="h3">Your plugins will live here.</h2><p className="muted">No plugins installed. This is a design preview. Local connections stay managed in the Mac app.</p></section>; }
export function PluginMarketplace() {
  const [tab, setTab] = useState("Browse");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<typeof plugins[number]>(plugins[0]);
  const visible = filterPlugins(search, category);
  return <Tabs labels={["Browse", "My plugins"]} active={tab} onChange={setTab}>{tab === "My plugins" ? <EmptyPlugins /> : <>
    <label className="search-field stack-8"><span className="caption">Search plugins</span><input type="search" placeholder="Search by name or purpose" value={search} onChange={event => setSearch(event.target.value)} /></label>
    <div className="category-filters" role="group" aria-label="Plugin category">{["All", ...new Set(plugins.map(plugin => plugin.category))].map(item => <Button key={item} secondary={item !== category} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</Button>)}</div>
    <div className="grid-three">{visible.map(plugin => <PluginCard plugin={plugin} key={plugin.id} onSelect={() => { setSelected(plugin); document.getElementById("plugin-detail")?.focus(); }} />)}</div>
    {visible.length === 0 && <p className="muted" role="status">No concepts match. Try a different search or choose All.</p>}
    <section className="panel stack-24" id="plugin-detail" tabIndex={-1} aria-label={`${selected.name} concept details`}><h2 className="h3">{selected.name}</h2><p className="caption muted">Concept detail · publisher and compatibility unverified</p><p>{selected.detail}</p><hr /><h3 className="ui">Before you connect</h3><p className="muted">{selected.id === "openclaw" ? <>Setup: install and configure OpenClaw on your Mac.<br />Permissions preview: local connection settings and messages you send.<br /></> : <>Setup and permissions for this concept are still to be defined.<br /></>}Publisher, exact permissions and supported versions must be verified before release.</p><Button disabled>Add plugin · coming soon</Button><p className="caption muted">An account entry, an enabled configuration, and a connected Mac are separate states.</p></section><EmptyPlugins />
  </>}</Tabs>;
}
