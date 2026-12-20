import type { Metadata } from "next";
import { Badge } from "@/components/ui";
import { PluginMarketplace } from "@/components/plugin-marketplace";
export const metadata: Metadata = { title: "Plugins preview" };
export default function Plugins() {
  return <><h1>A little more possibility.</h1><Badge>Marketplace design preview</Badge><p className="muted">This marketplace is not yet backed by a real service. The ideas below cannot be installed.</p><PluginMarketplace /></>;
}
